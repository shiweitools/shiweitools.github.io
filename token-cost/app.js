const MODELS = [
  {
    "id": "openai-gpt-6.3-astra",
    "provider": "OpenAI",
    "name": "GPT-6.3 Astra",
    "tier": "Flagship",
    "contextWindow": 1050000,
    "input": 8,
    "output": 40,
    "cached": 0.4,
    "batchInput": 4,
    "batchOutput": 20,
    "batchCached": 0.2,
    "batchIgnoresCache": false,
    "pricingUrl": "https://developers.openai.com/api/docs/pricing",
    "signupUrl": "https://platform.openai.com/signup",
    "notes": "Standard short-context rates (up to 272k input tokens). Batch API is half of Standard.",
    "verified": "Dec 2026"
  },
  {
    "id": "openai-gpt-6.2-sol",
    "provider": "OpenAI",
    "name": "GPT-6.2 Sol",
    "tier": "Balanced",
    "contextWindow": 1050000,
    "input": 2,
    "output": 10,
    "cached": 0.1,
    "batchInput": 1,
    "batchOutput": 5,
    "batchCached": 0.05,
    "batchIgnoresCache": false,
    "pricingUrl": "https://developers.openai.com/api/docs/pricing",
    "signupUrl": "https://platform.openai.com/signup",
    "notes": "Standard short-context rates. Batch API is half of Standard.",
    "verified": "Dec 2026"
  },
  {
    "id": "openai-gpt-6.1-terra",
    "provider": "OpenAI",
    "name": "GPT-6.1 Terra",
    "tier": "Balanced",
    "contextWindow": 1050000,
    "input": 1,
    "output": 5,
    "cached": 0.05,
    "batchInput": 0.5,
    "batchOutput": 2.5,
    "batchCached": 0.025,
    "batchIgnoresCache": false,
    "pricingUrl": "https://developers.openai.com/api/docs/pricing",
    "signupUrl": "https://platform.openai.com/signup",
    "notes": "Standard short-context rates. Batch API is half of Standard.",
    "verified": "Dec 2026"
  },
  {
    "id": "openai-gpt-6-luna",
    "provider": "OpenAI",
    "name": "GPT-6 Luna",
    "tier": "Budget/Mini",
    "contextWindow": 1050000,
    "input": 0.1,
    "output": 0.5,
    "cached": 0.01,
    "batchInput": 0.05,
    "batchOutput": 0.25,
    "batchCached": 0.005,
    "batchIgnoresCache": false,
    "pricingUrl": "https://developers.openai.com/api/docs/pricing",
    "signupUrl": "https://platform.openai.com/signup",
    "notes": "Standard short-context rates. Batch API is half of Standard.",
    "verified": "Dec 2026"
  },
  {
    "id": "anthropic-fable-5.2",
    "provider": "Anthropic",
    "name": "Claude Fable 5.2",
    "tier": "Reasoning",
    "contextWindow": 1000000,
    "input": 8,
    "output": 40,
    "cached": 0.2,
    "batchInput": 4,
    "batchOutput": 20,
    "batchCached": 0.1,
    "batchIgnoresCache": false,
    "pricingUrl": "https://platform.claude.com/docs/en/about-claude/pricing",
    "signupUrl": "https://console.anthropic.com/",
    "notes": "Cache hit is $0.20/MTok. Batch is 50% off, and cache multipliers stack with Batch.",
    "verified": "Dec 2026"
  },
  {
    "id": "anthropic-opus-5.6",
    "provider": "Anthropic",
    "name": "Claude Opus 5.6",
    "tier": "Flagship",
    "contextWindow": 1000000,
    "input": 4,
    "output": 20,
    "cached": 0.2,
    "batchInput": 2,
    "batchOutput": 10,
    "batchCached": 0.1,
    "batchIgnoresCache": false,
    "pricingUrl": "https://platform.claude.com/docs/en/about-claude/pricing",
    "signupUrl": "https://console.anthropic.com/",
    "notes": "Cache hit is $0.20/MTok. Batch is 50% off and stacks with caching.",
    "verified": "Dec 2026"
  },
  {
    "id": "anthropic-sonnet-5.6",
    "provider": "Anthropic",
    "name": "Claude Sonnet 5.6",
    "tier": "Balanced",
    "contextWindow": 1000000,
    "input": 2,
    "output": 10,
    "cached": 0.1,
    "batchInput": 1,
    "batchOutput": 5,
    "batchCached": 0.05,
    "batchIgnoresCache": false,
    "pricingUrl": "https://platform.claude.com/docs/en/about-claude/pricing",
    "signupUrl": "https://console.anthropic.com/",
    "notes": "Cache hit is $0.10/MTok. Batch is 50% off and stacks with caching.",
    "verified": "Dec 2026"
  },
  {
    "id": "anthropic-haiku-5.5",
    "provider": "Anthropic",
    "name": "Claude Haiku 5.5",
    "tier": "Budget/Mini",
    "contextWindow": 1000000,
    "input": 0.1,
    "output": 0.5,
    "cached": 0.01,
    "batchInput": 0.05,
    "batchOutput": 0.25,
    "batchCached": 0.005,
    "batchIgnoresCache": false,
    "pricingUrl": "https://platform.claude.com/docs/en/about-claude/pricing",
    "signupUrl": "https://console.anthropic.com/",
    "notes": "Rates shown are for prompts up to 100k tokens. Prompts over 100k are $0.50 input / $2.50 output.",
    "verified": "Dec 2026"
  },
  {
    "id": "google-gemini-4-carbon",
    "provider": "Google Gemini",
    "name": "Gemini 4 Carbon",
    "tier": "Reasoning",
    "contextWindow": 1000000,
    "input": 4,
    "output": 20,
    "cached": 0.2,
    "batchInput": 2,
    "batchOutput": 10,
    "batchCached": 0.1,
    "batchIgnoresCache": false,
    "pricingUrl": "https://ai.google.dev/gemini-api/docs/pricing",
    "signupUrl": "https://aistudio.google.com/",
    "notes": "Paid tier. Implicit caching only. Batch API is 50% of standard. Cache storage fees are not included.",
    "verified": "Dec 2026"
  },
  {
    "id": "google-gemini-4-neon",
    "provider": "Google Gemini",
    "name": "Gemini 4 Neon",
    "tier": "Flagship",
    "contextWindow": 1000000,
    "input": 3,
    "output": 15,
    "cached": 0.15,
    "batchInput": 1.5,
    "batchOutput": 7.5,
    "batchCached": 0.075,
    "batchIgnoresCache": false,
    "pricingUrl": "https://ai.google.dev/gemini-api/docs/pricing",
    "signupUrl": "https://aistudio.google.com/",
    "notes": "Paid tier. Implicit caching only. Batch API is 50% of standard.",
    "verified": "Dec 2026"
  },
  {
    "id": "google-gemini-helium",
    "provider": "Google Gemini",
    "name": "Gemini Helium",
    "tier": "Balanced",
    "contextWindow": 1000000,
    "input": 1.5,
    "output": 7.5,
    "cached": 0.075,
    "batchInput": 0.75,
    "batchOutput": 3.75,
    "batchCached": 0.0375,
    "batchIgnoresCache": false,
    "pricingUrl": "https://ai.google.dev/gemini-api/docs/pricing",
    "signupUrl": "https://aistudio.google.com/",
    "notes": "Paid tier. Implicit caching only. Batch API is 50% of standard.",
    "verified": "Dec 2026"
  },
  {
    "id": "google-gemini-3.8-flash",
    "provider": "Google Gemini",
    "name": "Gemini 3.8 Flash",
    "tier": "Budget/Mini",
    "contextWindow": 1000000,
    "input": 0.75,
    "output": 3.75,
    "cached": 0.075,
    "batchInput": 0.375,
    "batchOutput": 1.875,
    "batchCached": 0.0375,
    "batchIgnoresCache": false,
    "pricingUrl": "https://ai.google.dev/gemini-api/docs/pricing",
    "signupUrl": "https://aistudio.google.com/",
    "notes": "Promotional paid rates through Dec 31, 2026. Starting Jan 1, 2027: $1.50 input / $7.50 output / $0.15 cached. Batch is 50% of the rate in effect.",
    "verified": "Dec 2026"
  },
  {
    "id": "deepseek-flash",
    "provider": "DeepSeek",
    "name": "DeepSeek V4.1 Flash",
    "tier": "Budget/Mini",
    "contextWindow": 1000000,
    "input": 0.3,
    "output": 1.2,
    "cached": 0.006,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://api-docs.deepseek.com/quick_start/pricing",
    "signupUrl": "https://platform.deepseek.com/",
    "notes": "Peak rates shown. Off-peak is half: $0.15 input / $0.60 output / $0.003 cache hit. No published Batch API discount.",
    "verified": "Dec 2026"
  },
  {
    "id": "deepseek-v4-pro",
    "provider": "DeepSeek",
    "name": "DeepSeek V4 Pro",
    "tier": "Flagship",
    "contextWindow": 1000000,
    "input": 1.32,
    "output": 3.96,
    "cached": 0.044,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://api-docs.deepseek.com/quick_start/pricing",
    "signupUrl": "https://platform.deepseek.com/",
    "notes": "Peak rates shown. Off-peak is half: $0.66 input / $1.98 output / $0.022 cache hit. No published Batch API discount.",
    "verified": "Dec 2026"
  },
  {
    "id": "xai-grok-4.7",
    "provider": "xAI",
    "name": "Grok 4.7",
    "tier": "Flagship",
    "contextWindow": 500000,
    "input": 2,
    "output": 6,
    "cached": 0.5,
    "batchInput": 1.6,
    "batchOutput": 4.8,
    "batchCached": 0.4,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.grok.com/developers/pricing",
    "signupUrl": "https://console.x.ai/",
    "notes": "Short-context rates (under 200k prompt tokens). Batch discount is 20% on input, output, and cached tokens.",
    "verified": "Dec 2026"
  },
  {
    "id": "xai-grok-4.3",
    "provider": "xAI",
    "name": "Grok 4.3",
    "tier": "Balanced",
    "contextWindow": 1000000,
    "input": 1.25,
    "output": 2.5,
    "cached": 0.2,
    "batchInput": 1,
    "batchOutput": 2,
    "batchCached": 0.16,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.grok.com/developers/pricing",
    "signupUrl": "https://console.x.ai/",
    "notes": "Short-context rates. Batch discount is 20%.",
    "verified": "Dec 2026"
  },
  {
    "id": "groq-gpt-oss-120b",
    "provider": "Groq",
    "name": "GPT OSS 120B",
    "tier": "Balanced",
    "contextWindow": 131072,
    "input": 0.33,
    "output": 0.71,
    "cached": 0.17,
    "batchInput": 0.165,
    "batchOutput": 0.355,
    "batchCached": null,
    "batchIgnoresCache": true,
    "pricingUrl": "https://console.groq.com/docs/model/openai/gpt-oss-120b",
    "signupUrl": "https://console.groq.com/",
    "notes": "Batch is 50% off and does not stack with caching. Batch tokens bill at the batch rate regardless of cache status.",
    "verified": "Dec 2026"
  },
  {
    "id": "groq-gpt-oss-20b",
    "provider": "Groq",
    "name": "GPT OSS 20B",
    "tier": "Budget/Mini",
    "contextWindow": 131072,
    "input": 0.17,
    "output": 0.36,
    "cached": 0.09,
    "batchInput": 0.085,
    "batchOutput": 0.18,
    "batchCached": null,
    "batchIgnoresCache": true,
    "pricingUrl": "https://console.groq.com/docs/model/openai/gpt-oss-20b",
    "signupUrl": "https://console.groq.com/",
    "notes": "Batch is 50% off and does not stack with caching.",
    "verified": "Dec 2026"
  },
  {
    "id": "together-deepseek-v4.1-flash-1214",
    "provider": "Together AI",
    "name": "DeepSeek V4.1 Flash 1214",
    "tier": "Budget/Mini",
    "contextWindow": 1000000,
    "input": 0.24,
    "output": 0.96,
    "cached": 0.0048,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.together.ai/docs/serverless/models",
    "signupUrl": "https://api.together.ai/",
    "notes": "Serverless chat rates. Together Batch discounts currently apply only to selected audio models, so chat Batch is N/A.",
    "verified": "Dec 2026"
  },
  {
    "id": "together-glm-5.3-flash",
    "provider": "Together AI",
    "name": "GLM-5.3 Flash",
    "tier": "Budget/Mini",
    "contextWindow": 1048575,
    "input": 0.15,
    "output": 0.5,
    "cached": 0.03,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.together.ai/docs/serverless/models",
    "signupUrl": "https://api.together.ai/",
    "notes": "Serverless chat rates. No published chat Batch discount.",
    "verified": "Dec 2026"
  },
  {
    "id": "together-minimax-m3.1-flash",
    "provider": "Together AI",
    "name": "MiniMax M3.1 Flash",
    "tier": "Budget/Mini",
    "contextWindow": 1048576,
    "input": 0.15,
    "output": 0.6,
    "cached": 0.015,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.together.ai/docs/serverless/models",
    "signupUrl": "https://api.together.ai/",
    "notes": "Serverless chat rates. No published chat Batch discount.",
    "verified": "Dec 2026"
  },
  {
    "id": "together-kimi-k3",
    "provider": "Together AI",
    "name": "Kimi K3",
    "tier": "Flagship",
    "contextWindow": 1048576,
    "input": 3,
    "output": 15,
    "cached": 0.3,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.together.ai/docs/serverless/models",
    "signupUrl": "https://api.together.ai/",
    "notes": "Serverless chat rates. No published chat Batch discount.",
    "verified": "Dec 2026"
  },
  {
    "id": "fireworks-deepseek-v4.1-flash-1214",
    "provider": "Fireworks AI",
    "name": "DeepSeek V4.1 Flash 1214",
    "tier": "Budget/Mini",
    "contextWindow": 1048576,
    "input": 0.15,
    "output": 0.6,
    "cached": 0.003,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://fireworks.ai/pricing",
    "signupUrl": "https://fireworks.ai/login",
    "notes": "Standard serverless rates. Fireworks Batch API is paused, so Batch is N/A. Flex for this model is published separately at $0.075 input / $0.00 cached / $0.60 output.",
    "verified": "Dec 2026"
  },
  {
    "id": "fireworks-glm-5.3-flash",
    "provider": "Fireworks AI",
    "name": "GLM 5.3 Flash",
    "tier": "Budget/Mini",
    "contextWindow": 1048576,
    "input": 0.15,
    "output": 0.5,
    "cached": 0.03,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://fireworks.ai/pricing",
    "signupUrl": "https://fireworks.ai/login",
    "notes": "Standard serverless rates. Batch API is paused. Flex is published at 50% of Standard for this model.",
    "verified": "Dec 2026"
  },
  {
    "id": "openrouter-gpt-6.3-astra",
    "provider": "OpenRouter",
    "name": "GPT-6.3 Astra",
    "tier": "Flagship",
    "contextWindow": 1050000,
    "input": 8,
    "output": 40,
    "cached": 0.4,
    "batchInput": 4,
    "batchOutput": 20,
    "batchCached": 0.2,
    "batchIgnoresCache": false,
    "pricingUrl": "https://openrouter.ai/openai/gpt-6.3-astra",
    "signupUrl": "https://openrouter.ai/",
    "notes": "OpenRouter catalog token rates. Standard plan adds a 5.5% fee when buying credits, not on each request.",
    "verified": "Dec 2026"
  },
  {
    "id": "openrouter-claude-sonnet-5.6",
    "provider": "OpenRouter",
    "name": "Claude Sonnet 5.6",
    "tier": "Balanced",
    "contextWindow": 1000000,
    "input": 2,
    "output": 10,
    "cached": 0.1,
    "batchInput": 1,
    "batchOutput": 5,
    "batchCached": 0.05,
    "batchIgnoresCache": false,
    "pricingUrl": "https://openrouter.ai/anthropic/claude-sonnet-5.6",
    "signupUrl": "https://openrouter.ai/",
    "notes": "OpenRouter catalog rates, including the published :batch variant.",
    "verified": "Dec 2026"
  },
  {
    "id": "openrouter-gemini-3.8-flash",
    "provider": "OpenRouter",
    "name": "Gemini 3.8 Flash",
    "tier": "Budget/Mini",
    "contextWindow": 1048576,
    "input": 0.825,
    "output": 4.125,
    "cached": 0.0825,
    "batchInput": 0.375,
    "batchOutput": 1.875,
    "batchCached": 0.0375,
    "batchIgnoresCache": false,
    "pricingUrl": "https://openrouter.ai/google/gemini-3.8-flash",
    "signupUrl": "https://openrouter.ai/",
    "notes": "OpenRouter catalog rates. These differ from Google’s direct promotional rates. Batch uses the published :batch catalog prices.",
    "verified": "Dec 2026"
  },
  {
    "id": "openrouter-grok-4.7",
    "provider": "OpenRouter",
    "name": "Grok 4.7",
    "tier": "Flagship",
    "contextWindow": 500000,
    "input": 2,
    "output": 6,
    "cached": 0.5,
    "batchInput": 1.6,
    "batchOutput": 4.8,
    "batchCached": 0.4,
    "batchIgnoresCache": false,
    "pricingUrl": "https://openrouter.ai/x-ai/grok-4.7",
    "signupUrl": "https://openrouter.ai/",
    "notes": "OpenRouter catalog rates, including the published :batch variant.",
    "verified": "Dec 2026"
  },
  {
    "id": "openrouter-deepseek-v4.1-flash-1214",
    "provider": "OpenRouter",
    "name": "DeepSeek V4.1 Flash 1214",
    "tier": "Budget/Mini",
    "contextWindow": 1048576,
    "input": 0.02,
    "output": 0.1,
    "cached": 0.018,
    "batchInput": 0.02,
    "batchOutput": 0.115,
    "batchCached": 0.001,
    "batchIgnoresCache": false,
    "pricingUrl": "https://openrouter.ai/deepseek/deepseek-v4.1-flash-1214",
    "signupUrl": "https://openrouter.ai/",
    "notes": "OpenRouter catalog rates. The published :batch variant is not a uniform discount versus the standard catalog price.",
    "verified": "Dec 2026"
  },
  {
    "id": "openrouter-kimi-k3.2-flash",
    "provider": "OpenRouter",
    "name": "Kimi K3.2 Flash",
    "tier": "Budget/Mini",
    "contextWindow": 1048576,
    "input": 0.3,
    "output": 1.2,
    "cached": 0.006,
    "batchInput": null,
    "batchOutput": null,
    "batchCached": null,
    "batchIgnoresCache": false,
    "pricingUrl": "https://openrouter.ai/moonshotai/kimi-k3.2-flash",
    "signupUrl": "https://openrouter.ai/",
    "notes": "OpenRouter catalog rates. No :batch variant was published for this model.",
    "verified": "Dec 2026"
  },
  {
    "id": "mistral-large-4",
    "provider": "Mistral",
    "name": "Mistral Large 4",
    "tier": "Flagship",
    "contextWindow": 1000000,
    "input": 0.7,
    "output": 2.1,
    "cached": 0.07,
    "batchInput": 0.35,
    "batchOutput": 1.05,
    "batchCached": 0.035,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.mistral.ai/inference/pricing",
    "signupUrl": "https://console.mistral.ai/",
    "notes": "Batch processing is a published 50% discount.",
    "verified": "Dec 2026"
  },
  {
    "id": "mistral-5-flash",
    "provider": "Mistral",
    "name": "Mistral 5 Flash",
    "tier": "Balanced",
    "contextWindow": 1000000,
    "input": 0.21,
    "output": 0.6,
    "cached": 0.025,
    "batchInput": 0.105,
    "batchOutput": 0.3,
    "batchCached": 0.0125,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.mistral.ai/inference/pricing",
    "signupUrl": "https://console.mistral.ai/",
    "notes": "Batch processing is a published 50% discount.",
    "verified": "Dec 2026"
  },
  {
    "id": "mistral-5-nano",
    "provider": "Mistral",
    "name": "Mistral 5 Nano",
    "tier": "Budget/Mini",
    "contextWindow": 1000000,
    "input": 0.105,
    "output": 0.3,
    "cached": 0.0125,
    "batchInput": 0.0525,
    "batchOutput": 0.15,
    "batchCached": 0.00625,
    "batchIgnoresCache": false,
    "pricingUrl": "https://docs.mistral.ai/inference/pricing",
    "signupUrl": "https://console.mistral.ai/",
    "notes": "Batch processing is a published 50% discount.",
    "verified": "Dec 2026"
  }
];

