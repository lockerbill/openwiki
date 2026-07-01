export const OPEN_WIKI_DIR = "openwiki";
export const UPDATE_METADATA_PATH = `${OPEN_WIKI_DIR}/.last-update.json`;
export const BASETEN_API_KEY_ENV_KEY = "BASETEN_API_KEY";
export const FIREWORKS_API_KEY_ENV_KEY = "FIREWORKS_API_KEY";
export const OPENAI_API_KEY_ENV_KEY = "OPENAI_API_KEY";
export const ANTHROPIC_API_KEY_ENV_KEY = "ANTHROPIC_API_KEY";
export const OPENROUTER_API_KEY_ENV_KEY = "OPENROUTER_API_KEY";
export const LOCAL_API_KEY_ENV_KEY = "LOCAL_API_KEY";
export const OPENWIKI_PROVIDER_ENV_KEY = "OPENWIKI_PROVIDER";
export const OPENWIKI_MODEL_ID_ENV_KEY = "OPENWIKI_MODEL_ID";
export const OPENWIKI_BASE_URL_ENV_KEY = "OPENWIKI_BASE_URL";
export const DEFAULT_PROVIDER = "openrouter";
export const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
// Ollama exposes an OpenAI-compatible API at this address by default. Other
// local servers (LM Studio, llama.cpp, vLLM) use different ports, so this base
// URL is configurable via OPENWIKI_BASE_URL.
export const LOCAL_PROVIDER_DEFAULT_BASE_URL = "http://localhost:11434/v1";
// Local servers usually ignore the API key, so we send a harmless placeholder
// when the user has not provided LOCAL_API_KEY.
export const LOCAL_PROVIDER_PLACEHOLDER_API_KEY = "local";

export type OpenWikiProvider =
  | "anthropic"
  | "baseten"
  | "fireworks"
  | "local"
  | "openai"
  | "openrouter";

export type SelectableOpenWikiProvider = OpenWikiProvider;

export type ProviderModelOption = {
  id: string;
  label: string;
};

type ProviderConfig = {
  apiKeyEnvKey: string;
  apiKeyOptional?: boolean;
  baseURL?: string;
  baseUrlEnvKey?: string;
  defaultBaseURL?: string;
  label: string;
  modelOptions: ProviderModelOption[];
  supportsCustomBaseURL?: boolean;
};

export const SELECTABLE_OPENWIKI_PROVIDERS = [
  "openrouter",
  "baseten",
  "fireworks",
  "openai",
  "anthropic",
  "local",
] as const satisfies readonly SelectableOpenWikiProvider[];

export const PROVIDER_CONFIGS: Record<OpenWikiProvider, ProviderConfig> = {
  baseten: {
    apiKeyEnvKey: BASETEN_API_KEY_ENV_KEY,
    baseURL: "https://inference.baseten.co/v1",
    label: "Baseten",
    modelOptions: [
      { id: "zai-org/GLM-5.2", label: "GLM 5.2" },
      { id: "moonshotai/Kimi-K2.7-Code", label: "Kimi K2.7 Code" },
    ],
  },
  fireworks: {
    apiKeyEnvKey: FIREWORKS_API_KEY_ENV_KEY,
    baseURL: "https://api.fireworks.ai/inference/v1",
    label: "Fireworks",
    modelOptions: [
      { id: "accounts/fireworks/models/glm-5p2", label: "GLM 5.2" },
      {
        id: "accounts/fireworks/models/kimi-k2p7-code",
        label: "Kimi K2.7 Code",
      },
    ],
  },
  openai: {
    apiKeyEnvKey: OPENAI_API_KEY_ENV_KEY,
    label: "OpenAI",
    modelOptions: [
      { id: "gpt-5.4-mini", label: "5.4 mini" },
      { id: "gpt-5.5", label: "5.5" },
    ],
  },
  anthropic: {
    apiKeyEnvKey: ANTHROPIC_API_KEY_ENV_KEY,
    label: "Anthropic",
    modelOptions: [
      { id: "claude-haiku-4-5", label: "Haiku" },
      { id: "claude-sonnet-5", label: "Sonnet" },
      { id: "claude-opus-4.8", label: "Opus" },
    ],
  },
  openrouter: {
    apiKeyEnvKey: OPENROUTER_API_KEY_ENV_KEY,
    baseURL: OPENROUTER_BASE_URL,
    label: "OpenRouter",
    modelOptions: [
      { id: "z-ai/glm-5.2", label: "GLM 5.2" },
      { id: "openrouter/fusion", label: "OpenRouter Fusion" },
      { id: "moonshotai/kimi-k2.7-code", label: "Kimi K2.7 Code" },
      { id: "anthropic/claude-opus-4.8", label: "Claude Opus" },
      { id: "anthropic/claude-sonnet-5", label: "Claude Sonnet" },
      { id: "openai/gpt-5.4-mini", label: "GPT 5.4 mini" },
      { id: "openai/gpt-5.5", label: "GPT 5.5" },
    ],
  },
  local: {
    apiKeyEnvKey: LOCAL_API_KEY_ENV_KEY,
    apiKeyOptional: true,
    baseUrlEnvKey: OPENWIKI_BASE_URL_ENV_KEY,
    defaultBaseURL: LOCAL_PROVIDER_DEFAULT_BASE_URL,
    label: "Local (OpenAI-compatible)",
    modelOptions: [
      { id: "qwen2.5-coder", label: "Qwen2.5 Coder (Ollama)" },
      { id: "llama3.1", label: "Llama 3.1 (Ollama)" },
      { id: "gpt-oss", label: "gpt-oss (Ollama)" },
    ],
    supportsCustomBaseURL: true,
  },
};

