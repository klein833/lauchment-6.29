# LaunchMate Vibecoding

LaunchMate 是一个面向活动运营场景的作品集网页原型，使用 React + Vite + Tailwind CSS 实现。

当前项目包含：

- 首页 AI 创作封面
- 热门运营模板瀑布流
- 主视觉与文案生成工作台
- 热点雷达页面
- 数据复盘页面
- 右下角 IP 营销助手

## 本地运行

安装依赖：

```bash
pnpm install
```

启动开发预览：

```bash
pnpm run dev
```

默认本地地址：

```text
http://127.0.0.1:5174/
```

构建检查：

```bash
pnpm run build
```

## 5174 端口修复流程

如果页面空白、打不开，或怀疑 `5174` 被旧服务占用，可以直接把下面这段话发给 Codex：

```text
请按 5174 修复流程打开项目：检查 5174 是否被旧服务占用，停止旧服务，在当前项目目录重新启动 Vite，然后确认 /、/src/main.tsx、/src/LaunchMateVibecoding.tsx 都返回 200，最后打开 http://127.0.0.1:5174/
```

## 主要目录

```text
src/
  LaunchMateVibecoding.tsx
  main.tsx
  styles.css

public/
  figma-assets/

docs/
  项目说明、调研计划和后续素材清单
```

## 上传 GitHub 时保留

建议上传这些文件和目录：

```text
src/
public/
docs/
index.html
package.json
pnpm-lock.yaml
postcss.config.js
tailwind.config.js
tsconfig.json
.gitignore
README.md
```

## 不要上传

这些是本地依赖、构建产物或临时交接文件，不需要上传：

```text
node_modules/
.pnpm-store/
dist/
.codex/
.agents/
review-screenshots/
launchmate-github-ready/
launchmate-vibecoding-github-ready/
*.zip
*.log
```

## 给下一台电脑的 Codex

如果换电脑继续制作，可以先让 Codex 读这些文件：

```text
README.md
src/LaunchMateVibecoding.tsx
src/styles.css
public/figma-assets/
docs/
```

然后让它先运行：

```bash
pnpm install
pnpm run dev
```

当前阶段是静态高保真网页原型，暂未接真实接口。图片和图标素材集中在 `public/figma-assets`。