const PRESETS = [
  { id: "support", label: "Customer Support Chatbot", inputTokens: 800, outputTokens: 250, requestsPerDay: 2000, cacheHitRate: 0.4, batch: false },
  { id: "rag", label: "RAG Document Q&A", inputTokens: 4000, outputTokens: 500, requestsPerDay: 800, cacheHitRate: 0.6, batch: false },
  { id: "copilot", label: "Coding Copilot", inputTokens: 2500, outputTokens: 800, requestsPerDay: 1500, cacheHitRate: 0.3, batch: false },
  { id: "classifier", label: "High-Volume Classifier", inputTokens: 400, outputTokens: 40, requestsPerDay: 50000, cacheHitRate: 0.2, batch: true }
];

const state = {
  inputTokens: 800,
  outputTokens: 250,
  requestsPerDay: 2000,
  cacheHitRate: 0.4,
  batch: false,
  baselineId: "openai-gpt-6.3-astra",
  tier: "All",
  sort: "monthly",
  preset: "support"
};

function num(v, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

function costFor(model, usage, requests) {
  const monthlyRequests = requests;
  const monthlyInputTokens = monthlyRequests * usage.inputTokens;
  const monthlyOutputTokens = monthlyRequests * usage.outputTokens;
  const batchApplied = usage.batch && model.batchInput != null && model.batchOutput != null;
  const inputPrice = batchApplied ? model.batchInput : model.input;
  const outputPrice = batchApplied ? model.batchOutput : model.output;
  const cachedPrice = batchApplied ? (model.batchIgnoresCache ? null : model.batchCached) : model.cached;
  const hit = Math.min(0.9, Math.max(0, usage.cacheHitRate));
  const cacheApplied = hit > 0 && cachedPrice != null;
  const cachedTokens = cacheApplied ? monthlyInputTokens * hit : 0;
  const monthlyCost = (monthlyInputTokens - cachedTokens) / 1e6 * inputPrice
    + cachedTokens / 1e6 * (cachedPrice == null ? inputPrice : cachedPrice)
    + monthlyOutputTokens / 1e6 * outputPrice;
  return {
    monthlyRequests,
    monthlyInputTokens,
    monthlyOutputTokens,
    monthlyCost,
    annualCost: monthlyCost * 12,
    cacheApplied,
    batchApplied,
    inputPrice,
    outputPrice,
    cachedPrice
  };
}

function money(n) {
  if (!Number.isFinite(n)) return "—";
  const abs = Math.abs(n);
  if (abs >= 1000) return n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  if (abs >= 1) return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 4 });
}

