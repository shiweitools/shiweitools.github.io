const PROVIDERS = [
  {
    "id": "google-ai-studio",
    "name": "Google AI Studio / Gemini API",
    "category": "First-party API",
    "tags": [
      "Gemini",
      "free tier",
      "multimodal"
    ],
    "modelFamilies": [
      "Gemini",
      "Gemma"
    ],
    "freeKind": "ongoing",
    "freeTier": "Rate-limited free tier on select models, including Gemini 3.5 Flash-Lite and Gemini 3.8 Flash. Premium models such as Gemini Carbon and Neon are paid-only. Free-tier content may be used to improve Google products.",
    "pricing": "Paid Flash-Lite from $0.30 / $2.50 per 1M tokens. Gemini 3.8 Flash introductory paid rate $0.75 / $3.75 through 2026-12-31, then $1.50 / $7.50.",
    "startingInputUsd": 0.3,
    "openaiCompatible": true,
    "website": "https://aistudio.google.com/",
    "pricingUrl": "https://aistudio.google.com/docs/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "groq",
    "name": "Groq",
    "category": "Inference cloud",
    "tags": [
      "LPU",
      "free tier",
      "fast"
    ],
    "modelFamilies": [
      "GPT-OSS",
      "Qwen",
      "Whisper"
    ],
    "freeKind": "ongoing",
    "freeTier": "Free plan with no card required. From 2026-12-14, listed chat models are capped at 10 requests/minute and 100 requests/day, with token caps shown in the console. Llama chat models are enterprise-only.",
    "pricing": "Official model table lists GPT OSS 20B at $0.17 / $0.36 and GPT OSS 120B at $0.33 / $0.71 per 1M tokens on the developer plan.",
    "startingInputUsd": 0.17,
    "openaiCompatible": true,
    "website": "https://groq.com/",
    "pricingUrl": "https://console.groq.com/docs/models",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": false,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "cerebras",
    "name": "Cerebras Inference",
    "category": "Inference cloud",
    "tags": [
      "wafer-scale",
      "trial credits",
      "fast"
    ],
    "modelFamilies": [
      "GPT-OSS",
      "Qwen"
    ],
    "freeKind": "trial",
    "freeTier": "No permanent free tier. New accounts receive a one-time $5 promotional credit after adding a verified payment method. The credit expires 30 days after activation. No charge unless you buy more credits.",
    "pricing": "Pay-as-you-go after the trial. Public shared inference currently centers on GPT OSS 120B and Qwen 3.8 27B; confirm live rates on the pricing page.",
    "startingInputUsd": 0.35,
    "openaiCompatible": true,
    "website": "https://www.cerebras.ai/inference",
    "pricingUrl": "https://www.cerebras.ai/pricing",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "openrouter",
    "name": "OpenRouter",
    "category": "Model router",
    "tags": [
      "aggregator",
      "free models"
    ],
    "modelFamilies": [
      "Multi-provider",
      "Nemotron",
      "GLM",
      "Gemma"
    ],
    "freeKind": "ongoing",
    "freeTier": "25+ free models. Variants ending in :free are capped at 20 requests/minute and 50 requests/day, rising to 1,000 requests/day after at least $10 of credits. openrouter/free routes to an available free model.",
    "pricing": "Paid inference is passed through at provider list price. Standard credit purchases add a 5.5% fee. Free-model usage is $0 and rate-limited.",
    "startingInputUsd": 0,
    "openaiCompatible": true,
    "website": "https://openrouter.ai/",
    "pricingUrl": "https://openrouter.ai/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "deepseek",
    "name": "DeepSeek API",
    "category": "First-party API",
    "tags": [
      "low cost",
      "reasoning",
      "vision"
    ],
    "modelFamilies": [
      "DeepSeek"
    ],
    "freeKind": "none",
    "freeTier": "Pay-as-you-go from a topped-up or granted balance. No standing free API tier is listed on the current pricing page.",
    "pricing": "deepseek-flash off-peak cache-miss $0.15 input / $0.60 output per 1M tokens; peak rates are double. deepseek-v4-pro off-peak $0.66 / $1.98. Flash supports vision.",
    "startingInputUsd": 0.15,
    "openaiCompatible": true,
    "website": "https://platform.deepseek.com/",
    "pricingUrl": "https://api-docs.deepseek.com/quick_start/pricing/",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "together",
    "name": "Together AI",
    "category": "Inference cloud",
    "tags": [
      "open models",
      "prepaid"
    ],
    "modelFamilies": [
      "DeepSeek",
      "GLM",
      "Qwen",
      "Llama",
      "Nemotron"
    ],
    "freeKind": "none",
    "freeTier": "Together states it does not currently offer free trials. Access requires a prepaid credit purchase. One listed serverless model, Ternary Bonsai 27B, is priced Free / Free, but a funded account is still required.",
    "pricing": "Serverless examples on the pricing page include GLM-5.3-Flash and MiniMax M3.1 Flash at $0.15 input per 1M tokens, and Qwen3.5 9B at $0.17 / $0.25.",
    "startingInputUsd": 0.15,
    "openaiCompatible": true,
    "website": "https://www.together.ai/",
    "pricingUrl": "https://www.together.ai/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "fireworks",
    "name": "Fireworks AI",
    "category": "Inference cloud",
    "tags": [
      "trial credit",
      "serverless"
    ],
    "modelFamilies": [
      "GLM",
      "Kimi",
      "Qwen",
      "DeepSeek"
    ],
    "freeKind": "trial",
    "freeTier": "New accounts receive a one-time $1 starter credit. Official billing docs say the account is suspended after that credit if no payment method is added. This is a trial credit, not a renewing free tier.",
    "pricing": "Serverless pay-per-token from $0.05 / 1M input tokens. Highlighted Standard rates include GLM 5.3 at $1.40 / $4.40 and Kimi K3 at $3.00 / $15.00.",
    "startingInputUsd": 0.05,
    "openaiCompatible": true,
    "website": "https://fireworks.ai/",
    "pricingUrl": "https://fireworks.ai/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "cloudflare-workers-ai",
    "name": "Cloudflare Workers AI",
    "category": "Edge inference",
    "tags": [
      "free allocation",
      "edge"
    ],
    "modelFamilies": [
      "Llama",
      "Gemma",
      "Nemotron",
      "GLM",
      "DeepSeek"
    ],
    "freeKind": "ongoing",
    "freeTier": "10,000 Neurons per day at no charge on Free and Paid Workers plans, resetting at 00:00 UTC. Some larger models require Workers Paid or prepaid AI Gateway credits.",
    "pricing": "Usage above the free allocation is $0.011 per 1,000 Neurons on Workers Paid. Published token equivalents include Llama 3.2 1B Instruct at $0.027 / $0.201 per 1M tokens.",
    "startingInputUsd": 0.027,
    "openaiCompatible": true,
    "website": "https://developers.cloudflare.com/workers-ai/",
    "pricingUrl": "https://developers.cloudflare.com/workers-ai/platform/pricing/",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "huggingface",
    "name": "Hugging Face Inference Providers",
    "category": "Model router",
    "tags": [
      "router",
      "pay-as-you-go"
    ],
    "modelFamilies": [
      "Multi-provider",
      "open weights"
    ],
    "freeKind": "none",
    "freeTier": "Free accounts no longer receive monthly Inference Providers credits. Free users can buy credits or upgrade to PRO. PRO includes $2.00 of monthly compute credits.",
    "pricing": "Pay-as-you-go at the underlying provider rate, with no Hugging Face markup. hf-inference focuses mainly on CPU tasks and smaller historical models.",
    "startingInputUsd": null,
    "openaiCompatible": true,
    "website": "https://huggingface.co/docs/inference-providers",
    "pricingUrl": "https://huggingface.co/docs/inference-providers/pricing",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "mistral",
    "name": "Mistral Studio",
    "category": "First-party API",
    "tags": [
      "Mistral",
      "pay-as-you-go"
    ],
    "modelFamilies": [
      "Mistral",
      "Ministral",
      "Magistral"
    ],
    "freeKind": "none",
    "freeTier": "Free mode includes Vibe and Studio access, but Mistral docs say Free mode has no API usage. Model requests fail with HTTP 402 until prepaid pay-as-you-go or a plan that includes API usage is enabled.",
    "pricing": "Published API rates include Ministral 3 3B at $0.10 / $0.10, Mistral Small 4 at $0.15 / $0.60, and Mistral 5 Nano at $0.105 / $0.30 per 1M tokens.",
    "startingInputUsd": 0.1,
    "openaiCompatible": true,
    "website": "https://console.mistral.ai/",
    "pricingUrl": "https://docs.mistral.ai/inference/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "cohere",
    "name": "Cohere",
    "category": "First-party API",
    "tags": [
      "trial key",
      "Command"
    ],
    "modelFamilies": [
      "Command",
      "Aya",
      "Embed",
      "Rerank"
    ],
    "freeKind": "trial",
    "freeTier": "A Trial API key is created automatically. Trial calls are free, rate-limited, and not permitted for production or commercial use. Chat trial limits are 20 requests/minute; newer chat variants are also capped at 1,000 calls/month.",
    "pricing": "Production keys are pay-as-you-go. Confirm current Command and Aya rates on the official pricing page before budgeting.",
    "startingInputUsd": null,
    "openaiCompatible": true,
    "website": "https://cohere.com/",
    "pricingUrl": "https://cohere.com/pricing",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "nvidia-nim",
    "name": "NVIDIA NIM",
    "category": "Hosted inference",
    "tags": [
      "free endpoints",
      "prototyping"
    ],
    "modelFamilies": [
      "Nemotron",
      "Llama",
      "DeepSeek",
      "NIM catalog"
    ],
    "freeKind": "ongoing",
    "freeTier": "NVIDIA Developer Program members get free hosted NIM endpoints for prototyping, research, development, and testing. Access is rate-limited; NVIDIA no longer uses the old credit system. Production use requires an NVIDIA AI Enterprise license.",
    "pricing": "Hosted free endpoints are not billed per token. Production and self-hosted NIM are licensed separately. Confirm current catalog limits in the build.nvidia.com account menu.",
    "startingInputUsd": 0,
    "openaiCompatible": true,
    "website": "https://build.nvidia.com/",
    "pricingUrl": "https://build.nvidia.com/models",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "sambanova",
    "name": "SambaNova Cloud",
    "category": "Inference cloud",
    "tags": [
      "free tier",
      "fast"
    ],
    "modelFamilies": [
      "GPT-OSS",
      "Gemma",
      "GLM",
      "MiniMax"
    ],
    "freeKind": "ongoing",
    "freeTier": "Rate-limit docs describe a Free Tier when no payment method is linked: 20 requests/minute, 20 requests/day, and 200,000 tokens/day on listed free models. The plans page also says to add a payment method and buy credits before first requests, so confirm the live signup flow.",
    "pricing": "Developer pay-as-you-go. Public price snapshots list GPT OSS 120B around $0.22 / $0.59 per 1M tokens. SambaCloud models are documented as preview / evaluation models.",
    "startingInputUsd": 0.22,
    "openaiCompatible": true,
    "website": "https://cloud.sambanova.ai/",
    "pricingUrl": "https://cloud.sambanova.ai/plans",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": false,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "xai",
    "name": "xAI Grok API",
    "category": "First-party API",
    "tags": [
      "Grok",
      "prepaid"
    ],
    "modelFamilies": [
      "Grok"
    ],
    "freeKind": "none",
    "freeTier": "No free API tier or standing signup credit is listed in current docs. The console Playground can be used to test models; API calls require prepaid credits.",
    "pricing": "Prompts under 200K tokens: grok-4.3 and grok-4.20 at $1.25 / $2.50; grok-4.7 at $2.00 / $6.00 per 1M tokens. Long prompts are billed at higher rates.",
    "startingInputUsd": 1.25,
    "openaiCompatible": true,
    "website": "https://x.ai/api",
    "pricingUrl": "https://docs.x.ai/",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "openai",
    "name": "OpenAI API",
    "category": "First-party API",
    "tags": [
      "mini",
      "nano",
      "prepaid"
    ],
    "modelFamilies": [
      "GPT",
      "o-series"
    ],
    "freeKind": "none",
    "freeTier": "New API accounts use prepaid billing. Official help docs set a $5 minimum credit purchase. A usage tier named Free is a geography-gated monthly usage cap, not a published signup credit.",
    "pricing": "Budget models on the official pricing page include gpt-4o-mini at $0.15 / $0.60, gpt-5.4-nano at $0.20 / $1.25, and gpt-5.4-mini at $0.75 / $4.50 per 1M tokens.",
    "startingInputUsd": 0.15,
    "openaiCompatible": true,
    "website": "https://platform.openai.com/",
    "pricingUrl": "https://developers.openai.com/api/docs/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "anthropic",
    "name": "Anthropic Claude API",
    "category": "First-party API",
    "tags": [
      "Haiku",
      "prepaid"
    ],
    "modelFamilies": [
      "Claude",
      "Haiku"
    ],
    "freeKind": "none",
    "freeTier": "Claude API pricing docs state there is no free tier or self-serve trial, and new accounts do not include free credits. Minimum credit purchase is $5. Max, Ultra, and Team plans can include monthly API credits.",
    "pricing": "Claude Haiku 5.5: $0.10 / $0.50 per 1M tokens for prompts up to 100K tokens; $0.50 / $2.50 above that. Batch is 50% off.",
    "startingInputUsd": 0.1,
    "openaiCompatible": true,
    "website": "https://platform.claude.com/",
    "pricingUrl": "https://platform.claude.com/docs/en/about-claude/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "deepinfra",
    "name": "DeepInfra",
    "category": "Inference cloud",
    "tags": [
      "low cost",
      "open models"
    ],
    "modelFamilies": [
      "DeepSeek",
      "Llama",
      "Qwen",
      "GLM",
      "Kimi"
    ],
    "freeKind": "none",
    "freeTier": "Pricing page says you must add a card or pre-pay before using the service. No standing free tier is listed. DeepStart startup tokens are application-only.",
    "pricing": "Published examples include DeepSeek-V4-Flash-0731 at $0.06 / $0.18 and DeepSeek-V4.1-Flash at promotional or list rates shown on the pricing page. Flex tier is 0.8x; Priority is 1.5x.",
    "startingInputUsd": 0.06,
    "openaiCompatible": true,
    "website": "https://deepinfra.com/",
    "pricingUrl": "https://deepinfra.com/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "siliconflow",
    "name": "SiliconFlow",
    "category": "Inference cloud",
    "tags": [
      "trial credit",
      "low cost"
    ],
    "modelFamilies": [
      "DeepSeek",
      "Qwen",
      "GLM",
      "Kimi"
    ],
    "freeKind": "trial",
    "freeTier": "International pricing FAQ: no minimum commitment, and new accounts can start with $1 in free credits. The China site is a separate product with its own free-model roster and verification rules.",
    "pricing": "International pay-as-you-go. Published examples include Qwen3.5-9B at $0.10 / $0.15 and GLM-5.3-Flash at $0.15 / $0.50 per 1M tokens.",
    "startingInputUsd": 0.1,
    "openaiCompatible": true,
    "website": "https://www.siliconflow.com/",
    "pricingUrl": "https://www.siliconflow.com/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "novita",
    "name": "Novita AI",
    "category": "Inference cloud",
    "tags": [
      "usage-based",
      "sandbox"
    ],
    "modelFamilies": [
      "DeepSeek",
      "Qwen",
      "Llama",
      "GLM"
    ],
    "freeKind": "trial",
    "freeTier": "LLM APIs are usage-based. New accounts can receive Sandbox credits for CPU/RAM sandbox use; model calls are billed separately. Pricing FAQ says trial credits can cover eligible usage when present. Confirm the voucher in the console.",
    "pricing": "Per-model token pricing on the official pricing page. Batch inference has been offered at a discount on supported models. Check the live model table before relying on a rate.",
    "startingInputUsd": null,
    "openaiCompatible": true,
    "website": "https://novita.ai/",
    "pricingUrl": "https://novita.ai/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "hyperbolic",
    "name": "Hyperbolic",
    "category": "Inference cloud",
    "tags": [
      "prepaid",
      "low cost"
    ],
    "modelFamilies": [
      "DeepSeek",
      "GLM",
      "Qwen",
      "MiniMax",
      "Kimi"
    ],
    "freeKind": "trial",
    "freeTier": "Account docs: phone verification adds $1 credit, and a personal account needs at least a $5 balance to use Inference. The $1 credit can be spent only after that minimum balance is met.",
    "pricing": "Published inference rates include DeepSeek V4 Flash 0731 at $0.06 / $0.18, DeepSeek V4.1 Flash at $0.07 / $0.28, and GLM 5.3 Flash at $0.12 / $0.40 per 1M tokens.",
    "startingInputUsd": 0.06,
    "openaiCompatible": true,
    "website": "https://www.hyperbolic.ai/",
    "pricingUrl": "https://www.hyperbolic.ai/inference",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": false,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "perplexity",
    "name": "Perplexity API",
    "category": "Search + models",
    "tags": [
      "Sonar",
      "search"
    ],
    "modelFamilies": [
      "Sonar",
      "Hydra"
    ],
    "freeKind": "none",
    "freeTier": "Pay-as-you-go. Sonar Chat Completions support ended on 2026-09-27; current Sonar access is through the Agent API. No standing free API tier is listed on the pricing docs.",
    "pricing": "Agent API lists perplexity/sonar at $0.25 / $2.50 and perplexity/hydra-1-flash at $0.15 / $0.50 per 1M tokens. web_search is billed separately, from $0.001 to $0.0025 per invocation.",
    "startingInputUsd": 0.15,
    "openaiCompatible": false,
    "website": "https://www.perplexity.ai/",
    "pricingUrl": "https://docs.perplexity.ai/docs/getting-started/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": false,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "replicate",
    "name": "Replicate",
    "category": "Model hosting",
    "tags": [
      "pay-as-you-go",
      "open models"
    ],
    "modelFamilies": [
      "Llama",
      "DeepSeek",
      "Granite",
      "many community models"
    ],
    "freeKind": "none",
    "freeTier": "Pay-as-you-go. Public models bill only while active. No standing free LLM tier is listed on the pricing or billing docs.",
    "pricing": "Some language models bill per token; many others bill by hardware time. Hardware examples: Nvidia T4 $0.000225/sec, A100 80GB $0.001400/sec, H100 $0.001525/sec.",
    "startingInputUsd": null,
    "openaiCompatible": false,
    "website": "https://replicate.com/",
    "pricingUrl": "https://replicate.com/pricing",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "modal",
    "name": "Modal",
    "category": "Serverless compute",
    "tags": [
      "monthly credits",
      "GPUs"
    ],
    "modelFamilies": [
      "Self-hosted open models",
      "custom inference"
    ],
    "freeKind": "trial",
    "freeTier": "Starter plan is $0 plus $30/month of compute credits for Functions and related compute. A payment method is required. Model API token usage is billed from the first request and does not draw on the $30 compute credit.",
    "pricing": "GPU examples: T4 $0.000150/sec, L4 $0.000206/sec, A100 80GB $0.000747/sec, H100 SXM5 $0.001192/sec. CPU and memory are billed separately.",
    "startingInputUsd": null,
    "openaiCompatible": false,
    "website": "https://modal.com/",
    "pricingUrl": "https://modal.com/pricing",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "baseten",
    "name": "Baseten",
    "category": "Inference cloud",
    "tags": [
      "trial credits",
      "Model APIs"
    ],
    "modelFamilies": [
      "DeepSeek",
      "GLM",
      "Kimi",
      "custom deployments"
    ],
    "freeKind": "trial",
    "freeTier": "Billing docs say new workspaces receive credits for testing and deployment, applied automatically. The credit amount is not published. There is no perpetual free tier; models deactivate when credits run out without a payment method.",
    "pricing": "Model APIs are usage-based per token; dedicated GPUs are billed per minute. Confirm live Model API rates in the Baseten pricing docs.",
    "startingInputUsd": null,
    "openaiCompatible": true,
    "website": "https://www.baseten.co/",
    "pricingUrl": "https://www.baseten.co/pricing/",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "aws-bedrock",
    "name": "Amazon Bedrock",
    "category": "Cloud model platform",
    "tags": [
      "Nova",
      "Claude",
      "cloud credits"
    ],
    "modelFamilies": [
      "Amazon Nova",
      "Claude",
      "Llama",
      "Mistral",
      "OpenAI"
    ],
    "freeKind": "trial",
    "freeTier": "Bedrock itself has no free token allowance. New AWS Free Tier accounts can receive up to $200 in credits over 6 months, including a $20 activity credit for using a foundation model in the Bedrock playground.",
    "pricing": "On-demand examples from AWS price listings: Amazon Nova Micro $0.035 / $0.14 and Claude Haiku 5.5 global $0.10 / $0.50 per 1M tokens. Region and inference profile change the rate.",
    "startingInputUsd": 0.035,
    "openaiCompatible": false,
    "website": "https://aws.amazon.com/bedrock/",
    "pricingUrl": "https://aws.amazon.com/bedrock/pricing/",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "azure-foundry",
    "name": "Azure AI Foundry",
    "category": "Cloud model platform",
    "tags": [
      "Azure",
      "trial credit"
    ],
    "modelFamilies": [
      "OpenAI",
      "Claude",
      "Mistral",
      "Llama",
      "Foundry catalog"
    ],
    "freeKind": "trial",
    "freeTier": "New Azure customers can get a $200 credit usable within 30 days, plus limited free monthly amounts of some services. Foundry platform exploration is free; model consumption is billed. Free-trial subscriptions may have limited model quota until pay-as-you-go is enabled.",
    "pricing": "Azure OpenAI / Foundry model prices are token-based and vary by deployment type. Global Standard rates for many OpenAI models match OpenAI list prices; confirm the live Azure price sheet.",
    "startingInputUsd": null,
    "openaiCompatible": true,
    "website": "https://ai.azure.com/",
    "pricingUrl": "https://azure.microsoft.com/pricing/details/microsoft-foundry/",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "vertex-ai",
    "name": "Google Vertex AI / Gemini platform",
    "category": "Cloud model platform",
    "tags": [
      "Gemini",
      "enterprise"
    ],
    "modelFamilies": [
      "Gemini",
      "Model Garden"
    ],
    "freeKind": "none",
    "freeTier": "No standing free generative inference tier. Google Cloud docs say the $300 Free Trial credit cannot pay for Gemini platform services if the trial or paid upgrade starts on or after 2026-11-16. Use the Gemini Developer API free tier for no-cost Gemini API access.",
    "pricing": "Gemini 3.8 Flash introductory global rate $0.75 / $3.75 per 1M tokens through 2026-12-31, then $1.50 / $7.50. Non-global endpoints can cost more.",
    "startingInputUsd": 0.75,
    "openaiCompatible": true,
    "website": "https://cloud.google.com/vertex-ai",
    "pricingUrl": "https://cloud.google.com/model-garden/pricing",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "alibaba-model-studio",
    "name": "Alibaba Cloud Model Studio",
    "category": "First-party API",
    "tags": [
      "Qwen",
      "free quota"
    ],
    "modelFamilies": [
      "Qwen"
    ],
    "freeKind": "trial",
    "freeTier": "New users activating Model Studio in the Singapore region receive a free quota, typically 1 million tokens per eligible model, valid 90 days. Other regions have no free quota. After the quota, billing switches to pay-as-you-go unless Free Quota Only is enabled.",
    "pricing": "International examples: qwen3.5-flash about $0.10 / $0.40 and qwen3.8-flash about $0.15 / $0.47 per 1M tokens where listed. Confirm the live Singapore price table.",
    "startingInputUsd": 0.1,
    "openaiCompatible": true,
    "website": "https://www.alibabacloud.com/product/model-studio",
    "pricingUrl": "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "kimi",
    "name": "Moonshot Kimi API",
    "category": "First-party API",
    "tags": [
      "Kimi",
      "prepaid"
    ],
    "modelFamilies": [
      "Kimi"
    ],
    "freeKind": "none",
    "freeTier": "International platform requires a minimum $1 top-up before API use. Docs state a $5 voucher when cumulative recharge reaches $5. China-platform vouchers are a separate offer.",
    "pricing": "International examples: kimi-k3.1-pro $2.00 / $10.00 and kimi-k3 $3.00 / $15.00 per 1M tokens. Cached input is lower. Confirm current rates on platform.kimi.ai.",
    "startingInputUsd": 2,
    "openaiCompatible": true,
    "website": "https://platform.kimi.ai/",
    "pricingUrl": "https://platform.kimi.ai/docs/pricing/chat",
    "features": {
      "ultraLowCost": false,
      "reasoning": true,
      "vision": true,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "z-ai",
    "name": "Z.ai",
    "category": "First-party API",
    "tags": [
      "GLM",
      "free models"
    ],
    "modelFamilies": [
      "GLM"
    ],
    "freeKind": "ongoing",
    "freeTier": "Official pricing lists GLM-4.7-Flash, GLM-4.5-Flash, and GLM-4.6V-Flash as Free for input and output. Paid GLM-5 models are separate. Free-model rate limits are shown in the console.",
    "pricing": "Paid examples: GLM-4-32B $0.10 / $0.10, GLM-4.7-FlashX $0.07 / $0.40, GLM-5.3-Flash $0.15 / $0.50, GLM-5.4 $1.40 / $4.40 per 1M tokens.",
    "startingInputUsd": 0,
    "openaiCompatible": true,
    "website": "https://z.ai/",
    "pricingUrl": "https://docs.z.ai/guides/overview/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "featherless",
    "name": "Featherless AI",
    "category": "Inference cloud",
    "tags": [
      "open models",
      "prepaid"
    ],
    "modelFamilies": [
      "GLM",
      "DeepSeek",
      "Qwen",
      "Gemma",
      "Kimi"
    ],
    "freeKind": "none",
    "freeTier": "Pay-as-you-go with prepaid credits from $5. No standing free tier is listed. Unused credits do not expire. A separate $25/month Chat plan is for interactive personal use, not API traffic.",
    "pricing": "Published examples include Gemma 4 31B at $0.12 / $0.36, GLM-5.3-Flash at $0.15 / $0.50, and DeepSeek V4.1 Flash at $0.30 / $1.20 per 1M tokens.",
    "startingInputUsd": 0.12,
    "openaiCompatible": true,
    "website": "https://featherless.ai/",
    "pricingUrl": "https://featherless.ai/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "ovhcloud",
    "name": "OVHcloud AI Endpoints",
    "category": "Inference cloud",
    "tags": [
      "EU hosting",
      "free models"
    ],
    "modelFamilies": [
      "Olala",
      "Qwen",
      "GPT-OSS",
      "Llama",
      "Mistral"
    ],
    "freeKind": "ongoing",
    "freeTier": "Catalog lists some models as Free, including Olala text models. Playground use is free. Anonymous calls without a key are documented by third parties at a low per-IP rate; production Base API use needs a Public Cloud project.",
    "pricing": "Paid examples on the catalog include gpt-oss-20b from about $0.05 / $0.18 and nemotron3-nano-30b at $0.06 / $0.23 per 1M tokens. Confirm EUR/USD on the live catalog.",
    "startingInputUsd": 0,
    "openaiCompatible": true,
    "website": "https://www.ovhcloud.com/en/public-cloud/ai-endpoints/",
    "pricingUrl": "https://www.ovhcloud.com/en/public-cloud/ai-endpoints/catalog/",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "minimax",
    "name": "MiniMax API",
    "category": "First-party API",
    "tags": [
      "MiniMax",
      "pay-as-you-go"
    ],
    "modelFamilies": [
      "MiniMax",
      "DeepSeek"
    ],
    "freeKind": "none",
    "freeTier": "Pay-as-you-go from account balance. No standing free LLM tier is listed on the official pricing overview.",
    "pricing": "Official LLM rates: MiniMax-M3.1-Flash $0.15 / $0.60, MiniMax-M4 $0.80 / $3.10 per 1M tokens. Cached reads are lower.",
    "startingInputUsd": 0.15,
    "openaiCompatible": true,
    "website": "https://platform.minimax.io/",
    "pricingUrl": "https://platform.minimax.io/docs/pricing/overview",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "nebius",
    "name": "Nebius Token Factory",
    "category": "Inference cloud",
    "tags": [
      "open models",
      "builder credits"
    ],
    "modelFamilies": [
      "Nemotron",
      "GLM",
      "DeepSeek",
      "Qwen",
      "Kimi"
    ],
    "freeKind": "trial",
    "freeTier": "Public Token Factory billing does not list a standing free tier. The free Nebius Builder Program includes $25 of Token Factory credit after email verification; those credits expire 90 days after issue and are not for production workloads.",
    "pricing": "Public endpoint examples include Nemotron-3.5-Lightning at $0.06 / $0.24 and GLM-5.3-Flash at $0.15 / $0.50 per 1M tokens. Nebius notes public endpoints are suitable for testing, not production.",
    "startingInputUsd": 0.06,
    "openaiCompatible": true,
    "website": "https://tokenfactory.nebius.com/",
    "pricingUrl": "https://nebius.com/prices",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  },
  {
    "id": "friendli",
    "name": "FriendliAI",
    "category": "Inference cloud",
    "tags": [
      "prepaid",
      "Model APIs"
    ],
    "modelFamilies": [
      "GLM",
      "Gemma",
      "open weights"
    ],
    "freeKind": "none",
    "freeTier": "No standing free tier. Prepaid credits start at a $10 minimum. Promotional credits require a promo code. Requests stop when the balance reaches $0.",
    "pricing": "Model API examples include gemma-4-31B-it at $0.14 / $0.40 and GLM-5.3-Flash at $0.15 / $0.50 per 1M tokens. Dedicated GPUs start at $4.00/hour for A100 80GB.",
    "startingInputUsd": 0.14,
    "openaiCompatible": true,
    "website": "https://friendli.ai/",
    "pricingUrl": "https://friendli.ai/pricing",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": true
    },
    "verified": "2026-12-27"
  },
  {
    "id": "scaleway",
    "name": "Scaleway Generative APIs",
    "category": "Inference cloud",
    "tags": [
      "EU hosting",
      "free tokens"
    ],
    "modelFamilies": [
      "Mistral",
      "Gemma",
      "Qwen",
      "GPT-OSS",
      "DeepSeek",
      "GLM"
    ],
    "freeKind": "trial",
    "freeTier": "Serverless Free Tier: 1,000,000 tokens and 60 minutes of audio transcription for new customers, applied to the most expensive tokens first. Billing starts at token 1,000,001. A payment method is required for official rate limits.",
    "pricing": "Published serverless examples: mistral-small-3.2-24b €0.15 / €0.35, gpt-oss-120b €0.15 / €0.60, gemma-4-26b-a4b-it €0.25 / €0.50 per 1M tokens. Batches API is 50% off.",
    "startingInputUsd": 0.15,
    "openaiCompatible": true,
    "website": "https://www.scaleway.com/en/generative-apis/",
    "pricingUrl": "https://www.scaleway.com/en/pricing/model-as-a-service/",
    "features": {
      "ultraLowCost": true,
      "reasoning": true,
      "vision": true,
      "highSpeed": false
    },
    "verified": "2026-12-27"
  }
];

