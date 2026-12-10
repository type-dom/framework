/// <reference types="vitest" />
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';

const root = import.meta.dirname;

// 需要外部化处理的依赖：不打包进产物，保持 peer/dependency 引用
const external = [
  '@type-dom/css-type',
  '@type-dom/signals',
  '@type-dom/utils',
  'dayjs',
  'jsdom',
  'lodash-es',
];

export default defineConfig({
  // 注意：构建（vite build）使用 lib 模式；开发服务器（vite playground）
  // 通过 CLI 位置参数指定 playground 目录为 root，避免与 lib 构建互相干扰。
  resolve: {
    alias: {
      '@type-dom/framework': resolve(root, 'src/index.ts'),
      // 兼容性修复：@type-dom/signals@0.8.1 发布包的 main/module 指向不存在的
      // dist/index.cjs.js、dist/index.es.js，实际产物在包根目录（index.esm.js）。
      // 开发/测试环境下走此别名解析；构建时该依赖在 external 中，仍保持外部引用。
      '@type-dom/signals': resolve(root, 'node_modules/@type-dom/signals/index.esm.js'),
    },
  },
  optimizeDeps: {
    // @type-dom/utils 与 @type-dom/css-type 的 dist/index.js 使用无扩展名的 ESM
    // 内部导入（如 './ratio'），原生 Node ESM 无法解析；交由 esbuild 预打包即可。
    include: ['@type-dom/utils', '@type-dom/css-type'],
  },
  plugins: [
    // 生成 .d.ts 类型声明文件，输出到 dist，镜像 src 结构
    dts({
      include: ['src'],
      exclude: [
        'tests',
        'playground',
        'node_modules',
        '**/*.spec.ts',
        '**/*.bench.ts',
      ],
      tsconfigPath: resolve(root, 'tsconfig.json'),
      entryRoot: 'src',
    }),
  ],
  build: {
    lib: {
      entry: resolve(root, 'src/index.ts'),
      name: 'TypeDomFramework',
      formats: ['es', 'cjs', 'umd'],
      fileName: (format) => {
        if (format === 'es') return 'index.mjs';
        if (format === 'cjs') return 'index.cjs';
        return 'index.umd.js';
      },
    },
    outDir: resolve(root, 'dist'),
    emptyOutDir: true,
    sourcemap: true,
    // 浏览器目标，参考 .browserslistrc（> 1%, last 2 versions）
    target: 'esnext',
    minify: 'esbuild',
    rollupOptions: {
      external,
      output: {
        // UMD 全局变量名
        globals: {
          '@type-dom/css-type': 'TypeDomCssType',
          '@type-dom/signals': 'TypeDomSignals',
          '@type-dom/utils': 'TypeDomUtils',
          dayjs: 'dayjs',
          'lodash-es': '_',
        },
        exports: 'named',
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    include: ['tests/**/*.{test-dts,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    exclude: ['node_modules', 'dist', 'playground'],
    server: {
      deps: {
        // @type-dom/utils、@type-dom/css-type 的 dist/index.js 含无扩展名 ESM 内部导入，
        // 原生 Node ESM 无法解析；inline 后由 Vite 解析器补全扩展名。
        inline: ['@type-dom/utils', '@type-dom/css-type', '@type-dom/signals'],
      },
    },
  },
});