function price(n) {
  if (n == null || !Number.isFinite(n)) return "N/A";
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n < 0.01 ? 4 : 2, maximumFractionDigits: 4 });
}

function contextLabel(n) {
  if (n >= 1e6) return (n / 1e6).toLocaleString("en-US", { maximumFractionDigits: 2 }) + "M";
  return Math.round(n / 1e3) + "k";
}

function usage() {
  return {
    inputTokens: Math.max(0, state.inputTokens),
    outputTokens: Math.max(0, state.outputTokens),
    requestsPerDay: Math.max(0, state.requestsPerDay),
    cacheHitRate: state.cacheHitRate,
    batch: state.batch
  };
}

function ranked() {
  const u = usage();
  const monthRequests = 30 * u.requestsPerDay;
  const rows = MODELS.filter((m) => state.tier === "All" || m.tier === state.tier).map((model) => ({
    model,
    month: costFor(model, u, monthRequests),
    single: costFor(model, u, 1)
  }));
  rows.sort((a, b) => {
    if (state.sort === "input") return a.month.inputPrice - b.month.inputPrice;
    if (state.sort === "output") return a.month.outputPrice - b.month.outputPrice;
    if (state.sort === "context") return b.model.contextWindow - a.model.contextWindow;
    return a.month.monthlyCost - b.month.monthlyCost;
  });
  return rows;
}

