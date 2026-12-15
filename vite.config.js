import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        privacy: resolve(__dirname, "privacy.html"),
        terms: resolve(__dirname, "terms.html"),
        refund: resolve(__dirname, "refund.html"),
        shipping: resolve(__dirname, "shipping.html"),
        contact: resolve(__dirname, "contact.html"),
        paytest: resolve(__dirname, "pay-test.html")
      }
    }
  }
});
