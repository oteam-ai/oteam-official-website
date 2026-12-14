# oteam 官网

oteam 官方产品站（中英文单页），用于介绍多智能体 AI 工作台。首屏与部署区突出快捷安装（`npx -y @oteam-ai/oteam`），从源码构建作为次级入口。纯静态实现，无构建步骤、无运行时依赖。右上角语言开关可即时切换中英文，产品界面示意中的文字也会一起切换。

## 本地预览

任选一种静态服务器（不要直接用 `file://` 打开，字体与剪贴板 API 需要 HTTP 环境）：

```bash
# Python
python -m http.server 8123

# 或 Node
npx serve .
```

打开 <http://localhost:8123>。

## 目录结构

```
.
├─ index.html                 # 单页站点（语义化 HTML + JSON-LD）
├─ assets/
│  ├─ css/styles.css          # 设计系统、组件、响应式、中英文排版
│  ├─ js/i18n.js              # 英文文案字典（text / aria / meta / ui）
│  ├─ js/main.js              # 语言切换、导航、能力切换、滚动显现、复制命令
│  ├─ brand/                  # 品牌标识（来自 oteam 仓库 brand/）
│  ├─ fonts/                  # 自托管字体子集 + OFL 许可
│  ├─ img/                    # OG 图（中/英）、favicon、Apple Touch Icon
│  └─ providers/              # 模型供应商标识
├─ favicon.ico
├─ robots.txt
├─ sitemap.xml
└─ LICENSE
```

## 部署

直接部署本目录即可（GitHub Pages、Cloudflare Pages、Vercel、对象存储、Nginx 等均可），无需构建。

若部署域名不是 `https://oteam.ai/`，请同步修改：

- `index.html` 中的 canonical、hreflang、`og:url`、`og:image`、`twitter:image`
- `assets/js/i18n.js` 中 `meta` 的英文 canonical / OG 地址
- `robots.txt` 的 Sitemap 地址
- `sitemap.xml` 的 `<loc>` 与 hreflang 地址

## 中英文切换

- 入口：导航栏的 `中 / EN` 开关；移动端为节省空间，≤385px 时隐藏导航栏 CTA，保留语言开关与菜单。
- 语言状态：URL 参数优先（`?lang=en` 或 `?lang=zh`），其次 `localStorage.oteam_lang`，默认中文。切换后会同步更新地址栏，可分享/刷新保持语言。
- 文案覆盖：正文、按钮、Tab、能力示意面板、产品工作台示意、终端注释、页脚、`aria-label`、`<title>`、description、OG / Twitter、JSON-LD 全部切换。
- 产品界面示意为 HTML/CSS 绘制（不是图片），因此切换语言时界面内所有标签、消息、状态一起切换；中英文各有一张 1200×630 社交分享图（`assets/img/og.png` / `og-en.png`）。
- SEO：`<html lang>`、canonical、`og:locale`、hreflang、sitemap 均随语言更新；中文为默认页面，英文为 `?lang=en`。
- 首次以英文进入时先用 `html.i18n-loading` 隐藏页面，语言应用后立即显示，避免中文闪屏；无 JS 时 2.5s 后回退显示中文。

英文文案集中在 `assets/js/i18n.js`：`text` 以中文文本节点为键（空白已归一化），`aria` 对应 `aria-label`，`meta` 对应 head，`ui` 对应复制、暂停、菜单等运行时标签。新增中文文案后，需要同步补充英文键；可用无头浏览器切到英文后扫描残留中文来检查覆盖率。

> 说明：本站为纯静态客户端切换。`?lang=en` 的 HTML 初始 head 仍为中文，浏览器执行 JS 后会替换为英文 meta / OG。若需要社交平台或搜索引擎对英文链接直接返回英文卡片，可在托管层按 `lang` 参数做边缘改写，或预渲染 `/en/` 静态页；`hreflang` 与 sitemap 已预留。

## 设计说明

- **品牌**：沿用 oteam 品牌板 —— 米色纸感底色、近黑标题、四色环形标识（珊瑚红 `#FF5A5F`、阳光黄 `#FFB020`、薄荷绿 `#12CE86`、电光蓝 `#2E7DFF`）。四色只用于点缀与状态，不铺大面积色块。
- **科技感**：极细网格、产品界面示意、等宽标签、等宽终端、深色沙箱结构图；动效克制（滚动显现、环形轨道、跑马灯、Tab 高度过渡）。
- **简洁**：单页 8 个区块；标题层级清楚，正文保持在 15–17px，最大内容宽度 1240px。首屏与部署区各有一条可一键复制的快捷安装命令。
- **中英文**：英文标题使用更紧凑的字号与行高，避免直译后换行失控；中英文共用同一套布局与品牌语言。
- **产品界面**：Hero 下方的深色窗口、能力区四个 Tab 面板均为 **HTML/CSS 绘制的界面示意**，不是真实截图；页面上已标注「界面示意 / 功能示意」，切换语言时界面内文字同步切换。