function render() {
  const u = usage();
  const monthRequests = 30 * u.requestsPerDay;
  const baseline = MODELS.find((m) => m.id === state.baselineId) || MODELS[0];
  const baseMonth = costFor(baseline, u, monthRequests);
  const baseSingle = costFor(baseline, u, 1);
  const all = MODELS.map((model) => ({ model, month: costFor(model, u, monthRequests) }));
  const lowest = all.slice().sort((a, b) => a.month.monthlyCost - b.month.monthlyCost)[0];
  const savings = baseMonth.monthlyCost - lowest.month.monthlyCost;

  document.getElementById("monthRequests").textContent = monthRequests.toLocaleString("en-US") + " requests / 30-day month";
  document.getElementById("cacheLabel").textContent = Math.round(state.cacheHitRate * 100) + "%";
  document.getElementById("baselineMonthly").textContent = money(baseMonth.monthlyCost);
  document.getElementById("baselineName").textContent = baseline.provider + " · " + baseline.name;
  document.getElementById("baselineAnnual").textContent = money(baseMonth.annualCost);
  document.getElementById("baselineSingle").textContent = money(baseSingle.monthlyCost);
  document.getElementById("lowestMonthly").textContent = money(lowest.month.monthlyCost);
  document.getElementById("lowestName").textContent = lowest.model.provider + " · " + lowest.model.name;
  document.getElementById("savingsMonthly").textContent = money(savings);
  document.getElementById("savingsAnnual").textContent = money(savings * 12) + " / year";
  document.getElementById("tokenTotals").textContent =
    "Monthly input tokens: " + Math.round(monthRequests * u.inputTokens).toLocaleString("en-US")
    + " · Monthly output tokens: " + Math.round(monthRequests * u.outputTokens).toLocaleString("en-US");

  const rows = ranked();
  const body = document.getElementById("rows");
  body.innerHTML = rows.map((row) => {
    const save = baseMonth.monthlyCost - row.month.monthlyCost;
    const batch = row.model.batchInput != null && row.model.batchOutput != null ? "Available" : "N/A";
    const baseClass = row.model.id === baseline.id ? " baseline" : "";
    return "<tr class='" + baseClass.trim() + "'>"
      + "<td><strong>" + escapeHtml(row.model.name) + "</strong><div class='fine'>" + escapeHtml(row.model.provider) + " · " + escapeHtml(row.model.tier) + "</div></td>"
      + "<td>" + money(row.single.monthlyCost) + "</td>"
      + "<td>" + money(row.month.monthlyCost) + "</td>"
      + "<td>" + money(row.month.annualCost) + "</td>"
      + "<td>" + money(save) + "</td>"
      + "<td>" + price(row.model.input) + "</td>"
      + "<td>" + price(row.model.output) + "</td>"
      + "<td>" + price(row.model.cached) + "</td>"
      + "<td>" + batch + "</td>"
      + "<td>" + contextLabel(row.model.contextWindow) + "</td>"
      + "<td><a href='" + escapeHtml(row.model.pricingUrl) + "' target='_blank' rel='noopener noreferrer'>Pricing</a><div class='fine'>Verified: Dec 2026</div></td>"
      + "</tr>";
  }).join("");

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.setAttribute("aria-pressed", btn.getAttribute("data-preset") === state.preset ? "true" : "false");
  });
  document.getElementById("batchToggle").setAttribute("aria-pressed", state.batch ? "true" : "false");
  document.getElementById("batchToggle").textContent = state.batch ? "Batch API on" : "Standard on-demand rates";
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function syncInputs() {
  document.getElementById("inputTokens").value = state.inputTokens;
  document.getElementById("outputTokens").value = state.outputTokens;
  document.getElementById("requestsPerDay").value = state.requestsPerDay;
  document.getElementById("cacheHit").value = Math.round(state.cacheHitRate * 100);
  document.getElementById("baseline").value = state.baselineId;
}

