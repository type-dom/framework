// Playground 入口：直接从源码（经 vite.config.ts 别名解析）导入库，
// 用于在浏览器中验证库运行情况与 Vite HMR 热更新。
// 修改下方文案后保存，浏览器应即时刷新，无需手动重启。
import { createApp, Div, P } from '@type-dom/framework';

const root = new Div();
root.addChild('@type-dom/framework');
root.addChild(new P());
root.addChild('由 Vite 驱动的开发 playground — 修改本文件即可触发热更新。');

createApp(root).mount(document.getElementById('app')!);
