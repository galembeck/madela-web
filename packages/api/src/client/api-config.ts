interface ApiConfig {
  baseUrl: string;
}

let currentConfig: ApiConfig | null = null;

export function configureApi(config: ApiConfig) {
  currentConfig = config;
}

export function getApiConfig(): ApiConfig {
  if (!currentConfig) {
    throw new Error("Call configureApi before using the API");
  }

  return currentConfig;
}