function comparisonText() {
  const u = usage();
  const monthRequests = 30 * u.requestsPerDay;
  const baseline = MODELS.find((m) => m.id === state.baselineId) || MODELS[0];
  const base = costFor(baseline, u, monthRequests);
  const lines = [
    "AI API Token & Cost Calculator — ShiweiTools",
    "https://shiweitools.github.io/token-cost/",
    "Input tokens/request: " + u.inputTokens,
    "Output tokens/request: " + u.outputTokens,
    "Requests/day: " + u.requestsPerDay + " (" + monthRequests + " / 30-day month)",
    "Prompt-caching hit rate: " + Math.round(u.cacheHitRate * 100) + "%",
    "Batch API: " + (u.batch ? "on" : "off"),
    "Baseline: " + baseline.provider + " " + baseline.name + " · monthly " + money(base.monthlyCost),
    "Pricing reference, verify on official provider page.",
    "",
    "Provider | Model | Single request | Monthly | Annual | vs baseline"
  ];
  ranked().forEach((row) => {
    const save = base.monthlyCost - row.month.monthlyCost;
    lines.push([
      row.model.provider,
      row.model.name,
      money(row.single.monthlyCost),
      money(row.month.monthlyCost),
      money(row.month.annualCost),
      money(save)
    ].join(" | "));
  });
  return lines.join("\n");
}