const CONTEXT = {
  "google-ai-studio": { tokens: 1000000, label: "1M", note: "Gemini 3.8 Flash, Gemini 4 Carbon, Gemini 4 Neon, and Gemini Helium are listed at 1M in the Dec 2026 calculator snapshot." },
  "groq": { tokens: 131072, label: "131k", note: "GPT OSS 20B and GPT OSS 120B are listed at 131k in the Dec 2026 calculator snapshot." },
  "openrouter": { tokens: 1050000, label: "up to 1.05M", note: "Largest listed context among OpenRouter rows in the Dec 2026 calculator snapshot is 1.05M. Other catalog models differ." },
  "deepseek": { tokens: 1000000, label: "1M", note: "DeepSeek V4.1 Flash and DeepSeek V4 Pro are listed at 1M in the Dec 2026 calculator snapshot." },
  "together": { tokens: 1048576, label: "up to 1.05M", note: "Together rows in the Dec 2026 calculator snapshot list 1M to 1.05M depending on model." },
  "fireworks": { tokens: 1048576, label: "1.05M", note: "Fireworks DeepSeek V4.1 Flash 1214 and GLM 5.3 Flash are listed at 1.05M in the Dec 2026 calculator snapshot." },
  "mistral": { tokens: 1000000, label: "1M", note: "Mistral Large 4, Mistral 5 Flash, and Mistral 5 Nano are listed at 1M in the Dec 2026 calculator snapshot." },
  "xai": { tokens: 1000000, label: "500k–1M", note: "Grok 4.7 is listed at 500k and Grok 4.3 at 1M in the Dec 2026 calculator snapshot." },
  "openai": { tokens: 1050000, label: "1.05M", note: "GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra, and GPT-6 Luna are listed at 1.05M in the Dec 2026 calculator snapshot." },
  "anthropic": { tokens: 1000000, label: "1M", note: "Claude Fable 5.2, Opus 5.6, Sonnet 5.6, and Haiku 5.5 are listed at 1M in the Dec 2026 calculator snapshot." },
  "minimax": { tokens: 1048576, label: "1.05M", note: "MiniMax M3.1 Flash on Together AI is listed at 1.05M in the Dec 2026 calculator snapshot. This is a hosted listing, not a MiniMax first-party context guarantee." }
};

