// vite.config.js
import autoprefixer from "file:///C:/Users/Piper/Downloads/Robotics/scouting%20app/scouting-test/node_modules/autoprefixer/lib/autoprefixer.js";
import { defineConfig } from "file:///C:/Users/Piper/Downloads/Robotics/scouting%20app/scouting-test/node_modules/vite/dist/node/index.js";
import { fileURLToPath, URL } from "url";
import { liveReload } from "file:///C:/Users/Piper/Downloads/Robotics/scouting%20app/scouting-test/node_modules/vite-plugin-live-reload/dist/index.js";
import postcssPresetEnv from "file:///C:/Users/Piper/Downloads/Robotics/scouting%20app/scouting-test/node_modules/postcss-preset-env/dist/index.mjs";
import ReactivityTransform from "file:///C:/Users/Piper/Downloads/Robotics/scouting%20app/scouting-test/node_modules/@vue-macros/reactivity-transform/dist/vite.mjs";
import { VitePWA } from "file:///C:/Users/Piper/Downloads/Robotics/scouting%20app/scouting-test/node_modules/vite-plugin-pwa/dist/index.js";
import vue from "file:///C:/Users/Piper/Downloads/Robotics/scouting%20app/scouting-test/node_modules/@vitejs/plugin-vue/dist/index.mjs";
var __vite_injected_original_import_meta_url = "file:///C:/Users/Piper/Downloads/Robotics/scouting%20app/scouting-test/vite.config.js";
var vite_config_default = defineConfig({
  css: {
    postcss: {
      plugins: [autoprefixer, postcssPresetEnv({ stage: 1 })]
    }
  },
  define: {
    APP_VERSION: JSON.stringify(process.env.npm_package_version)
  },
  plugins: [
    ReactivityTransform(),
    vue(),
    VitePWA({
      includeAssets: ["assets/*", "icons/*"],
      manifest: {
        name: "Black Hawks Scouting",
        short_name: "Scouting",
        description: "A scouting app by FRC Team 2834",
        theme_color: "#292929",
        background_color: "#292929",
        icons: [
          {
            src: "icons/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png"
          },
          {
            src: "icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png"
          }
        ]
      }
    }),
    liveReload([
      "public/"
    ])
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", __vite_injected_original_import_meta_url))
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcuanMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJDOlxcXFxVc2Vyc1xcXFxQaXBlclxcXFxEb3dubG9hZHNcXFxcUm9ib3RpY3NcXFxcc2NvdXRpbmcgYXBwXFxcXHNjb3V0aW5nLXRlc3RcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIkM6XFxcXFVzZXJzXFxcXFBpcGVyXFxcXERvd25sb2Fkc1xcXFxSb2JvdGljc1xcXFxzY291dGluZyBhcHBcXFxcc2NvdXRpbmctdGVzdFxcXFx2aXRlLmNvbmZpZy5qc1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vQzovVXNlcnMvUGlwZXIvRG93bmxvYWRzL1JvYm90aWNzL3Njb3V0aW5nJTIwYXBwL3Njb3V0aW5nLXRlc3Qvdml0ZS5jb25maWcuanNcIjsvKiBlc2xpbnQtZW52IG5vZGUgKi9cclxuXHJcbmltcG9ydCBhdXRvcHJlZml4ZXIgZnJvbSBcImF1dG9wcmVmaXhlclwiO1xyXG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tIFwidml0ZVwiO1xyXG5pbXBvcnQgeyBmaWxlVVJMVG9QYXRoLCBVUkwgfSBmcm9tIFwidXJsXCI7XHJcbmltcG9ydCB7IGxpdmVSZWxvYWQgfSBmcm9tIFwidml0ZS1wbHVnaW4tbGl2ZS1yZWxvYWRcIjtcclxuaW1wb3J0IHBvc3Rjc3NQcmVzZXRFbnYgZnJvbSBcInBvc3Rjc3MtcHJlc2V0LWVudlwiO1xyXG5pbXBvcnQgUmVhY3Rpdml0eVRyYW5zZm9ybSBmcm9tIFwiQHZ1ZS1tYWNyb3MvcmVhY3Rpdml0eS10cmFuc2Zvcm0vdml0ZVwiO1xyXG5pbXBvcnQgeyBWaXRlUFdBIH0gZnJvbSBcInZpdGUtcGx1Z2luLXB3YVwiO1xyXG5pbXBvcnQgdnVlIGZyb20gXCJAdml0ZWpzL3BsdWdpbi12dWVcIjtcclxuXHJcbi8vIGh0dHBzOi8vdml0ZWpzLmRldi9jb25maWcvXHJcbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XHJcbiAgY3NzOiB7XHJcbiAgICBwb3N0Y3NzOiB7XHJcbiAgICAgIHBsdWdpbnM6IFthdXRvcHJlZml4ZXIsIHBvc3Rjc3NQcmVzZXRFbnYoeyBzdGFnZTogMSB9KV1cclxuICAgIH1cclxuICB9LFxyXG4gIGRlZmluZToge1xyXG4gICAgQVBQX1ZFUlNJT046IEpTT04uc3RyaW5naWZ5KHByb2Nlc3MuZW52Lm5wbV9wYWNrYWdlX3ZlcnNpb24pXHJcbiAgfSxcclxuICBwbHVnaW5zOiBbXHJcbiAgICBSZWFjdGl2aXR5VHJhbnNmb3JtKCksXHJcbiAgICB2dWUoKSxcclxuICAgIFZpdGVQV0Eoe1xyXG4gICAgICBpbmNsdWRlQXNzZXRzOiBbXCJhc3NldHMvKlwiLCBcImljb25zLypcIl0sXHJcbiAgICAgIG1hbmlmZXN0OiB7XHJcbiAgICAgICAgbmFtZTogXCJCbGFjayBIYXdrcyBTY291dGluZ1wiLFxyXG4gICAgICAgIHNob3J0X25hbWU6IFwiU2NvdXRpbmdcIixcclxuICAgICAgICBkZXNjcmlwdGlvbjogXCJBIHNjb3V0aW5nIGFwcCBieSBGUkMgVGVhbSAyODM0XCIsXHJcbiAgICAgICAgdGhlbWVfY29sb3I6IFwiIzI5MjkyOVwiLFxyXG4gICAgICAgIGJhY2tncm91bmRfY29sb3I6IFwiIzI5MjkyOVwiLFxyXG4gICAgICAgIGljb25zOiBbXHJcbiAgICAgICAgICB7XHJcbiAgICAgICAgICAgIHNyYzogXCJpY29ucy9wd2EtMTkyeDE5Mi5wbmdcIixcclxuICAgICAgICAgICAgc2l6ZXM6IFwiMTkyeDE5MlwiLFxyXG4gICAgICAgICAgICB0eXBlOiBcImltYWdlL3BuZ1wiXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgICAge1xyXG4gICAgICAgICAgICBzcmM6IFwiaWNvbnMvcHdhLTUxMng1MTIucG5nXCIsXHJcbiAgICAgICAgICAgIHNpemVzOiBcIjUxMng1MTJcIixcclxuICAgICAgICAgICAgdHlwZTogXCJpbWFnZS9wbmdcIlxyXG4gICAgICAgICAgfVxyXG4gICAgICAgIF1cclxuICAgICAgfVxyXG4gICAgfSksXHJcbiAgICBsaXZlUmVsb2FkKFtcclxuICAgICAgXCJwdWJsaWMvXCJcclxuICAgIF0pXHJcbiAgXSxcclxuICByZXNvbHZlOiB7XHJcbiAgICBhbGlhczoge1xyXG4gICAgICBcIkBcIjogZmlsZVVSTFRvUGF0aChuZXcgVVJMKFwiLi9zcmNcIiwgaW1wb3J0Lm1ldGEudXJsKSksXHJcbiAgICB9LFxyXG4gIH1cclxufSk7XHJcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFFQSxPQUFPLGtCQUFrQjtBQUN6QixTQUFTLG9CQUFvQjtBQUM3QixTQUFTLGVBQWUsV0FBVztBQUNuQyxTQUFTLGtCQUFrQjtBQUMzQixPQUFPLHNCQUFzQjtBQUM3QixPQUFPLHlCQUF5QjtBQUNoQyxTQUFTLGVBQWU7QUFDeEIsT0FBTyxTQUFTO0FBVDZOLElBQU0sMkNBQTJDO0FBWTlSLElBQU8sc0JBQVEsYUFBYTtBQUFBLEVBQzFCLEtBQUs7QUFBQSxJQUNILFNBQVM7QUFBQSxNQUNQLFNBQVMsQ0FBQyxjQUFjLGlCQUFpQixFQUFFLE9BQU8sRUFBRSxDQUFDLENBQUM7QUFBQSxJQUN4RDtBQUFBLEVBQ0Y7QUFBQSxFQUNBLFFBQVE7QUFBQSxJQUNOLGFBQWEsS0FBSyxVQUFVLFFBQVEsSUFBSSxtQkFBbUI7QUFBQSxFQUM3RDtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ1Asb0JBQW9CO0FBQUEsSUFDcEIsSUFBSTtBQUFBLElBQ0osUUFBUTtBQUFBLE1BQ04sZUFBZSxDQUFDLFlBQVksU0FBUztBQUFBLE1BQ3JDLFVBQVU7QUFBQSxRQUNSLE1BQU07QUFBQSxRQUNOLFlBQVk7QUFBQSxRQUNaLGFBQWE7QUFBQSxRQUNiLGFBQWE7QUFBQSxRQUNiLGtCQUFrQjtBQUFBLFFBQ2xCLE9BQU87QUFBQSxVQUNMO0FBQUEsWUFDRSxLQUFLO0FBQUEsWUFDTCxPQUFPO0FBQUEsWUFDUCxNQUFNO0FBQUEsVUFDUjtBQUFBLFVBQ0E7QUFBQSxZQUNFLEtBQUs7QUFBQSxZQUNMLE9BQU87QUFBQSxZQUNQLE1BQU07QUFBQSxVQUNSO0FBQUEsUUFDRjtBQUFBLE1BQ0Y7QUFBQSxJQUNGLENBQUM7QUFBQSxJQUNELFdBQVc7QUFBQSxNQUNUO0FBQUEsSUFDRixDQUFDO0FBQUEsRUFDSDtBQUFBLEVBQ0EsU0FBUztBQUFBLElBQ1AsT0FBTztBQUFBLE1BQ0wsS0FBSyxjQUFjLElBQUksSUFBSSxTQUFTLHdDQUFlLENBQUM7QUFBQSxJQUN0RDtBQUFBLEVBQ0Y7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