export const DEFAULT_MODEL_ID =
  PROVIDER_CONFIGS[DEFAULT_PROVIDER].modelOptions[0]?.id ?? "zai-org/GLM-5.2";

export const OPENROUTER_FALLBACK_MODEL_IDS = [
  "openai/gpt-5.4-mini",
  "anthropic/claude-sonnet-5",
];

export const SUGGESTED_MODEL_IDS = PROVIDER_CONFIGS[
  DEFAULT_PROVIDER
].modelOptions.map((model) => model.id);

export function getProviderConfig(provider: OpenWikiProvider): ProviderConfig {
  return PROVIDER_CONFIGS[provider];
}

export function getProviderLabel(provider: OpenWikiProvider): string {
  return getProviderConfig(provider).label;
}

export function getProviderApiKeyEnvKey(provider: OpenWikiProvider): string {
  return getProviderConfig(provider).apiKeyEnvKey;
}

export function isProviderApiKeyOptional(provider: OpenWikiProvider): boolean {
  return getProviderConfig(provider).apiKeyOptional === true;
}

export function providerSupportsCustomBaseURL(
  provider: OpenWikiProvider,
): boolean {
  return getProviderConfig(provider).supportsCustomBaseURL === true;
}

export function getProviderBaseUrlEnvKey(
  provider: OpenWikiProvider,
): string | null {
  return getProviderConfig(provider).baseUrlEnvKey ?? null;
}

export function getProviderDefaultBaseURL(
  provider: OpenWikiProvider,
): string | undefined {
  const config = getProviderConfig(provider);

  return config.defaultBaseURL ?? config.baseURL;
}

export function resolveProviderBaseURL(
  provider: OpenWikiProvider,
  env: NodeJS.ProcessEnv = process.env,
): string | undefined {
  const config = getProviderConfig(provider);

  if (config.baseUrlEnvKey) {
    const configured = env[config.baseUrlEnvKey]?.trim();

    if (configured) {
      return configured;
    }
  }

  return config.defaultBaseURL ?? config.baseURL;
}

export function getProviderModelOptions(
  provider: OpenWikiProvider,
): ProviderModelOption[] {
  return getProviderConfig(provider).modelOptions;
}

export function getDefaultModelId(provider: OpenWikiProvider): string {
  return getProviderModelOptions(provider)[0]?.id ?? DEFAULT_MODEL_ID;
}

export function normalizeProvider(
  value: string | null | undefined,
): OpenWikiProvider | null {
  if (value === undefined || value === null) {
    return null;
  }

  const provider = value.trim().toLowerCase();

  return isValidProvider(provider) ? provider : null;
}

export function isValidProvider(value: string): value is OpenWikiProvider {
  return value in PROVIDER_CONFIGS;
}

export function resolveConfiguredProvider(
  env: NodeJS.ProcessEnv = process.env,
): OpenWikiProvider {
  return (
    normalizeProvider(env[OPENWIKI_PROVIDER_ENV_KEY]) ??
    (env[OPENROUTER_API_KEY_ENV_KEY] ? "openrouter" : DEFAULT_PROVIDER)
  );
}

export function normalizeModelId(value: string): string {
  return value.trim();
}

export function normalizeBaseUrl(value: string): string {
  return value.trim();
}

export function isValidBaseUrl(value: string): boolean {
  const baseUrl = normalizeBaseUrl(value);

  if (baseUrl.length === 0 || baseUrl.length > 200) {
    return false;
  }

  try {
    const url = new URL(baseUrl);

    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidModelId(value: string): boolean {
  const modelId = normalizeModelId(value);

  return (
    modelId.length > 0 &&
    modelId.length <= 120 &&
    /^[A-Za-z0-9][A-Za-z0-9._:/+-]*$/u.test(modelId) &&
    !modelId.includes("://")
  );
}

export const OPENWIKI_VERSION = "0.0.1";
