/* Client-side PDF redaction and exact-size compression. Files never leave the browser. */
(function () {
  "use strict";

  var PDFJS_SOURCES = [
    {
      lib: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js",
      worker: "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js"
    },
    {
      lib: "https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.min.js",
      worker: "https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js"
    },
    {
      lib: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js",
      worker: "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js"
    }
  ];
  var PDFLIB_SOURCES = [
    "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
    "https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js",
    "https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js"
  ];

  var libsReady = null;
  var mode = "redact";
  var fileName = "document.pdf";
  var fileBytes = null;
  var pdfDoc = null;
  var pageCount = 0;
  var currentPage = 1;
  var marks = [];
  var undoStack = [];
  var drawing = null;
  var renderToken = 0;
  var busy = false;

  function $(id) { return document.getElementById(id); }

  function setStatus(text, kind) {
    var el = $("status");
    el.textContent = text || "";
    el.className = "status" + (kind ? " " + kind : "");
  }

  function setProgress(pct) {
    $("progressBar").style.width = Math.max(0, Math.min(100, pct)) + "%";
    $("progressWrap").classList.toggle("hidden", pct <= 0 && !busy);
  }

  function formatBytes(n) {
    if (n < 1000) return n + " B";
    if (n < 1000 * 1000) return (n / 1000).toFixed(n < 10 * 1000 ? 1 : 0) + " KB";
    return (n / (1000 * 1000)).toFixed(2) + " MB";
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(src); };
      s.onerror = function () { reject(new Error("Failed to load " + src)); };
      document.head.appendChild(s);
    });
  }

  async function loadFirst(urls) {
    var last = null;
    for (var i = 0; i < urls.length; i++) {
      try {
        await loadScript(urls[i]);
        return urls[i];
      } catch (e) {
        last = e;
      }
    }
    throw last || new Error("Library failed to load");
  }

  async function ensureLibs() {
    if (libsReady) return libsReady;
    libsReady = (async function () {
      var pdfjsLoaded = false;
      var lastErr = null;
      for (var i = 0; i < PDFJS_SOURCES.length; i++) {
        try {
          await loadScript(PDFJS_SOURCES[i].lib);
          if (!window.pdfjsLib) throw new Error("pdf.js missing");
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_SOURCES[i].worker;
          pdfjsLoaded = true;
          break;
        } catch (e) {
          lastErr = e;
        }
      }
      if (!pdfjsLoaded) throw lastErr || new Error("pdf.js failed to load");
      if (!window.PDFLib) await loadFirst(PDFLIB_SOURCES);
      if (!window.PDFLib) throw new Error("pdf-lib failed to load");
    })().catch(function (err) {
      libsReady = null;
      throw err;
    });
    return libsReady;
  }

  function copyBytes(bytes) {
    return bytes.slice(0);
  }

  async function openPdf(bytes) {
    var task = window.pdfjsLib.getDocument({ data: copyBytes(bytes), isEvalSupported: false });
    return task.promise;
  }

  function downloadBytes(bytes, name) {
    var blob = new Blob([bytes], { type: "application/pdf" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise(function (resolve, reject) {
      canvas.toBlob(function (blob) {
        if (!blob) reject(new Error("Could not encode page image"));
        else resolve(blob);
      }, type, quality);
    });
  }

  function baseName() {
    return fileName.replace(/\.pdf$/i, "") || "document";
  }

  async function renderPageToCanvas(pageNumber, scale, canvas) {
    var page = await pdfDoc.getPage(pageNumber);
    var viewport = page.getViewport({ scale: scale });
    canvas.width = Math.max(1, Math.ceil(viewport.width));
    canvas.height = Math.max(1, Math.ceil(viewport.height));
    var ctx = canvas.getContext("2d", { alpha: false });
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    await page.render({ canvasContext: ctx, viewport: viewport }).promise;
    return { page: page, viewport: viewport, ctx: ctx };
  }

  function marksFor(page) {
    return marks.filter(function (m) { return m.page === page; });
  }

  function paintMarks(ctx, canvas, page, preview) {
    var list = marksFor(page);
    ctx.save();
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      ctx.fillStyle = "rgba(0,0,0,0.92)";
      ctx.fillRect(m.x * canvas.width, m.y * canvas.height, m.w * canvas.width, m.h * canvas.height);
    }
    if (preview) {
      ctx.fillStyle = "rgba(0,0,0,0.55)";
      ctx.strokeStyle = "#0f6e62";
      ctx.lineWidth = 2;
      ctx.fillRect(preview.x * canvas.width, preview.y * canvas.height, preview.w * canvas.width, preview.h * canvas.height);
      ctx.strokeRect(preview.x * canvas.width, preview.y * canvas.height, preview.w * canvas.width, preview.h * canvas.height);
    }
    ctx.restore();
  }

  async function showPage(pageNumber) {
    if (!pdfDoc) return;
    currentPage = Math.min(pageCount, Math.max(1, pageNumber));
    var token = ++renderToken;
    var canvas = $("pageCanvas");
    var scale = Math.min(1.6, 1100 / 612);
    var page = await pdfDoc.getPage(currentPage);
    var base = page.getViewport({ scale: 1 });
    var cssWidth = Math.min(860, Math.max(280, ($("viewer").clientWidth || 640) - 24));
    scale = cssWidth / base.width;
    scale = Math.max(0.4, Math.min(2.2, scale));
    if (token !== renderToken) return;
    await renderPageToCanvas(currentPage, scale, canvas);
    if (token !== renderToken) return;
    var overlay = $("drawLayer");
    overlay.width = canvas.width;
    overlay.height = canvas.height;
    var octx = overlay.getContext("2d");
    octx.clearRect(0, 0, overlay.width, overlay.height);
    paintMarks(octx, overlay, currentPage, null);
    $("pageLabel").textContent = "Page " + currentPage + " of " + pageCount;
    $("prevPage").disabled = currentPage <= 1;
    $("nextPage").disabled = currentPage >= pageCount;
    document.querySelectorAll(".thumb").forEach(function (t) {
      t.classList.toggle("active", Number(t.dataset.page) === currentPage);
    });
    updateMarkButtons();
  }

  function updateMarkButtons() {
    $("undoBtn").disabled = !undoStack.length || busy;
    $("clearBtn").disabled = !marks.length || busy;
    $("exportRedactBtn").disabled = !fileBytes || !marks.length || busy;
    $("markCount").textContent = marks.length + " redaction box" + (marks.length === 1 ? "" : "es");
  }

  async function buildThumbs() {
    var box = $("thumbs");
    box.innerHTML = "";
    var limit = Math.min(pageCount, 40);
    for (var i = 1; i <= limit; i++) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb" + (i === currentPage ? " active" : "");
      btn.dataset.page = String(i);
      var c = document.createElement("canvas");
      var label = document.createElement("span");
      label.textContent = "Page " + i;
      btn.appendChild(c);
      btn.appendChild(label);
      box.appendChild(btn);
      try {
        await renderPageToCanvas(i, 0.22, c);
      } catch (e) { /* thumbnail is optional */ }
    }
    if (pageCount > limit) {
      var more = document.createElement("p");
      more.className = "hint";
      more.textContent = "Showing first " + limit + " thumbnails. Use page buttons for the rest.";
      box.appendChild(more);
    }
  }

  function normPoint(ev, canvas) {
    var rect = canvas.getBoundingClientRect();
    var x = (ev.clientX - rect.left) / rect.width;
    var y = (ev.clientY - rect.top) / rect.height;
    return {
      x: Math.max(0, Math.min(1, x)),
      y: Math.max(0, Math.min(1, y))
    };
  }

  function rectFrom(a, b) {
    var x = Math.min(a.x, b.x);
    var y = Math.min(a.y, b.y);
    return { x: x, y: y, w: Math.abs(a.x - b.x), h: Math.abs(a.y - b.y) };
  }

  function bindDraw() {
    var overlay = $("drawLayer");
    overlay.addEventListener("pointerdown", function (ev) {
      if (mode !== "redact" || !pdfDoc || busy) return;
      overlay.setPointerCapture(ev.pointerId);
      drawing = { start: normPoint(ev, overlay), current: normPoint(ev, overlay) };
      ev.preventDefault();
    });
    overlay.addEventListener("pointermove", function (ev) {
      if (!drawing) return;
      drawing.current = normPoint(ev, overlay);
      var octx = overlay.getContext("2d");
      octx.clearRect(0, 0, overlay.width, overlay.height);
      paintMarks(octx, overlay, currentPage, rectFrom(drawing.start, drawing.current));
    });
    function endDraw(ev) {
      if (!drawing) return;
      drawing.current = normPoint(ev, overlay);
      var rect = rectFrom(drawing.start, drawing.current);
      drawing = null;
      if (rect.w >= 0.008 && rect.h >= 0.008) {
        var mark = { page: currentPage, x: rect.x, y: rect.y, w: rect.w, h: rect.h };
        marks.push(mark);
        undoStack.push(mark);
      }
      var octx = overlay.getContext("2d");
      octx.clearRect(0, 0, overlay.width, overlay.height);
      paintMarks(octx, overlay, currentPage, null);
      updateMarkButtons();
    }
    overlay.addEventListener("pointerup", endDraw);
    overlay.addEventListener("pointercancel", function () {
      drawing = null;
      var octx = overlay.getContext("2d");
      octx.clearRect(0, 0, overlay.width, overlay.height);
      paintMarks(octx, overlay, currentPage, null);
    });
  }

  async function exportRedacted() {
    if (!fileBytes || !marks.length || busy) return;
    busy = true;
    updateMarkButtons();
    setStatus("Rasterizing redacted pages locally…");
    setProgress(4);
    try {
      await ensureLibs();
      var src = await window.PDFLib.PDFDocument.load(copyBytes(fileBytes), { ignoreEncryption: true });
      var out = await window.PDFLib.PDFDocument.create();
      var affected = {};
      marks.forEach(function (m) { affected[m.page] = true; });
      for (var i = 1; i <= pageCount; i++) {
        if (!affected[i]) {
          var copied = await out.copyPages(src, [i - 1]);
          out.addPage(copied[0]);
        } else {
          var page = await pdfDoc.getPage(i);
          var base = page.getViewport({ scale: 1 });
          var canvas = document.createElement("canvas");
          var rendered = await renderPageToCanvas(i, 2, canvas);
          rendered.ctx.fillStyle = "#000000";
          marksFor(i).forEach(function (m) {
            rendered.ctx.fillRect(
              m.x * canvas.width,
              m.y * canvas.height,
              m.w * canvas.width,
              m.h * canvas.height
            );
          });
          var blob = await canvasToBlob(canvas, "image/png");
          var png = await out.embedPng(await blob.arrayBuffer());
          var newPage = out.addPage([base.width, base.height]);
          newPage.drawImage(png, { x: 0, y: 0, width: base.width, height: base.height });
        }
        setProgress(8 + Math.round((i / pageCount) * 84));
      }
      out.setTitle("");
      out.setAuthor("");
      out.setSubject("");
      out.setKeywords([]);
      out.setProducer("Local PDF Tools");
      out.setCreator("Local PDF Tools");
      var bytes = await out.save({ useObjectStreams: true });
      downloadBytes(bytes, baseName() + "-redacted.pdf");
      showCompare(fileBytes.length, bytes.length);
      setStatus("Redacted PDF downloaded. Marked pages were flattened to images, so covered text cannot be copied back.", "ok");
      setProgress(100);
    } catch (err) {
      console.error(err);
      setStatus("Could not export the redacted PDF. " + (err && err.message ? err.message : ""), "bad");
    } finally {
      busy = false;
      updateMarkButtons();
    }
  }

  function targetBytesFromInputs() {
    var value = Number($("targetValue").value);
    var unit = $("targetUnit").value;
    if (!isFinite(value) || value <= 0) return 0;
    return Math.round(value * (unit === "MB" ? 1000 * 1000 : 1000));
  }

  function syncSliderFromTarget() {
    var bytes = targetBytesFromInputs();
    var kb = Math.round(bytes / 1000);
    kb = Math.max(50, Math.min(10000, kb || 50));
    $("targetSlider").value = String(kb);
  }

  async function buildCompressed(scale, quality) {
    var out = await window.PDFLib.PDFDocument.create();
    for (var i = 1; i <= pageCount; i++) {
      var page = await pdfDoc.getPage(i);
      var base = page.getViewport({ scale: 1 });
      var canvas = document.createElement("canvas");
      await renderPageToCanvas(i, scale, canvas);
      var blob = await canvasToBlob(canvas, "image/jpeg", quality);
      var jpg = await out.embedJpg(await blob.arrayBuffer());
      var newPage = out.addPage([base.width, base.height]);
      newPage.drawImage(jpg, { x: 0, y: 0, width: base.width, height: base.height });
      canvas.width = 0;
      canvas.height = 0;
    }
    out.setProducer("Local PDF Tools");
    out.setCreator("Local PDF Tools");
    var bytes = await out.save({ useObjectStreams: true });
    return { bytes: bytes, size: bytes.length, scale: scale, quality: quality };
  }

  function rememberSmallest(smallest, candidate) {
    if (!smallest || candidate.size < smallest.size) return candidate;
    return smallest;
  }

  async function compressToTarget(target) {
    var scales = [2.0, 1.65, 1.35, 1.1, 0.9, 0.72, 0.56, 0.42, 0.32, 0.24];
    var best = null;
    var smallest = null;
    var steps = scales.length * 3;
    var done = 0;
    function tick() {
      done++;
      setProgress(6 + Math.round((done / steps) * 88));
    }
    for (var s = 0; s < scales.length; s++) {
      var scale = scales[s];
      setStatus("Trying render scale " + scale.toFixed(2) + "…");
      var hi = await buildCompressed(scale, 0.92);
      tick();
      smallest = rememberSmallest(smallest, hi);
      if (hi.size <= target) {
        best = hi;
        break;
      }
      var lo = await buildCompressed(scale, 0.38);
      tick();
      smallest = rememberSmallest(smallest, lo);
      if (lo.size > target) continue;
      var lowQ = 0.38;
      var highQ = 0.92;
      var local = lo;
      for (var k = 0; k < 6; k++) {
        var mid = (lowQ + highQ) / 2;
        var got = await buildCompressed(scale, mid);
        tick();
        smallest = rememberSmallest(smallest, got);
        if (got.size <= target) {
          local = got;
          lowQ = mid;
        } else {
          highQ = mid;
        }
      }
      best = local;
      break;
    }
    return { best: best, smallest: smallest };
  }

  function showCompare(before, after) {
    $("compare").classList.remove("hidden");
    $("origSize").textContent = formatBytes(before);
    $("newSize").textContent = formatBytes(after);
    var saved = before > 0 ? Math.round((1 - after / before) * 100) : 0;
    $("savedPct").textContent = (saved > 0 ? saved : 0) + "%";
  }

  async function runCompress() {
    if (!fileBytes || busy) return;
    var target = targetBytesFromInputs();
    if (!target) {
      setStatus("Enter a target size greater than zero.", "bad");
      return;
    }
    busy = true;
    $("compressBtn").disabled = true;
    setProgress(3);
    try {
      await ensureLibs();
      if (fileBytes.length <= target) {
        downloadBytes(copyBytes(fileBytes), baseName() + "-original.pdf");
        showCompare(fileBytes.length, fileBytes.length);
        setStatus("This PDF is already " + formatBytes(fileBytes.length) + ", which is within " + formatBytes(target) + ". The original file was downloaded unchanged.", "ok");
        setProgress(100);
        return;
      }
      setStatus("Compressing locally to stay at or under " + formatBytes(target) + "…");
      var result = await compressToTarget(target);
      if (result.best) {
        downloadBytes(result.best.bytes, baseName() + "-compressed.pdf");
        showCompare(fileBytes.length, result.best.size);
        setStatus("Compressed to " + formatBytes(result.best.size) + ", at or under the " + formatBytes(target) + " target.", "ok");
      } else if (result.smallest) {
        downloadBytes(result.smallest.bytes, baseName() + "-smallest.pdf");
        showCompare(fileBytes.length, result.smallest.size);
        setStatus("Could not reach " + formatBytes(target) + ". Smallest local result was " + formatBytes(result.smallest.size) + " and was downloaded.", "bad");
      } else {
        setStatus("Compression did not produce a file.", "bad");
      }
      setProgress(100);
    } catch (err) {
      console.error(err);
      setStatus("Compression failed. " + (err && err.message ? err.message : ""), "bad");
    } finally {
      busy = false;
      $("compressBtn").disabled = !fileBytes;
    }
  }

  async function handleFile(file) {
    if (!file) return;
    if (file.type && file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) {
      setStatus("Please choose a PDF file.", "bad");
      return;
    }
    setStatus("Opening PDF locally…");
    setProgress(8);
    try {
      await ensureLibs();
      var buf = await file.arrayBuffer();
      fileBytes = new Uint8Array(buf);
      fileName = file.name || "document.pdf";
      marks = [];
      undoStack = [];
      pdfDoc = await openPdf(fileBytes);
      pageCount = pdfDoc.numPages;
      currentPage = 1;
      $("workspace").classList.remove("hidden");
      $("fileMeta").textContent = fileName + " · " + pageCount + " page" + (pageCount === 1 ? "" : "s") + " · " + formatBytes(fileBytes.length);
      $("compressBtn").disabled = false;
      await showPage(1);
      await buildThumbs();
      setStatus("PDF loaded in this browser. Nothing was uploaded.", "ok");
      setProgress(0);
      $("progressWrap").classList.add("hidden");
    } catch (err) {
      console.error(err);
      fileBytes = null;
      pdfDoc = null;
      var msg = err && err.message ? err.message : "Could not open this PDF.";
      if (/password/i.test(msg) || (err && err.name === "PasswordException")) {
        msg = "This PDF is password-protected. Remove the password locally, then try again.";
      } else if (/load/i.test(msg) || /Failed to fetch/i.test(msg) || /Library/i.test(msg)) {
        msg = "Could not load the PDF engine from the CDN. Check your connection and reload. Your file was not uploaded.";
      }
      setStatus(msg, "bad");
      setProgress(0);
    }
  }

  function setMode(next) {
    mode = next;
    document.querySelectorAll(".tabs button").forEach(function (b) {
      b.setAttribute("aria-selected", b.dataset.mode === mode ? "true" : "false");
    });
    $("redactControls").classList.toggle("hidden", mode !== "redact");
    $("compressControls").classList.toggle("hidden", mode !== "compress");
    $("drawLayer").style.pointerEvents = mode === "redact" ? "auto" : "none";
    $("drawHint").classList.toggle("hidden", mode !== "redact");
    if (pdfDoc) showPage(currentPage);
  }

  function bind() {
    var drop = $("drop");
    var input = $("fileInput");
    drop.addEventListener("click", function () { input.click(); });
    drop.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input.click(); }
    });
    input.addEventListener("change", function () {
      if (input.files && input.files[0]) handleFile(input.files[0]);
      input.value = "";
    });
    ["dragenter", "dragover"].forEach(function (name) {
      drop.addEventListener(name, function (e) {
        e.preventDefault();
        drop.classList.add("drag");
      });
    });
    ["dragleave", "drop"].forEach(function (name) {
      drop.addEventListener(name, function (e) {
        e.preventDefault();
        drop.classList.remove("drag");
      });
    });
    drop.addEventListener("drop", function (e) {
      var file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) handleFile(file);
    });
    document.querySelectorAll(".tabs button").forEach(function (b) {
      b.addEventListener("click", function () { setMode(b.dataset.mode); });
    });
    $("prevPage").addEventListener("click", function () { showPage(currentPage - 1); });
    $("nextPage").addEventListener("click", function () { showPage(currentPage + 1); });
    $("thumbs").addEventListener("click", function (e) {
      var btn = e.target.closest(".thumb");
      if (btn) showPage(Number(btn.dataset.page));
    });
    $("undoBtn").addEventListener("click", function () {
      var last = undoStack.pop();
      if (!last) return;
      var idx = marks.lastIndexOf(last);
      if (idx >= 0) marks.splice(idx, 1);
      showPage(currentPage);
    });
    $("clearBtn").addEventListener("click", function () {
      marks = [];
      undoStack = [];
      showPage(currentPage);
    });
    $("exportRedactBtn").addEventListener("click", exportRedacted);
    $("compressBtn").addEventListener("click", runCompress);
    document.querySelectorAll(".presets button").forEach(function (b) {
      b.addEventListener("click", function () {
        var kb = Number(b.dataset.kb);
        if (kb >= 1000 && kb % 1000 === 0) {
          $("targetValue").value = String(kb / 1000);
          $("targetUnit").value = "MB";
        } else {
          $("targetValue").value = String(kb);
          $("targetUnit").value = "KB";
        }
        document.querySelectorAll(".presets button").forEach(function (x) {
          x.setAttribute("aria-pressed", x === b ? "true" : "false");
        });
        syncSliderFromTarget();
      });
    });
    $("targetSlider").addEventListener("input", function () {
      var kb = Number($("targetSlider").value);
      if (kb >= 1000) {
        $("targetUnit").value = "MB";
        $("targetValue").value = (kb / 1000).toFixed(kb % 1000 === 0 ? 0 : 2);
      } else {
        $("targetUnit").value = "KB";
        $("targetValue").value = String(kb);
      }
    });
    $("targetValue").addEventListener("change", syncSliderFromTarget);
    $("targetUnit").addEventListener("change", syncSliderFromTarget);
    document.addEventListener("keydown", function (e) {
      if (!pdfDoc) return;
      if (e.key === "ArrowLeft") showPage(currentPage - 1);
      if (e.key === "ArrowRight") showPage(currentPage + 1);
      if ((e.key === "z" || e.key === "Z") && (e.ctrlKey || e.metaKey) && mode === "redact") {
        e.preventDefault();
        $("undoBtn").click();
      }
    });
    bindDraw();
    setMode("redact");
  }

  window.PdfTools = {
    formatBytes: formatBytes,
    ensureLibs: ensureLibs,
    handleFile: handleFile,
    exportRedacted: exportRedacted,
    compressToTarget: compressToTarget,
    getState: function () {
      return { marks: marks, pageCount: pageCount, size: fileBytes ? fileBytes.length : 0, currentPage: currentPage };
    }
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
