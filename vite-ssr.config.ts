import { defineConfig } from 'vite'
import { devModuleMap, fastGlob } from '@csedl/svelte-on-rails/ssr';
import { svelte } from '@sveltejs/vite-plugin-svelte'
import path from 'path'

// Always get fresh entries at config load (startup/dev server init)
function getSvelteEntries(): string[] {
    const patterns = [
        'app/javascript/**/*.svelte',
        //'app/views/**/*.svelte'
    ]
    const files = fastGlob.sync(patterns, { absolute: true })
    const entries = files.map(file => path.relative(process.cwd(), file))

    console.log(`[svelte-ssr] Found ${entries.length} Svelte components for server side compilation.`)
    return entries
}

const entries = getSvelteEntries()

export default defineConfig({
    plugins: [
        svelte({
            compilerOptions: {
                runes: true,
                css: 'injected'
            }
        }),
        devModuleMap(),
    ],

    build: {
        ssr: true,
        outDir: 'public/svelte-ssr',
        manifest: true,
        ssrManifest: true,
        rollupOptions: {
            input: entries,
            output: {
                format: 'es',
                entryFileNames: 'assets/[name]-[hash].js',
                chunkFileNames: 'assets/[name]-[hash].js',
                assetFileNames: 'assets/[name]-[hash][extname]',
            }
        }
    },

    resolve: {
        alias: {
            '@': path.resolve('app/javascript'),
            '@frontend': path.resolve('app/javascript'),
            '@views': path.resolve('app/views'),
        }
    }
})