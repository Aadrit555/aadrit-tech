import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "165f04e72c8f1453e1d80fb995181dc2",
  worker: defineWorker({
    name: "aadrit-tech",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-01",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      traces: { enabled: true },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    domains: ["aadrit.space", "www.aadrit.space"],
    env: {
      ASSETS: bindings.assets(),
      ALLOWED_ORIGIN: bindings.text("https://aadrit.space"),
      SESSION_SECRET: bindings.secret(),
      ADMIN_PASSWORD_HASH: bindings.secret(),
    },
  }),
});
