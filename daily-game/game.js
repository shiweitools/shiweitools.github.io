/* GridSum Daily — deterministic UTC puzzles, local stats, share grid. */
(function (root) {
  "use strict";

  var SIZE = 5;
  var EPOCH_UTC = Date.UTC(2026, 0, 1);
  var SHARE_URL = "https://shiweitools.github.io/daily-game/";
  var STORE_STATS = "gridsum.stats.v1";
  var STORE_DAILY = "gridsum.daily.v1";
  var STORE_SEEN = "gridsum.seenRules.v1";
  var MAX_HINTS = 3;

  function hashSeed(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function utcDateKey(date) {
    var d = date || new Date();
    return d.toISOString().slice(0, 10);
  }

  function dayNumber(dateKey) {
    var parts = dateKey.split("-").map(Number);
    var utc = Date.UTC(parts[0], parts[1] - 1, parts[2]);
    return Math.floor((utc - EPOCH_UTC) / 86400000) + 1;
  }

  function yesterdayKey(dateKey) {
    var parts = dateKey.split("-").map(Number);
    var utc = Date.UTC(parts[0], parts[1] - 1, parts[2]) - 86400000;
    return new Date(utc).toISOString().slice(0, 10);
  }

  function keptSum(grid, mask, row) {
    var sum = 0;
    for (var c = 0; c < SIZE; c++) {
      if (mask & (1 << c)) sum += grid[row][c];
    }
    return sum;
  }

  function masksForRow(grid, row, target) {
    var out = [];
    for (var mask = 0; mask < (1 << SIZE); mask++) {
      if (keptSum(grid, mask, row) === target) out.push(mask);
    }
    return out;
  }

  function colAdds(grid, row, mask, cols) {
    for (var c = 0; c < SIZE; c++) {
      if (mask & (1 << c)) cols[c] += grid[row][c];
    }
  }

  function countSolutions(grid, rowTargets, colTargets, limit) {
    var cap = limit || 2;
    var rowMasks = [];
    for (var r = 0; r < SIZE; r++) {
      rowMasks.push(masksForRow(grid, r, rowTargets[r]));
      if (!rowMasks[r].length) return 0;
    }
    var left = Object.create(null);
    var a, b, c, i, j, k;
    for (i = 0; i < rowMasks[0].length; i++) {
      for (j = 0; j < rowMasks[1].length; j++) {
        for (k = 0; k < rowMasks[2].length; k++) {
          var cols = [0, 0, 0, 0, 0];
          a = rowMasks[0][i];
          b = rowMasks[1][j];
          c = rowMasks[2][k];
          colAdds(grid, 0, a, cols);
          colAdds(grid, 1, b, cols);
          colAdds(grid, 2, c, cols);
          var key = cols.join(",");
          left[key] = (left[key] || 0) + 1;
        }
      }
    }
    var total = 0;
    for (i = 0; i < rowMasks[3].length; i++) {
      for (j = 0; j < rowMasks[4].length; j++) {
        var cols2 = [0, 0, 0, 0, 0];
        colAdds(grid, 3, rowMasks[3][i], cols2);
        colAdds(grid, 4, rowMasks[4][j], cols2);
        var need = [];
        var ok = true;
        for (c = 0; c < SIZE; c++) {
          var n = colTargets[c] - cols2[c];
          if (n < 0) { ok = false; break; }
          need.push(n);
        }
        if (!ok) continue;
        total += left[need.join(",")] || 0;
        if (total >= cap) return total;
      }
    }
    return total;
  }

  function generatePuzzle(seedText) {
    var rng = mulberry32(hashSeed(String(seedText)));
    for (var attempt = 0; attempt < 400; attempt++) {
      var grid = [];
      var solution = [];
      var crossed = 0;
      var r, c;
      for (r = 0; r < SIZE; r++) {
        grid[r] = [];
        solution[r] = [];
        for (c = 0; c < SIZE; c++) {
          grid[r][c] = 1 + Math.floor(rng() * 9);
          var keep = rng() < 0.58;
          solution[r][c] = keep;
          if (!keep) crossed++;
        }
      }
      if (crossed < 6 || crossed > 16) continue;
      var rowTargets = [];
      var colTargets = [0, 0, 0, 0, 0];
      var emptyRow = false;
      for (r = 0; r < SIZE; r++) {
        var rs = 0;
        var keptInRow = 0;
        for (c = 0; c < SIZE; c++) {
          if (solution[r][c]) {
            rs += grid[r][c];
            colTargets[c] += grid[r][c];
            keptInRow++;
          }
        }
        if (keptInRow === 0 || keptInRow === SIZE) emptyRow = true;
        rowTargets.push(rs);
      }
      if (emptyRow) continue;
      var trivialCol = false;
      for (c = 0; c < SIZE; c++) {
        var keptInCol = 0;
        for (r = 0; r < SIZE; r++) if (solution[r][c]) keptInCol++;
        if (keptInCol === 0 || keptInCol === SIZE) trivialCol = true;
      }
      if (trivialCol) continue;
      if (countSolutions(grid, rowTargets, colTargets, 2) !== 1) continue;
      return {
        seed: String(seedText),
        size: SIZE,
        grid: grid,
        solution: solution,
        rowTargets: rowTargets,
        colTargets: colTargets
      };
    }
    throw new Error("Could not generate a unique puzzle");
  }

  function formatTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  function bucketIndex(sec) {
    if (sec < 60) return 0;
    if (sec < 120) return 1;
    if (sec < 180) return 2;
    if (sec < 300) return 3;
    return 4;
  }

  var BUCKETS = ["<1:00", "1–2m", "2–3m", "3–5m", "5m+"];

  function emptyStats() {
    return {
      played: 0,
      wins: 0,
      currentStreak: 0,
      maxStreak: 0,
      lastWinDate: "",
      lastResultDate: "",
      dist: [0, 0, 0, 0, 0],
      practicePlayed: 0,
      practiceWins: 0
    };
  }

  function buildShareText(opts) {
    var lines = [];
    var title = opts.practice
      ? "GridSum Practice"
      : "GridSum Daily #" + opts.day;
    var tail = opts.won ? formatTime(opts.seconds) : "X";
    if (opts.hints) tail += " · " + opts.hints + " hint" + (opts.hints === 1 ? "" : "s");
    lines.push(title + "  " + tail);
    for (var r = 0; r < SIZE; r++) {
      var row = "";
      for (var c = 0; c < SIZE; c++) {
        row += opts.crossed[r][c] ? "⬛" : "🟩";
      }
      lines.push(row);
    }
    lines.push(SHARE_URL);
    return lines.join("\n");
  }

  var api = {
    SIZE: SIZE,
    SHARE_URL: SHARE_URL,
    BUCKETS: BUCKETS,
    hashSeed: hashSeed,
    mulberry32: mulberry32,
    utcDateKey: utcDateKey,
    dayNumber: dayNumber,
    yesterdayKey: yesterdayKey,
    generatePuzzle: generatePuzzle,
    countSolutions: countSolutions,
    formatTime: formatTime,
    bucketIndex: bucketIndex,
    emptyStats: emptyStats,
    buildShareText: buildShareText
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
  root.GridSum = api;

  if (typeof document === "undefined") return;

  var state = null;
  var cursor = { r: 0, c: 0 };
  var timerId = null;
  var toastId = null;

  function $(id) { return document.getElementById(id); }

  function loadJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }

  function loadStats() {
    var s = loadJSON(STORE_STATS, null);
    var base = emptyStats();
    if (!s || typeof s !== "object") return base;
    Object.keys(base).forEach(function (k) {
      if (s[k] !== undefined) base[k] = s[k];
    });
    if (!Array.isArray(base.dist) || base.dist.length !== 5) base.dist = [0, 0, 0, 0, 0];
    return base;
  }

  function cloneCrossed(src) {
    return src.map(function (row) { return row.slice(); });
  }

  function blankCrossed() {
    var out = [];
    for (var r = 0; r < SIZE; r++) out.push([false, false, false, false, false]);
    return out;
  }

  function isCrossedSolutionMatch() {
    for (var r = 0; r < SIZE; r++) {
      for (var c = 0; c < SIZE; c++) {
        var shouldCross = !state.puzzle.solution[r][c];
        if (!!state.crossed[r][c] !== shouldCross) return false;
      }
    }
    return true;
  }

  function lineSums() {
    var rows = [];
    var cols = [0, 0, 0, 0, 0];
    for (var r = 0; r < SIZE; r++) {
      var sum = 0;
      for (var c = 0; c < SIZE; c++) {
        if (!state.crossed[r][c]) {
          sum += state.puzzle.grid[r][c];
          cols[c] += state.puzzle.grid[r][c];
        }
      }
      rows.push(sum);
    }
    return { rows: rows, cols: cols };
  }

  function allTargetsMet() {
    var sums = lineSums();
    for (var i = 0; i < SIZE; i++) {
      if (sums.rows[i] !== state.puzzle.rowTargets[i]) return false;
      if (sums.cols[i] !== state.puzzle.colTargets[i]) return false;
    }
    return true;
  }

  function elapsedNow() {
    if (!state) return 0;
    if (state.status !== "playing") return state.elapsed;
    if (!state.runningSince) return state.elapsed;
    return state.elapsed + (Date.now() - state.runningSince) / 1000;
  }

  function pauseClock() {
    if (state && state.status === "playing" && state.runningSince) {
      state.elapsed += (Date.now() - state.runningSince) / 1000;
      state.runningSince = 0;
    }
  }

  function resumeClock() {
    if (state && state.status === "playing" && !state.runningSince && !document.hidden) {
      state.runningSince = Date.now();
    }
  }

  function persistDaily() {
    if (!state || state.mode !== "daily") return;
    pauseClock();
    saveJSON(STORE_DAILY, {
      date: state.dateKey,
      crossed: state.crossed,
      elapsed: state.elapsed,
      hints: state.hints,
      status: state.status,
      history: state.history
    });
    resumeClock();
  }

  function startTimerLoop() {
    if (timerId) clearInterval(timerId);
    timerId = setInterval(function () {
      if (!state) return;
      $("timer").textContent = formatTime(elapsedNow());
      if (state.mode === "daily" && state.status === "playing" && Math.floor(elapsedNow()) % 5 === 0) {
        persistDaily();
      }
    }, 500);
  }

  function toast(msg) {
    var el = $("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastId);
    toastId = setTimeout(function () { el.classList.remove("show"); }, 1800);
  }

  function setStatus(text, kind) {
    var el = $("status");
    el.textContent = text;
    el.className = "status" + (kind ? " " + kind : "");
  }

  function render() {
    var board = $("board");
    board.innerHTML = "";
    var sums = lineSums();
    var r, c;
    for (r = 0; r < SIZE; r++) {
      for (c = 0; c < SIZE; c++) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cell";
        btn.dataset.r = String(r);
        btn.dataset.c = String(c);
        btn.textContent = String(state.puzzle.grid[r][c]);
        var crossed = !!state.crossed[r][c];
        if (crossed) btn.classList.add("crossed");
        if (state.hinted && state.hinted[r][c]) btn.classList.add("hinted");
        if (cursor.r === r && cursor.c === c) btn.classList.add("cursor");
        btn.setAttribute("aria-pressed", crossed ? "true" : "false");
        btn.setAttribute("aria-label", "Row " + (r + 1) + " column " + (c + 1) + ", number " + state.puzzle.grid[r][c] + (crossed ? ", crossed out" : ", kept"));
        btn.disabled = state.status !== "playing";
        board.appendChild(btn);
      }
      var rt = document.createElement("div");
      rt.className = "target";
      rt.setAttribute("aria-label", "Row " + (r + 1) + " target " + state.puzzle.rowTargets[r] + ", current " + sums.rows[r]);
      var rowClass = sums.rows[r] === state.puzzle.rowTargets[r] ? "ok" : (sums.rows[r] > state.puzzle.rowTargets[r] ? "" : "");
      if (sums.rows[r] === state.puzzle.rowTargets[r]) rt.classList.add("ok");
      else if (sums.rows[r] < state.puzzle.rowTargets[r]) rt.classList.add("over");
      rt.innerHTML = "<span>" + state.puzzle.rowTargets[r] + "</span><small>" + sums.rows[r] + "</small>";
      board.appendChild(rt);
    }
    for (c = 0; c < SIZE; c++) {
      var ct = document.createElement("div");
      ct.className = "target";
      ct.setAttribute("aria-label", "Column " + (c + 1) + " target " + state.puzzle.colTargets[c] + ", current " + sums.cols[c]);
      if (sums.cols[c] === state.puzzle.colTargets[c]) ct.classList.add("ok");
      else if (sums.cols[c] < state.puzzle.colTargets[c]) ct.classList.add("over");
      ct.innerHTML = "<span>" + state.puzzle.colTargets[c] + "</span><small>" + sums.cols[c] + "</small>";
      board.appendChild(ct);
    }
    var corner = document.createElement("div");
    corner.className = "corner";
    board.appendChild(corner);

    $("dayLabel").textContent = state.mode === "daily" ? ("Day " + state.day) : "Practice";
    $("timer").textContent = formatTime(elapsedNow());
    $("hintBtn").textContent = "Hint (" + (MAX_HINTS - state.hints) + ")";
    $("hintBtn").disabled = state.status !== "playing" || state.hints >= MAX_HINTS;
    $("undoBtn").disabled = state.status !== "playing" || !state.history.length;
    $("giveUpBtn").disabled = state.status !== "playing";
    $("shareBtn").hidden = state.status === "playing";
    $("newPracticeBtn").hidden = state.mode !== "practice";
    document.querySelectorAll(".tabs button").forEach(function (b) {
      b.setAttribute("aria-selected", b.dataset.mode === state.mode ? "true" : "false");
    });

    if (state.status === "won") {
      setStatus("Solved in " + formatTime(state.elapsed) + ". Nice grid.", "good");
    } else if (state.status === "lost") {
      setStatus("Solution revealed. This one counts as a loss.", "bad");
    } else {
      var over = [];
      for (r = 0; r < SIZE; r++) if (sums.rows[r] < state.puzzle.rowTargets[r]) over.push("row " + (r + 1));
      for (c = 0; c < SIZE; c++) if (sums.cols[c] < state.puzzle.colTargets[c]) over.push("column " + (c + 1));
      if (over.length) setStatus("Too many crossed out in " + over.slice(0, 2).join(" and ") + ". Tap to restore.", "bad");
      else setStatus("Cross out numbers until every row and column matches its target.");
    }
  }

  function recordResult(won) {
    var stats = loadStats();
    if (state.mode === "practice") {
      stats.practicePlayed += 1;
      if (won) stats.practiceWins += 1;
      saveJSON(STORE_STATS, stats);
      return;
    }
    if (stats.lastResultDate === state.dateKey) return;
    stats.played += 1;
    stats.lastResultDate = state.dateKey;
    if (won) {
      stats.wins += 1;
      if (stats.lastWinDate === yesterdayKey(state.dateKey)) stats.currentStreak += 1;
      else stats.currentStreak = 1;
      if (stats.currentStreak > stats.maxStreak) stats.maxStreak = stats.currentStreak;
      stats.lastWinDate = state.dateKey;
      stats.dist[bucketIndex(state.elapsed)] += 1;
    } else {
      stats.currentStreak = 0;
    }
    saveJSON(STORE_STATS, stats);
  }

  function finish(won) {
    if (!state || state.status !== "playing") return;
    pauseClock();
    state.status = won ? "won" : "lost";
    if (!won) {
      for (var r = 0; r < SIZE; r++) {
        for (var c = 0; c < SIZE; c++) state.crossed[r][c] = !state.puzzle.solution[r][c];
      }
    }
    recordResult(won);
    persistDaily();
    render();
    openResult();
  }

  function checkWin() {
    if (state.status !== "playing") return;
    if (allTargetsMet() && isCrossedSolutionMatch()) finish(true);
    else if (allTargetsMet()) finish(true);
  }

  function toggleCell(r, c) {
    if (!state || state.status !== "playing") return;
    state.history.push({ r: r, c: c, prev: !!state.crossed[r][c] });
    state.crossed[r][c] = !state.crossed[r][c];
    cursor = { r: r, c: c };
    persistDaily();
    render();
    var cell = document.querySelector('.cell[data-r="' + r + '"][data-c="' + c + '"]');
    if (cell) cell.classList.add("pop");
    checkWin();
  }

  function undo() {
    if (!state || state.status !== "playing" || !state.history.length) return;
    var last = state.history.pop();
    state.crossed[last.r][last.c] = last.prev;
    persistDaily();
    render();
  }

  function hint() {
    if (!state || state.status !== "playing" || state.hints >= MAX_HINTS) return;
    var wrong = [];
    for (var r = 0; r < SIZE; r++) {
      for (var c = 0; c < SIZE; c++) {
        var shouldCross = !state.puzzle.solution[r][c];
        if (!!state.crossed[r][c] !== shouldCross) wrong.push({ r: r, c: c, shouldCross: shouldCross });
      }
    }
    if (!wrong.length) return;
    var pick = wrong[Math.floor(Math.random() * wrong.length)];
    state.history.push({ r: pick.r, c: pick.c, prev: !!state.crossed[pick.r][pick.c] });
    state.crossed[pick.r][pick.c] = pick.shouldCross;
    if (!state.hinted) state.hinted = blankCrossed();
    state.hinted[pick.r][pick.c] = true;
    state.hints += 1;
    persistDaily();
    render();
    checkWin();
  }

  function loadDaily() {
    var dateKey = utcDateKey();
    var puzzle = generatePuzzle("gridsum-daily-" + dateKey);
    var saved = loadJSON(STORE_DAILY, null);
    state = {
      mode: "daily",
      dateKey: dateKey,
      day: dayNumber(dateKey),
      puzzle: puzzle,
      crossed: blankCrossed(),
      hinted: blankCrossed(),
      history: [],
      hints: 0,
      elapsed: 0,
      runningSince: 0,
      status: "playing"
    };
    if (saved && saved.date === dateKey && Array.isArray(saved.crossed)) {
      state.crossed = saved.crossed;
      state.elapsed = Number(saved.elapsed) || 0;
      state.hints = Number(saved.hints) || 0;
      state.status = saved.status || "playing";
      state.history = Array.isArray(saved.history) ? saved.history : [];
    }
    cursor = { r: 0, c: 0 };
    resumeClock();
    render();
    if (state.status !== "playing") openResult();
  }

  function loadPractice() {
    var seed = "gridsum-practice-" + Date.now() + "-" + Math.floor(Math.random() * 1e9);
    state = {
      mode: "practice",
      dateKey: utcDateKey(),
      day: dayNumber(utcDateKey()),
      puzzle: generatePuzzle(seed),
      crossed: blankCrossed(),
      hinted: blankCrossed(),
      history: [],
      hints: 0,
      elapsed: 0,
      runningSince: 0,
      status: "playing"
    };
    cursor = { r: 0, c: 0 };
    resumeClock();
    render();
  }

  function shareText() {
    return buildShareText({
      practice: state.mode === "practice",
      day: state.day,
      won: state.status === "won",
      seconds: state.elapsed,
      hints: state.hints,
      crossed: state.crossed
    });
  }

  function copyShare() {
    var text = shareText();
    function ok() { toast("Copied"); }
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        ok();
      } catch (e) {
        toast("Copy failed — select the result text");
      }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(ok).catch(fallback);
    } else fallback();
  }

  function openModal(id) { $(id).hidden = false; }
  function closeModal(id) { $(id).hidden = true; }

  function openResult() {
    $("resultTitle").textContent = state.status === "won" ? "Puzzle solved" : "Puzzle over";
    $("sharePreview").textContent = shareText();
    openModal("resultModal");
  }

  function renderStats() {
    var s = loadStats();
    var winPct = s.played ? Math.round((s.wins / s.played) * 100) : 0;
    $("statPlayed").textContent = String(s.played);
    $("statWin").textContent = winPct + "%";
    $("statStreak").textContent = String(s.currentStreak);
    $("statMax").textContent = String(s.maxStreak);
    var max = Math.max.apply(null, s.dist.concat([1]));
    var bars = $("distBars");
    bars.innerHTML = "";
    BUCKETS.forEach(function (label, i) {
      var row = document.createElement("div");
      row.className = "bar-row";
      var pct = Math.round((s.dist[i] / max) * 100);
      row.innerHTML = "<span>" + label + "</span><div class=\"bar\"><i style=\"width:" + pct + "%\"></i></div><span>" + s.dist[i] + "</span>";
      bars.appendChild(row);
    });
    $("practiceNote").textContent = "Practice games: " + s.practicePlayed + " played, " + s.practiceWins + " solved. Practice does not change your daily streak.";
  }

  function bind() {
    $("board").addEventListener("click", function (e) {
      var btn = e.target.closest(".cell");
      if (!btn) return;
      toggleCell(Number(btn.dataset.r), Number(btn.dataset.c));
    });
    $("undoBtn").addEventListener("click", undo);
    $("hintBtn").addEventListener("click", hint);
    $("giveUpBtn").addEventListener("click", function () {
      if (state && state.status === "playing") finish(false);
    });
    $("shareBtn").addEventListener("click", function () {
      if (state && state.status !== "playing") openResult();
    });
    $("copyBtn").addEventListener("click", copyShare);
    $("newPracticeBtn").addEventListener("click", function () {
      loadPractice();
      closeModal("resultModal");
    });
    $("helpBtn").addEventListener("click", function () { openModal("rulesModal"); });
    $("statsBtn").addEventListener("click", function () { renderStats(); openModal("statsModal"); });
    document.querySelectorAll("[data-close]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        closeModal(btn.getAttribute("data-close"));
        if (btn.getAttribute("data-close") === "rulesModal") {
          try { localStorage.setItem(STORE_SEEN, "1"); } catch (e) {}
          resumeClock();
        }
      });
    });
    document.querySelectorAll(".tabs button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mode = btn.dataset.mode;
        if (!state || state.mode === mode) return;
        pauseClock();
        persistDaily();
        if (mode === "practice") loadPractice();
        else loadDaily();
      });
    });
    document.addEventListener("keydown", function (e) {
      if (!state) return;
      var tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "Escape") {
        closeModal("rulesModal");
        closeModal("statsModal");
        closeModal("resultModal");
        return;
      }
      if (!$("rulesModal").hidden || !$("statsModal").hidden) return;
      var key = e.key;
      if (key === "ArrowUp") { cursor.r = (cursor.r + SIZE - 1) % SIZE; e.preventDefault(); render(); }
      else if (key === "ArrowDown") { cursor.r = (cursor.r + 1) % SIZE; e.preventDefault(); render(); }
      else if (key === "ArrowLeft") { cursor.c = (cursor.c + SIZE - 1) % SIZE; e.preventDefault(); render(); }
      else if (key === "ArrowRight") { cursor.c = (cursor.c + 1) % SIZE; e.preventDefault(); render(); }
      else if (key === " " || key === "Enter") {
        if (!$("resultModal").hidden) return;
        e.preventDefault();
        toggleCell(cursor.r, cursor.c);
      } else if (key === "u" || key === "U" || key === "Backspace") {
        e.preventDefault();
        undo();
      } else if (key === "h" || key === "H") {
        hint();
      }
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) pauseClock();
      else resumeClock();
      persistDaily();
    });
    window.addEventListener("pagehide", function () { persistDaily(); });
  }

  function boot() {
    bind();
    loadDaily();
    startTimerLoop();
    var seen = false;
    try { seen = localStorage.getItem(STORE_SEEN) === "1"; } catch (e) {}
    if (!seen) {
      pauseClock();
      openModal("rulesModal");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})(typeof window !== "undefined" ? window : globalThis);
