# LaunchMate 接续说明

这份文件给下一台电脑上的 Codex 使用，用来快速理解当前项目状态。

## 当前状态

项目是 React + Vite + Tailwind CSS 的单页作品集原型，入口在：

```text
src/LaunchMateVibecoding.tsx
src/styles.css
```

目前已经完成的主要页面：

- 首页：LaunchMate AI 活动搭建封面，含动态输入框、浅紫弥散背景、IP 助手
- 热门运营模板：内容平台式瀑布流模板区域
- 工作台：主视觉与文案生成页面，三栏布局
- 热点雷达：热点内容发现页面
- 数据复盘：内容运营复盘页面

## 最近修改

- 修复了顶部导航进入“数据复盘”的点击逻辑
- 优化了数据复盘页的 4 个细节：
  - “近30天”筛选回到平台筛选同一行右侧
  - “内容拆解”海报上增加 01—04 标记
  - “账号规律”卡片降低彩色背景饱和度
  - 数据复盘页右下角 IP 只保留角色，避免气泡遮挡内容
- `pnpm run dev` 已固定到 `http://127.0.0.1:5174/`

## 启动方式

```bash
pnpm install
pnpm run dev
```

如果 5174 打不开，使用这个修复口令：

```text
请按 5174 修复流程打开项目：检查 5174 是否被旧服务占用，停止旧服务，在当前项目目录重新启动 Vite，然后确认 /、/src/main.tsx、/src/LaunchMateVibecoding.tsx 都返回 200，最后打开 http://127.0.0.1:5174/
```

## 素材位置

全部页面图片、Logo、IP 形象和工作台图标都在：

```text
public/figma-assets/
```

不要把素材路径改成绝对路径，继续使用 `/figma-assets/...`。

## 开发边界

- 不要重构成多路由项目，当前是单页状态切换
- 不要删除已有页面，用户会继续逐页打磨
- 不要随意替换主视觉图片和 IP 图片
- 视觉风格保持：浅紫、白色、干净、内容平台感，不要做成厚重后台
- 优先小范围修改 `src/LaunchMateVibecoding.tsx` 和 `src/styles.css`

## GitHub 上传建议

保留：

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
CONTINUE_WITH_CODEX.md
```

不要上传：

```text
node_modules/
.pnpm-store/
dist/
.codex/
.agents/
review-screenshots/
*.zip
*.log
```

