// Application-level configuration, sourced from environment variables
// (see .env.example) where available, with safe fallbacks so the app
// runs identically whether or not a .env.local file exists.
//
// This is distinct from src/config/site.config.js, which holds fixed
// branding/copy — this file holds anything that could plausibly change
// per-environment (dev vs. staging vs. production) or per-deployment.

const env = import.meta.env;

export const appConfig = {
  name: env.VITE_APP_NAME || 'MuunganoAI',
  url: env.VITE_APP_URL || 'https://muunganoai.tz',

  // Future AI integration — see README "Future AI Integration". When
  // these are unset (the default), the app uses the offline
  // knowledge.json chatbot exclusively; nothing else needs to change to
  // enable a real API later beyond setting these two variables and
  // updating knowledgeEngine.js's answerQuery() to use them.
  ai: {
    apiKey: env.VITE_AI_API_KEY || '',
    apiBaseUrl: env.VITE_AI_API_BASE_URL || '',
    get isConfigured() {
      return Boolean(this.apiKey && this.apiBaseUrl);
    },
  },

  analyticsId: env.VITE_ANALYTICS_ID || '',
  apiBaseUrl: env.VITE_API_BASE_URL || '',

  // Feature flags — toggle experimental or environment-specific features
  // without scattering conditionals through component code.
  features: {
    aiAssistant: true,
    quizzes: true,
    certificates: true,
  },

  isDev: env.DEV,
  isProd: env.PROD,
};