const COMMERCIAL = {
  "cohere": { key: "restricted", label: "Trial not for commercial use", detail: "The directory snapshot says trial calls are not permitted for production or commercial use." },
  "nvidia-nim": { key: "restricted", label: "Free endpoints not for production", detail: "Free hosted NIM endpoints are for prototyping, research, development, and testing. Production use requires an NVIDIA AI Enterprise license." },
  "nebius": { key: "restricted", label: "Builder credits not for production", detail: "The $25 Builder Program credit is described as not for production workloads." },
  "sambanova": { key: "restricted", label: "Preview / evaluation models", detail: "SambaCloud models are documented as preview / evaluation models. Confirm commercial terms on the official page." }
};

function commercialOf(p) {
  return COMMERCIAL[p.id] || { key: "unstated", label: "Not stated in snapshot", detail: "This snapshot does not state a commercial-use license. Check the official terms before commercial use." };
}
function contextOf(p) {
  return CONTEXT[p.id] || { tokens: null, label: "Not listed", note: "No context window was recorded for this provider in the Dec 2026 calculator snapshot." };
}
function freeLabel(kind) {
  if (kind === "ongoing") return "Free tier";
  if (kind === "trial") return "Trial / credits";
  return "Paid only";
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function priceLabel(v) {
  if (v == null || v === "") return "Not listed";
  if (Number(v) === 0) return "$0 listed start";
  return "$" + Number(v).toLocaleString("en-US", { maximumFractionDigits: 4 }) + " / 1M input";
}

const state = { q: "", free: "all", openai: false, ultra: false, reasoning: false, vision: false, speed: false, commercial: "all", context: "all", sort: "free" };

function matches(p) {
  const q = state.q.trim().toLowerCase();
  if (q) {
    const hay = [p.name, p.category, p.freeTier, p.pricing, (p.tags || []).join(" "), (p.modelFamilies || []).join(" ")].join(" ").toLowerCase();
    if (!hay.includes(q)) return false;
  }
  if (state.free === "ongoing" && p.freeKind !== "ongoing") return false;
  if (state.free === "trial" && p.freeKind !== "trial") return false;
  if (state.free === "none" && p.freeKind !== "none") return false;
  if (state.free === "anyfree" && p.freeKind === "none") return false;
  if (state.openai && !p.openaiCompatible) return false;
  if (state.ultra && !(p.features && p.features.ultraLowCost)) return false;
  if (state.reasoning && !(p.features && p.features.reasoning)) return false;
  if (state.vision && !(p.features && p.features.vision)) return false;
  if (state.speed && !(p.features && p.features.highSpeed)) return false;
  const c = commercialOf(p);
  if (state.commercial === "restricted" && c.key !== "restricted") return false;
  if (state.commercial === "unstated" && c.key !== "unstated") return false;
  const ctx = contextOf(p);
  if (state.context === "listed" && ctx.tokens == null) return false;
  if (state.context === "million" && !(ctx.tokens != null && ctx.tokens >= 1000000)) return false;
  return true;
}

function sorted(list) {
  const rank = { ongoing: 0, trial: 1, none: 2 };
  return list.slice().sort((a, b) => {
    if (state.sort === "az") return a.name.localeCompare(b.name);
    if (state.sort === "price") {
      const ap = a.startingInputUsd == null ? Infinity : Number(a.startingInputUsd);
      const bp = b.startingInputUsd == null ? Infinity : Number(b.startingInputUsd);
      return ap - bp || a.name.localeCompare(b.name);
    }
    if (state.sort === "context") {
      const ac = contextOf(a).tokens;
      const bc = contextOf(b).tokens;
      if (ac == null && bc == null) return a.name.localeCompare(b.name);
      if (ac == null) return 1;
      if (bc == null) return -1;
      return bc - ac || a.name.localeCompare(b.name);
    }
    if (state.sort === "commercial") {
      const ac = commercialOf(a).key === "restricted" ? 1 : 0;
      const bc = commercialOf(b).key === "restricted" ? 1 : 0;
      return ac - bc || a.name.localeCompare(b.name);
    }
    return (rank[a.freeKind] ?? 9) - (rank[b.freeKind] ?? 9) || a.name.localeCompare(b.name);
  });
}

function card(p) {
  const c = commercialOf(p);
  const ctx = contextOf(p);
  const badge = p.freeKind === "ongoing" ? "free" : (p.freeKind === "trial" ? "trial" : "");
  const feats = [];
  if (p.features && p.features.ultraLowCost) feats.push("Ultra-low cost");
  if (p.features && p.features.reasoning) feats.push("Reasoning");
  if (p.features && p.features.vision) feats.push("Vision / multimodal");
  if (p.features && p.features.highSpeed) feats.push("High-speed");
  if (p.openaiCompatible) feats.push("OpenAI-SDK compatible");
  return "<article class='card dir-card'>"
    + "<div style='display:flex;justify-content:space-between;gap:8px;align-items:start'>"
    + "<div><h3>" + esc(p.name) + "</h3><div class='fine'>" + esc(p.category) + "</div></div>"
    + "<span class='badge " + badge + "'>" + esc(freeLabel(p.freeKind)) + "</span></div>"
    + "<p>" + esc(p.freeTier) + "</p>"
    + "<p class='note'>" + esc(p.pricing) + "</p>"
    + "<div class='price-row'>"
    + "<div>Starting input<br><strong>" + esc(priceLabel(p.startingInputUsd)) + "</strong></div>"
    + "<div>Context<br><strong>" + esc(ctx.label) + "</strong></div>"
    + "<div>Commercial use<br><strong>" + esc(c.label) + "</strong></div>"
    + "<div>Verified<br><strong>" + esc(p.verified) + "</strong></div>"
    + "</div>"
    + "<p class='fine'>" + esc(ctx.note) + " " + esc(c.detail) + "</p>"
    + "<div class='pill-list'>" + (p.modelFamilies || []).concat(feats).map((t) => "<span>" + esc(t) + "</span>").join("") + "</div>"
    + "<div class='row-actions'>"
    + "<a class='btn' href='" + esc(p.website) + "' target='_blank' rel='noopener noreferrer'>Official site</a>"
    + "<a class='btn secondary' href='" + esc(p.pricingUrl) + "' target='_blank' rel='noopener noreferrer'>Pricing</a>"
    + "</div></article>";
}

function render() {
  const list = sorted(PROVIDERS.filter(matches));
  document.getElementById("count").textContent = String(list.length);
  document.getElementById("total").textContent = String(PROVIDERS.length);
  document.getElementById("list").innerHTML = list.map(card).join("") || "<p class='note'>No providers match these filters.</p>";
}

function bind() {
  const map = {
    q: "q", free: "free", commercial: "commercial", context: "context", sort: "sort"
  };
  document.getElementById("q").addEventListener("input", (e) => { state.q = e.target.value; render(); });
  ["free", "commercial", "context", "sort"].forEach((id) => {
    document.getElementById(id).addEventListener("change", (e) => { state[map[id]] = e.target.value; render(); });
  });
  [["openai", "openai"], ["ultra", "ultra"], ["reasoning", "reasoning"], ["vision", "vision"], ["speed", "speed"]].forEach(([id, key]) => {
    document.getElementById(id).addEventListener("change", (e) => { state[key] = e.target.checked; render(); });
  });
  render();
}
document.addEventListener("DOMContentLoaded", bind);