字体：Space Grotesk（标题拉丁）、Inter（正文拉丁）、JetBrains Mono（标签与代码）、Noto Sans SC（中文，按页面字符集裁剪为约 174KB 子集）。全部自托管，不依赖 Google Fonts。

## 内容依据

产品能力与安全策略来自 oteam 源码仓库（<https://github.com/oteam-ai/oteam>）及其 README、`apps/web/src/i18n/messages.ts`、`apps/api/src`：

- 快捷安装：Node.js 20+，`npx -y @oteam-ai/oteam`；首次运行自动安装依赖、生成 Prisma 客户端并初始化数据库，然后打开 `http://localhost:5080`（默认 web :5080、api :5081），同时在 `~/.oteam/bin` 创建 `oteam` 命令；数据保存在 `~/.oteam`。
- CLI：`oteam start` / `daemon` / `stop` / `status` / `update` / `doctor`；`--port`、`--no-open`、`--lang` 等参数，页面终端示意只展示常用的 `daemon` / `status` / `update`。
- 从源码构建：Node.js 20+（推荐 22+）、pnpm 9+，`pnpm install` → `pnpm db:push` → `pnpm dev`。
- 多 agent（pi / codex / opencode）、技能市场/团队/我的、知识库（PageIndex 层级索引与页码证据）、MCP 市场/团队/我的、Token 用量与月度额度、权限模式与工具审批。
- 沙箱：Linux 默认 bwrap，可选 Docker；`OTEAM_SANDBOX=required` 下 fail closed；环境白名单、每用户挂载、realpath 校验、数据目录 0700 / 数据库 0600。
- macOS / Windows 默认 Host 后端，仅适合单用户本地使用；页面安全区脚注已明确说明。

如产品能力变化，请同步更新文案与示意界面；如安装方式或 CLI 变化，请同步更新首屏命令条、部署区步骤、终端示意与中英文 meta。

## 可访问性与验证

- 语义化结构、单一 `h1`、跳转链接、键盘可操作的 Tab（方向键 / Home / End）、移动端菜单 `aria-expanded` 与遮罩。
- 语言开关为原生按钮组，带 `aria-pressed`；切换时同步 `<html lang>`、标题、meta 与 `aria-label`。
- 首次英文加载使用 `i18n-loading` 防闪屏，并有 2.5s 无 JS 回退；`localStorage` / URL 参数保持语言。
- 供应商跑马灯提供暂停 / 播放控制，悬停与 `prefers-reduced-motion` 均会停止动效。
- `prefers-reduced-motion` 下关闭位移动效与自动滚动。
- axe-core（WCAG 2.0/2.1 A + AA）在中英文两种语言、1440px 与 390px 视口下均为 0 violations。
- 在 Chrome 360 / 390 / 768 / 834 / 861 / 1024 / 1440 / 1920 及 320px 极窄视口下验证中英文均无横向溢出、无控制台报错、无 404；首屏快捷安装命令条在 320px 下完整可见且无需横向滚动。
- 交互自测：语言切换与回切、刷新/URL 保持、Tab 切换与高度过渡、分别复制首屏安装命令与部署命令（两个按钮状态互不影响）、跑马灯暂停、移动端菜单开合。

## 字体许可

`assets/fonts/` 中的字体均为 SIL Open Font License 1.1：

- `OFL-NotoSansSC.txt`
- `OFL-Inter.txt`
- `OFL-SpaceGrotesk.txt`
- `OFL-JetBrainsMono.txt`

中文子集由 Noto Sans SC 可变字体裁剪生成。若修改页面中文文案，需重新生成子集（需要 `fonttools` + `brotli`）：

```bash
pyftsubset NotoSansSC-VF.ttf \
  --text-file=<页面全部字符> \
  --flavor=woff2 \
  --output-file=assets/fonts/noto-sans-sc.woff2 \
  --layout-features='*' --no-hinting --desubroutinize
```

## 素材与商标

- 品牌标识来自 oteam 仓库 `brand/`，版权归 oteam.ai。
- 模型供应商标识（OpenAI、Anthropic、Gemini、DeepSeek 等）仅用于说明兼容性，商标归各自所有者。
- 页面用到的产品名称与界面元素仅作产品介绍用途。

## License

站点代码遵循仓库根目录的 [MIT License](./LICENSE)。字体遵循各自的 OFL 许可；品牌与第三方商标不包含在 MIT 授权范围内。
