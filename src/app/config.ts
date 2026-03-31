export interface AppConfig {
  appName: string;
  appDescription: string;
  appVersion: string;
}

const DEFAULT_APP_NAME = "React Boilerplate APP";
const DEFAULT_APP_DESCRIPTION = "Frontend Boilerplate for React applications";
const DEFAULT_APP_VERSION = "1.0.0";

export const appConfig: AppConfig = {
  appName: import.meta.env.VITE_APP_NAME ?? DEFAULT_APP_NAME,
  appDescription: import.meta.env.VITE_APP_DESCRIPTION ?? DEFAULT_APP_DESCRIPTION,
  appVersion: import.meta.env.VITE_APP_VERSION ?? DEFAULT_APP_VERSION,
};

export const { appName, appDescription, appVersion } = appConfig;