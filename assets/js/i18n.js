/* ==========================================================================
   oteam — English copy
   The page is authored in Chinese. `text` maps every visible Chinese text
   node (whitespace-normalised) to English; `aria` maps aria-label values;
   `meta` drives head/SEO tags; `ui` holds labels that JS changes at runtime.
   ========================================================================== */
window.OTEAM_EN = {
  text: {
    /* ---------- global / nav ---------- */
    "跳到主要内容": "Skip to main content",
    "产品": "Product",
    "能力": "Capabilities",
    "安全": "Security",
    "部署": "Deploy",
    "快捷安装": "Quick install",
    "开始使用": "Get started",
    "在 GitHub 查看源码": "View source on GitHub",

    /* ---------- hero ---------- */
    "开源 · 私有部署 · 多智能体": "Open source · Self-hosted · Multi-agent",
    "让 AI 在企业里": "AI that gets",
    "真干活": "real work",
    "。": " done.",
    "oteam 是面向团队的多智能体工作台。统一接入 pi、codex、opencode 与主流大模型， 内置技能库、知识库、MCP 和用量治理——AI 不只是回答问题，而是把活干完。":
      "oteam is a multi-agent workspace for teams. Connect pi, codex, opencode and leading models, with skills, knowledge, MCP and usage governance built in — AI doesn't just answer questions, it gets the work done.",
    "查看源码": "View source",
    "首次运行自动安装依赖、生成 Prisma 客户端并初始化数据库，然后打开 http://localhost:5080。":
      "The first run installs dependencies, generates the Prisma client and initializes the database, then opens http://localhost:5080.",
    "MIT 许可": "MIT licensed",
    "数据自主存储": "Self-hosted data",
    "沙箱隔离": "Sandboxed",
    "编码 · 执行": "Code · Execute",
    "审查 · 重构": "Review · Refactor",
    "方法 · 复用": "Methods · Reuse",
    "工具 · 连接": "Tools · Connect",

    /* ---------- product / workspace mock ---------- */
    "一条指令，从理解到交付。": "One prompt. From intent to delivery.",
    "工具调用、文件改动与测试结果全程可见。": "Tool calls, file changes and test results, all in view.",
    "需要时，agent 会停下来等你批准。": "When it matters, the agent stops and asks for approval.",
    "界面为产品示意": "Illustrative UI",
    "oteam.local / 支付重构 / 支付模块鉴权改造": "oteam.local / Payments refactor / Payment auth migration",
    "SSE 已连接": "SSE connected",
    "新对话": "New chat",
    "聊天": "Chat",
    "技能": "Skills",
    "知识库": "Knowledge",
    "用量": "Usage",
    "工作区": "Workspaces",
    "支付重构": "Payments refactor",
    "鉴权改造": "Auth migration",
    "退款流程排查": "Refund flow triage",
    "风控中台": "Risk platform",
    "数据平台": "Data platform",
    "本月用量": "Usage this month",
    "产品研发": "Product engineering",
    "支付模块鉴权改造": "Payment auth migration",
    "把支付模块的鉴权改成 JWT，补上单元测试，跑通之后再整理一份 PR 说明。":
      "Move payment auth to JWT, add unit tests, then write a PR description once the suite passes.",
    "正在工作 · 18s": "Working · 18s",
    "工具调用": "Tool calls",
    "读取": "Read",
    "编辑 3 个文件": "Edited 3 files",
    "运行": "Run",
    "等待批准：修改": "Awaiting approval: edit",
    "允许一次": "Allow once",
    "拒绝": "Reject",
    "已完成 JWT 校验替换，并补上 6 条边界用例。测试跑完后我会生成 PR 说明。":
      "JWT verification is in place, with 6 edge-case tests added. I'll draft the PR description when the suite finishes.",
    "把改动整理成 PR 说明，附上影响范围": "Turn the changes into a PR description with impact scope",
    "工作区写入": "Workspace write",
    "技能 2": "Skills 2",

    /* ---------- providers ---------- */
    "一个工作台，接上你正在用的模型。": "One workspace for the models you already use.",
    "OpenAI 兼容即可接入，密钥与调用留在你自己的服务器。":
      "Any OpenAI-compatible API works. Keys and calls stay on your server.",
    "暂停轮播": "Pause carousel",
    "阿里云百炼": "Alibaba Cloud",
    "智谱 AI": "Zhipu AI",
    "硅基流动": "SiliconFlow",
    "火山引擎": "Volcengine",

    /* ---------- four colors ---------- */
    "四色成环，": "Four colors.",
    "一体成队。": "One team.",
    "四种颜色分别代表活力、创造、成长与信任。四个独立的个体彼此留白、彼此支撑， 围成一个没有起点与终点的圆。":
      "Four colors for energy, creativity, growth and trust. Four independent pieces that leave space for one another and hold each other up — a circle with no start and no end.",
    "四种角色，同一个工作区。": "Four roles. One workspace.",
    "智能体": "Agents",
    "pi、codex、opencode 各展所长。写代码、查资料、跑测试，不同角色在同一工作区里接力。":
      "pi, codex and opencode each play to their strengths. Write code, research, run tests — different roles hand off in the same workspace.",
    "珊瑚红": "Coral",
    "把团队的方法论写成技能。市场安装、同事共享、按 agent 或本轮对话启用，一次沉淀，全队复用。":
      "Turn the team's playbook into skills. Install from the market, share with teammates, enable per agent or per turn — write it once, reuse it everywhere.",
    "阳光黄": "Amber",
    "知识": "Knowledge",
    "上传 PDF、Word、Markdown 或代码，生成可溯源的答案。每个结论，都能回到原文页码。":
      "Upload PDFs, Word docs, Markdown or code and get answers you can trace. Every conclusion links back to the source page.",
    "薄荷绿": "Mint",
    "工具": "Tools",
    "用 MCP 连接数据库、代码托管与内部系统。工具接口统一管理，团队共享，按需启用。":
      "Connect databases, code hosts and internal systems over MCP. Manage tools in one place, share them with the team, enable what you need.",
    "电光蓝": "Azure",

    /* ---------- capabilities ---------- */
    "对话只是入口，": "Chat is the entry point.",
    "真正干活的是工作流。": "Workflows do the work.",
    "技能、知识库、MCP 与用量治理，共用同一个工作区、同一套权限。":
      "Skills, knowledge, MCP and usage governance share one workspace and one permission model.",
    "技能库": "Skills",
    "把团队方法论，写成可复用指令。": "Turn team know-how into reusable instructions.",
    "让每份文档，都能被引用。": "Make every document citable.",
    "把 AI 接到真实系统上。": "Connect AI to real systems.",
    "用量治理": "Usage",
    "谁用了多少，一清二楚。": "Know exactly who used what.",
    "所有能力共用同一套沙箱与权限": "Every capability shares one sandbox and permission model.",

    /* skills mock */
    "市场 · 团队 · 我的": "Market · Team · Mine",
    "搜索技能": "Search skills",
    "技能市场": "Skill market",
    "团队技能": "Team skills",
    "我的": "Mine",
    "评": "R",
    "代码评审助手": "Code review assistant",
    "按团队规范逐行检查，输出可执行的修改建议。":
      "Checks every line against team standards and proposes actionable fixes.",
    "1.2k 安装": "1.2k installs",
    "已安装": "Installed",
    "周": "W",
    "周报生成": "Weekly report",
    "汇总本周会话与代码改动，生成团队周报。":
      "Summarizes the week's sessions and code changes into a team update.",
    "团队 8 人已装": "8 teammates installed",
    "安装": "Install",
    "迁": "M",
    "数据库迁移检查": "Migration check",
    "识别破坏性变更，生成回滚与双写方案。":
      "Flags breaking changes and drafts rollback and dual-write plans.",
    "官方技能": "Official",
    "团队 12 人正在使用，1 个技能已全局发布给 pi":
      "12 teammates use this · 1 skill published to pi",
    "兼容 Agent Skills 规范的 SKILL.md": "Works with Agent Skills SKILL.md",
    "市场、团队、我的三种来源": "Market, team and personal sources",
    "按 agent 预置，或按本轮对话临时启用": "Preset per agent, or enable per turn",

    /* knowledge mock */
    "团队可见": "Team access",
    "搜索知识库": "Search knowledge",
    "退款政策 v3.pdf": "Refund policy v3.pdf",
    "32 页 · 就绪": "32 pages · Ready",
    "产品手册.pdf": "Product handbook.pdf",
    "148 页 · 就绪": "148 pages · Ready",
    "接口规范.md": "API spec.md",
    "索引中 · 64%": "Indexing · 64%",
    "售后 SOP.docx": "Support SOP.docx",
    "21 页 · 就绪": "21 pages · Ready",
    "退款申请的 SLA 是多久？": "What is the SLA for refund requests?",
    "证据 · 3 页 · 412 ms": "Evidence · 3 pages · 412 ms",
    "第 12 页": "Page 12",
    "「普通退款申请应在": "“Standard refund requests are ",
    "2 个工作日内": "reviewed within 2 business days",
    "完成审核，原路退回最长 7 个工作日……」":
      " and refunded to the original payment method within 7 business days.”",
    "第 13 页": "Page 13",
    "第 27 页": "Page 27",
    "PDF、Word、Markdown 与代码文件": "PDF, Word, Markdown and code files",
    "层级化索引，回答附带页码证据": "Hierarchical index with page-level citations",
    "私有或团队可见，按范围检索": "Private or team-visible, scoped retrieval",

    /* mcp mock */
    "我的服务器": "My servers",
    "新建": "New",
    "26 个工具 · 连接正常": "26 tools · Connected",
    "团队": "Team",
    "9 个工具 · 只读": "9 tools · Read-only",
    "内部知识 API": "Internal knowledge API",
    "4 个工具 · 连接测试通过": "4 tools · Connection verified",
    "浏览器自动化": "Browser automation",
    "12 个工具 · 已停用": "12 tools · Disabled",
    "已启用工具": "Enabled tools",
    "连接测试通过": "Connection verified",
    "39 个工具对 pi 与 codex 可用": "39 tools available to pi and codex",
    "MCP 市场、团队、我的三层来源": "Market, team and personal MCP",
    "密钥值不回显，连接可测": "Secrets stay hidden, connections testable",
    "工具级启停，按 agent 生效": "Enable tools per agent",

    /* usage mock */
    "本月": "This month",
    "近 30 天": "Last 30 days",
    "总 TOKEN": "TOTAL TOKENS",
    "较上月 +12%": "+12% vs last month",
    "月度额度": "Monthly quota",
    "已用 1.24M / 2M": "1.24M / 2M used",
    "活跃成员": "Active members",
    "3 位今日有调用": "3 active today",
    "权限模式": "Permission mode",
    "只读": "Read-only",
    "沙箱完全访问": "Sandbox full access",
    "按人员、供应商、模型统计": "Usage by person, provider and model",
    "自然月重置的用户额度": "Monthly quotas that reset each month",
    "权限模式与工具审批": "Permission modes and tool approvals",
    "以上界面为功能示意，实际以产品为准。":
      "UI shown for illustration; the product is the source of truth.",

    /* ---------- security ---------- */
    "默认不信任，": "Zero trust by default.",
    "才敢放进内网。": "Safe behind your firewall.",
    "oteam 面向互不信任的多用户部署。在 Linux 上，agent 的每一次工具调用都发生在 沙箱边界内，而不是你的宿主机上。":
      "oteam is built for multi-user deployments where users don't trust each other. On Linux, every tool call runs inside a sandbox boundary — not on your host.",
    "HOST · 宿主机": "HOST · Your machine",
    "bwrap / docker 沙箱": "bwrap / docker sandbox",
    "已隔离": "Isolated",
    "agent 进程": "Agent process",
    "工具调用在此执行": "Tool calls run here",
    "当前用户目录": "Current user directory",
    "私有 tmpfs": "Private tmpfs",
    "网络默认放开，可按需关闭": "Network open by default, can be disabled",
    "其他用户目录": "Other users' directories",
    "宿主密钥 / .env": "Host secrets / .env",
    "宿主 /etc 与进程": "Host /etc and processes",
    "沙箱不可用时直接拒绝执行 —— fail closed": "No sandbox, no execution — fail closed",
    "环境白名单": "Environment allowlist",
    "子进程环境从零构造。DATABASE_URL、*_KEY、*_TOKEN 等宿主密钥一律不传入。":
      "Child processes start from an empty environment. Host secrets such as DATABASE_URL, *_KEY and *_TOKEN are never passed through.",
    "每用户边界": "Per-user boundary",
    "仅挂载该用户的 oteam 目录与私有 /tmp；其他用户的数据与 runtime 配置不可见。":
      "Only the user's oteam directory and a private /tmp are mounted. Other users' data and runtime config stay invisible.",
    "纵深校验": "Defense in depth",
    "文件读写经 realpath 与软链接拒绝；数据目录 0700、数据库 0600。":
      "File access goes through realpath checks and rejects symlinks. Data directory 0700, database 0600.",
    "平台策略": "Platform strategy",
    "Linux 默认 bwrap；需要更强隔离时切换 Docker；Host 模式仅限本地开发。":
      "bwrap by default on Linux; switch to Docker for stronger isolation; Host mode is for local development only.",
    "默认": "Default",
    "用户命名空间隔离，只挂载用户目录。毫秒级启动，性能接近原生。":
      "User-namespace isolation with only the user directory mounted. Millisecond startup, near-native performance.",
    "安全 高": "High security",
    "性能 原生": "Native performance",
    "强隔离": "Strong isolation",
    "每个会话独立容器，文件系统、进程与网络完全隔离。":
      "A dedicated container per session, with filesystem, process and network fully isolated.",
    "全平台": "All platforms",
    "开销 中": "Medium overhead",
    "仅本地": "Local only",
    "无隔离直接运行。开箱即用，适合单用户本机开发，切勿对外提供服务。":
      "Runs directly with no isolation. Zero setup, best for single-user local development — never expose it as a service.",
    "安全 低": "Low security",
    "macOS / Windows 默认以 Host 后端运行，仅适合单用户本地使用。多用户部署请使用 Linux + bwrap，或 Docker 后端。":
      "macOS and Windows run on the Host backend by default, which is for single-user local use only. For multi-user deployments, use Linux + bwrap or the Docker backend.",

    /* ---------- deploy ---------- */
    "快捷安装，": "Quick install.",
    "一条命令就够了。": "One command, done.",
    "不必克隆源码或手动安装依赖。Node.js 20+ 下运行一条命令， 首次启动会自动完成初始化，数据保存在 ~/.oteam。":
      "No need to clone the source or install dependencies by hand. On Node.js 20+, run one command — the first start initializes everything and keeps data in ~/.oteam.",
    "准备环境": "Prepare",
    "Node.js 20+（自带 npm / npx）。多用户部署使用 Linux，并准备 bwrap 或 Docker。":
      "Node.js 20+ with npm/npx. For multi-user deployments use Linux with bwrap or Docker.",
    "运行安装命令": "Run the install command",
    "执行 npx -y @oteam-ai/oteam。首次运行自动安装依赖、生成 Prisma 客户端并初始化数据库，同时创建 oteam 命令。":
      "Run npx -y @oteam-ai/oteam. The first run installs dependencies, generates the Prisma client, initializes the database and creates the oteam command.",
    "启动并访问": "Start and open",
    "浏览器打开 http://localhost:5080。之后用 oteam start / daemon / stop / status 管理服务。":
      "Open http://localhost:5080 in your browser. Manage the service later with oteam start / daemon / stop / status.",
    "阅读安装文档": "Read the install guide",
    "从源码构建": "Build from source",
    "复制": "Copy",
    "已复制": "Copied",
    "bash — 快捷安装": "bash — quick install",
    "# 一条命令，快捷安装并启动": "# Quick install and start with one command",
    "# 后台常驻 / 查看状态 / 升级": "# Background service / status / upgrade",
    "数据目录 ~/.oteam": "Data directory ~/.oteam",
    "首次运行自动初始化": "First run sets everything up",
    "单文件 · 可备份": "Single file · easy to back up",

    /* ---------- cta / footer ---------- */
    "把 AI 团队，": "Bring your AI team",
    "装进你的内网。": "behind the firewall.",
    "开源、可审计、可私有部署。一条命令，第一位 agent 现在就能上岗。":
      "Open source, auditable, self-hosted. One command and your first agent can start today.",
    "让 AI 在企业里真干活。": "AI that gets real work done.",
    "工作台": "Workspace",
    "技能与知识库": "Skills & knowledge",
    "开发者": "Developers",
    "安装文档": "Install guide",
    "安全架构": "Security architecture",
    "关于": "About",
    "问题反馈": "Issues",
    "品牌资产": "Brand assets",
    "四色成环，一体成队。": "Four colors. One team."
  },

  aria: {
    "oteam 首页": "oteam home",
    "主导航": "Main navigation",
    "在 GitHub 查看 oteam 源码": "View oteam source on GitHub",
    "打开菜单": "Open menu",
    "移动端导航": "Mobile navigation",
    "已接入的模型供应商": "Supported model providers",
    "产品能力": "Product capabilities",
    "沙箱隔离结构示意：agent 进程在沙箱内运行，仅挂载当前用户目录与私有临时目录；其他用户目录、宿主密钥、运行时配置与宿主系统均不可见":
      "Sandbox isolation diagram: the agent process runs inside a sandbox with only the current user's directory and a private temp directory mounted. Other users' directories, host secrets, runtime config and the host system are invisible.",
    "复制部署命令": "Copy deployment commands",
    "复制安装命令": "Copy install command",
    "页脚导航": "Footer navigation"
  },

  meta: {
    title: "oteam · Multi-agent AI workspace | One-command quick install",
    description:
      "oteam is a multi-agent AI workspace for teams. Connect pi, codex, opencode and leading models with built-in skills, knowledge, MCP and usage governance. Quick install with npx -y @oteam-ai/oteam on Node.js 20+.",
    ogTitle: "oteam · One-command quick install",
    ogDescription:
      "A multi-agent AI workspace for teams. Quick install with npx -y @oteam-ai/oteam — plus built-in skills, knowledge, MCP and usage governance, sandboxed and self-hosted.",
    ogImage: "https://oteam.ai/assets/img/og-en.png",
    ogImageAlt: "oteam — AI that gets real work done",
    ogLocale: "en_US",
    ogUrl: "https://oteam.ai/?lang=en",
    canonical: "https://oteam.ai/?lang=en",
    twitterTitle: "oteam · One-command quick install",
    twitterDescription:
      "A multi-agent AI workspace for teams. Open source, self-hosted, sandboxed — quick install with one command.",
    twitterImage: "https://oteam.ai/assets/img/og-en.png",
    twitterImageAlt: "oteam — AI that gets real work done",
    jsonLdDescription:
      "A multi-agent AI workspace for teams, with skills, knowledge, MCP and usage governance. Sandboxed and self-hosted. Quick install with npx -y @oteam-ai/oteam on Node.js 20+.",
    jsonLdFeatures: [
      "One-command quick install",
      "Multi-agent workspace",
      "Skills and team sharing",
      "Traceable knowledge base",
      "MCP tools",
      "Usage and quota governance",
      "Sandbox isolation"
    ]
  },

  ui: {
    zh: {
      copy: "复制",
      copied: "已复制",
      copyAria: "复制部署命令",
      copiedAria: "已复制部署命令",
      copyInstallAria: "复制安装命令",
      copiedInstallAria: "已复制安装命令",
      pause: "暂停轮播",
      play: "播放轮播",
      menuOpen: "打开菜单",
      menuClose: "关闭菜单"
    },
    en: {
      copy: "Copy",
      copied: "Copied",
      copyAria: "Copy deployment commands",
      copiedAria: "Copied deployment commands",
      copyInstallAria: "Copy install command",
      copiedInstallAria: "Copied install command",
      pause: "Pause carousel",
      play: "Play carousel",
      menuOpen: "Open menu",
      menuClose: "Close menu"
    }
  }
};
