import { resolve } from "path";
import { cpSync } from "node:fs";
import { defineConfig } from "vite";

export default defineConfig({
  base: "/wdd330-alcidio/",
  root: "src/",
  plugins: [
    {
      name: "copy-images-to-build",
      closeBundle() {
        cpSync(resolve(__dirname, "src/images"), resolve(__dirname, "dist/images"), {
          recursive: true,
        });
      },
    },
  ],

  build: {
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
productListing: resolve(__dirname, "src/product_listing/index.html"),
        datasets: resolve(__dirname, "src/datasets.html"),
        productDetail: resolve(__dirname, "src/product_pages/index.html"),
        cart: resolve(__dirname, "src/cart/index.html"),
        checkout: resolve(__dirname, "src/checkout/index.html"),
        checkoutSuccess: resolve(__dirname, "src/checkout/success.html"),
        product1: resolve(
          __dirname,
          "src/product_pages/cedar-ridge-rimrock-2.html",
        ),
        product2: resolve(__dirname, "src/product_pages/marmot-ajax-3.html"),
        product3: resolve(
          __dirname,
          "src/product_pages/northface-alpine-3.html",
        ),
        product4: resolve(
          __dirname,
          "src/product_pages/northface-talus-4.html",
        ),
      },
    },
  },
});
