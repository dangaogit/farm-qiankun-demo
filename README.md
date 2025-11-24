# Qiankun Farm Demo 复现仓库

本仓库用于复现一个 `qiankun` 主应用（`@demo/mf-root`）加载 `Farm` 构建的 Vue 3 子应用（`@demo/example-vue3`）时出现的问题，方便在 issue 中提供最小可运行示例。

## 准备工作
- Node.js ≥ 18（建议与本地 issue 环境保持一致）
- [pnpm](https://pnpm.io/) ≥ 9（根目录开启了 `only-allow pnpm` 钩子）

## 安装依赖
```bash
pnpm install
```

## 启动步骤
1. **启动子应用 `vue3`（端口 9000）**
   ```bash
   pnpm --filter @demo/example-vue3 dev
   ```
   - Farm dev server 会监听 `http://localhost:9000/`，并暴露给主应用使用。

2. **启动主应用 `mf-root`（端口 8000）**
   ```bash
   pnpm --filter @demo/mf-root dev
   ```
   - 主应用会通过 qiankun 注册 `demo` 子应用，入口指向 `//localhost:9000`。

3. **访问复现页面**
   - 浏览器打开 `http://localhost:8000/demo`
