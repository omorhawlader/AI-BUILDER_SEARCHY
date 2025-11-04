// import DeepSeekLogo from "@/assets/deepseek.svg";
// import QwenLogo from "@/assets/qwen.svg";
// import KimiLogo from "@/assets/kimi.svg";

export const PROVIDERS = {
  "fireworks-ai": {
    name: "Fireworks AI",
    id: "fireworks-ai",
  },
  nebius: {
    name: "Nebius AI Studio",
    id: "nebius",
  },
  sambanova: {
    name: "SambaNova",
    id: "sambanova",
  },
  novita: {
    name: "NovitaAI",
    id: "novita",
  },
  hyperbolic: {
    name: "Hyperbolic",
    id: "hyperbolic",
  },
  together: {
    name: "Together AI",
    id: "together",
  },
  groq: {
    name: "Groq",
    id: "groq",
  },
};

export const MODELS = [
  // // GPT-3.5
  // {
  //   value: "openai/gpt-3.5-turbo",
  //   label: "ChatGPT 3.5 Turbo",
  //   name: "gpt-3.5-turbo",
  //   contentLength: 4096,
  //   providers: ["openai", "fireworks-ai", "novita", "hyperbolic"],
  //   autoProvider: "openai",
  //   companyName: "OpenAI",
  // },

  // // GPT-4
  // {
  //   value: "openai/gpt-4",
  //   label: "ChatGPT 4",
  //   name: "gpt-4",
  //   contentLength: 8192,
  //   providers: ["openai", "fireworks-ai", "novita", "hyperbolic"],
  //   autoProvider: "openai",
  //   companyName: "OpenAI",
  // },

  // // GPT-4 Turbo
  // {
  //   value: "openai/gpt-4-turbo",
  //   label: "ChatGPT 4 Turbo",
  //   name: "gpt-4-turbo",
  //   contentLength: 128000,
  //   providers: ["openai", "fireworks-ai", "novita", "hyperbolic"],
  //   autoProvider: "openai",
  //   companyName: "OpenAI",
  // },

  // // GPT-4o (Omni)
  // {
  //   value: "openai/gpt-4o",
  //   label: "ChatGPT 4o (Omni)",
  //   name: "gpt-4o",
  //   contentLength: 128000,
  //   providers: ["openai", "fireworks-ai", "novita", "hyperbolic"],
  //   autoProvider: "openai",
  //   companyName: "OpenAI",
  // },

  // // GPT-4o mini
  // {
  //   value: "openai/gpt-4o-mini",
  //   label: "ChatGPT 4o Mini",
  //   name: "gpt-4o-mini",
  //   contentLength: 64000,
  //   providers: ["openai", "fireworks-ai", "novita", "hyperbolic"],
  //   autoProvider: "openai",
  //   companyName: "OpenAI",
  // },

  // GPT-4.1 (full)
  {
    value: "openai/gpt-4.1",
    label: "ChatGPT 4.1",
    name: "gpt-4.1",
    contentLength: 200000,
    providers: ["openai"],
    autoProvider: "openai",
    companyName: "OpenAI",
  },
  // GPT-4.1 Mini
  {
    value: "openai/gpt-4.1-mini",
    label: "ChatGPT 4.1 Mini",
    name: "gpt-4.1-mini",
    contentLength: 100000,
    providers: ["openai"],
    autoProvider: "openai",
    companyName: "OpenAI",
  },

  // GPT-4.1 Nano
  {
    value: "openai/gpt-4.1-nano",
    label: "ChatGPT 4.1 Nano",
    name: "gpt-4.1-nano",
    contentLength: 50000,
    providers: ["openai"],
    autoProvider: "openai",
    companyName: "OpenAI",
  },

  // GPT-5 (full)
  {
    value: "openai/gpt-5",
    label: "ChatGPT 5",
    name: "gpt-5",
    contentLength: 250000,
    providers: ["openai"],
    autoProvider: "openai",
    companyName: "OpenAI",
  },

  // GPT-5 Mini
  {
    value: "openai/gpt-5-mini",
    label: "ChatGPT 5 Mini",
    name: "gpt-5-mini",
    contentLength: 120000,
    providers: ["openai"],
    autoProvider: "openai",
    companyName: "OpenAI",
  },

  // GPT-5 Nano
  {
    value: "openai/gpt-5-nano",
    label: "ChatGPT 5 Nano",
    name: "gpt-5-nano",
    contentLength: 60000,
    providers: ["openai"],
    autoProvider: "openai",
    companyName: "OpenAI",
  },
  {
    value: "openai/gpt-4o-mini",
    label: "GPT-4o Mini",
    name: "gpt-4o-mini",
    vision: true,
    contentLength: 60000,
    providers: ["openai"],
    autoProvider: "openai",
    companyName: "OpenAI",
  },
  // {
  //   value: "deepseek-ai/DeepSeek-V3-0324",
  //   label: "DeepSeek V3 O324",
  //   providers: ["fireworks-ai", "nebius", "sambanova", "novita", "hyperbolic"],
  //   autoProvider: "novita",
  //   logo: DeepSeekLogo,
  //   companyName: "DeepSeek",
  // },
  // {
  //   value: "deepseek-ai/DeepSeek-V3.1",
  //   label: "DeepSeek V3.1",
  //   providers: ["fireworks-ai", "novita"],
  //   autoProvider: "fireworks-ai",
  //   logo: DeepSeekLogo,
  //   companyName: "DeepSeek",
  // },
  // {
  //   value: "deepseek-ai/DeepSeek-V3.1-Terminus",
  //   label: "DeepSeek V3.1 Terminus",
  //   providers: ["novita"],
  //   autoProvider: "novita",
  //   logo: DeepSeekLogo,
  //   companyName: "DeepSeek",
  // },
  // {
  //   value: "deepseek-ai/DeepSeek-V3.2-Exp",
  //   label: "DeepSeek V3.2 Exp",
  //   providers: ["novita"],
  //   autoProvider: "novita",
  //   logo: DeepSeekLogo,
  //   isNew: true,
  //   companyName: "DeepSeek",
  // },
  // {
  //   value: "Qwen/Qwen3-Coder-480B-A35B-Instruct",
  //   label: "Qwen3 Coder 480B A35B Instruct",
  //   providers: ["novita", "hyperbolic"],
  //   autoProvider: "novita",
  //   logo: QwenLogo,
  //   companyName: "Qwen",
  // },
  // {
  //   value: "moonshotai/Kimi-K2-Instruct",
  //   label: "Kimi K2 Instruct",
  //   providers: ["together", "novita", "groq"],
  //   autoProvider: "groq",
  //   logo: KimiLogo,
  //   companyName: "Kimi",
  // },
  // {
  //   value: "moonshotai/Kimi-K2-Instruct-0905",
  //   label: "Kimi K2 Instruct 0905",
  //   providers: ["together", "groq", "novita"],
  //   autoProvider: "groq",
  //   logo: KimiLogo,
  //   companyName: "Kimi",
  // },
];