function estimateTokens(text) {
  const chars = text.length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const byChars = chars === 0 ? 0 : Math.ceil(chars / 4);
  return { chars, words, byChars };
}

function bind() {
  const baseline = document.getElementById("baseline");
  MODELS.forEach((m) => {
    const opt = document.createElement("option");
    opt.value = m.id;
    opt.textContent = m.provider + " · " + m.name;
    baseline.appendChild(opt);
  });
  baseline.value = state.baselineId;

  document.getElementById("presets").innerHTML = PRESETS.map((p) =>
    "<button type='button' class='ghost' data-preset='" + p.id + "'>" + p.label + "</button>"
  ).join("");

  document.getElementById("presets").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-preset]");
    if (!btn) return;
    const p = PRESETS.find((x) => x.id === btn.getAttribute("data-preset"));
    if (!p) return;
    state.preset = p.id;
    state.inputTokens = p.inputTokens;
    state.outputTokens = p.outputTokens;
    state.requestsPerDay = p.requestsPerDay;
    state.cacheHitRate = p.cacheHitRate;
    state.batch = p.batch;
    syncInputs();
    render();
  });

  ["inputTokens", "outputTokens", "requestsPerDay"].forEach((id) => {
    document.getElementById(id).addEventListener("input", (e) => {
      state[id] = Math.max(0, num(e.target.value, 0));
      state.preset = "";
      render();
    });
  });
  document.getElementById("cacheHit").addEventListener("input", (e) => {
    state.cacheHitRate = Math.min(0.9, Math.max(0, num(e.target.value, 0) / 100));
    state.preset = "";
    render();
  });
  baseline.addEventListener("change", (e) => { state.baselineId = e.target.value; render(); });
  document.getElementById("tier").addEventListener("change", (e) => { state.tier = e.target.value; render(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; render(); });
  document.getElementById("batchToggle").addEventListener("click", () => { state.batch = !state.batch; state.preset = ""; render(); });

  document.getElementById("copyBtn").addEventListener("click", async () => {
    const text = comparisonText();
    const status = document.getElementById("copyStatus");
    try {
      await navigator.clipboard.writeText(text);
      status.textContent = "Comparison copied.";
    } catch (err) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      status.textContent = "Comparison copied.";
    }
  });

  const sample = document.getElementById("sampleText");
  const updateEst = () => {
    const est = estimateTokens(sample.value);
    document.getElementById("estOut").textContent =
      est.chars.toLocaleString("en-US") + " characters · " + est.words.toLocaleString("en-US")
      + " words · about " + est.byChars.toLocaleString("en-US") + " tokens (characters ÷ 4, rough English estimate)";
  };
  sample.addEventListener("input", updateEst);
  document.getElementById("useEstInput").addEventListener("click", () => {
    state.inputTokens = estimateTokens(sample.value).byChars;
    state.preset = "";
    syncInputs();
    render();
  });
  document.getElementById("useEstOutput").addEventListener("click", () => {
    state.outputTokens = estimateTokens(sample.value).byChars;
    state.preset = "";
    syncInputs();
    render();
  });
  updateEst();
  render();
}

document.addEventListener("DOMContentLoaded", bind);
