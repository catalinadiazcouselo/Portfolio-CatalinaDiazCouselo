import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({base:'./',publicDir:false,build:{outDir:'dist',emptyOutDir:true,rollupOptions:{input:{home:resolve(import.meta.dirname,'index.html'),project:resolve(import.meta.dirname,'proyecto.html'),about:resolve(import.meta.dirname,'sobre-mi.html')}}}});
