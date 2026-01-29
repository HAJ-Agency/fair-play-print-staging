import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {   
   const env = loadEnv(mode, process.cwd(), "");
   // const currentDir = dirname(fileURLToPath(import.meta.url));

   return {
      plugins: [react()],
      define: {
         "process.env.MY_ENV_VARIABLE": JSON.stringify(env.MY_ENV_VARIABLE),
      },
      base: "/",
      build: {
         outDir: "dist",
      },
      css: {
         preprocessorOptions: {
            scss: {
               api: "modern-compiler",
               // additionalData: `@use "${join(currentDir, "_variables")}" as *;`,               
            },
         },
      },
   };
});
