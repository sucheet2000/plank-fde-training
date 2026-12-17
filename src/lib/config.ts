export type AppConfig = {
  env: string;
  commit: string;
};

export function getConfig(): AppConfig {
  return {
    env: process.env.VERCEL_ENV || "development",
    commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local",
  };
}

export const { env, commit } = getConfig();
