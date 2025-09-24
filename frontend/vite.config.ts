import {defineConfig} from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
    server: {
        host: "0.0.0.0",
        port: 8080,
        // open: '/login'
    },
    plugins: [vue()],
    // 配置路径别名，供 Vite 解析（与 tsconfig 的 paths 对齐）
    resolve: {
        alias: {
            '@': '/src',
            '@views': '/src/views'
        }
    }
})
