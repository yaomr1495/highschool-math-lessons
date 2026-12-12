# 高中数学交互课件库

面向高中数学教师备课与课堂大屏演示的轻量级静态交互教学网站。

- **零框架、零构建、零外链依赖**：纯 HTML + CSS + 原生 JavaScript，不依赖任何外部字体或 CDN，适合中国大陆普通网络及学校机房环境。
- **全终端与教室大屏适配**：支持手机端、平板端、电脑端，内置「投影大字」模式与全屏教学模式，并保留 A4 打印讲解稿。
- **单文件离线运行与无 JS 降级**：`lessons/` 目录下的每份课件都是完全自包含的单个 HTML 文件，可直接下载拷贝至 U 盘在无网络环境下双击打开；同时内置静态 SVG 图示与完整六步讲解降级内容，即使在部分不执行 JavaScript 的安卓 HTML 查看器中也能完整阅读。

## 目录结构

```text
.
├── index.html                               # 网站首页与课件目录
├── assets/
│   ├── css/site.css                         # 首页样式表
│   ├── js/catalog.js                        # 课件目录数据（新增课件只需编辑这里）
│   ├── js/home.js                           # 目录渲染、专题筛选与搜索逻辑
│   └── favicon.svg                          # 网站图标
├── lessons/
│   ├── 009-focal-chord-trapezoid.html       # 第 9 题｜焦点弦里的隐藏梯形（独立离线 HTML）
│   └── 010-cube-cross-section.html          # 立体几何教具｜正方体截面（独立离线 HTML）
├── .nojekyll                                # 告知 GitHub Pages 直接发布静态文件
└── README.md
```

## 后续添加新课件的方法

添加新题目只需 **2 步**，无需编译或数据库操作：

1. **放入独立课件文件**：将新的单文件交互式 HTML 课件放入 `lessons/` 目录，例如：
   `lessons/010-ellipse-tangent.html`
   （建议保持全内联 CSS/JS，确保点击「下载离线版」后可独立离线运行；若希望显示返回首页按钮，可在页头添加 `<a href="../index.html">← 目录</a>`。）
2. **登记到首页目录**：打开 `assets/js/catalog.js`，在 `lessons` 数组中新增一条记录：

```js
{
  id: '010-ellipse-tangent',
  code: '第 10 题',
  title: '椭圆切线中的定点问题',
  topic: '圆锥曲线',
  questionType: '解答题讲评',
  grade: '高二 / 高三复习',
  duration: '12–15 分钟',
  stepsCount: 6,
  date: '2026-12',
  file: 'lessons/010-ellipse-tangent.html',
  downloadName: '第10题-椭圆切线中的定点问题.html',
  summary: '一句话说明本题核心思路与动态几何亮点。',
  tags: ['椭圆', '切线', '定点'],
  highlights: ['6 步课堂节奏', '动态几何演示', '教师提示 + 打印稿'],
  previewSvg: '<!-- 可选：简洁的 SVG 预览图 -->'
}
```

保存并提交推送到 GitHub `main` 分支后，GitHub Pages 会在 1–2 分钟内自动更新网站。

## 本地预览

在项目根目录运行任意静态服务器即可预览（例如 Python）：

```bash
python -m http.server 8000
```

然后浏览器访问 `http://localhost:8000`。

## 免费部署与国内访问说明

- **首选方案：GitHub Pages**（完全免费、稳定、无需注册访问、自带 HTTPS）。由于本站不加载任何外部 CDN/字体资源，只要能打开 GitHub Pages 域名即可秒开。
- **国内网络备选方案**（如遇部分学校网络访问 `*.github.io` 偏慢或波动）：
  1. **腾讯云 EdgeOne Pages / 阿里云 ESA Pages（免费版）**：直接关联同一 GitHub 仓库自动同步构建，提供国内边缘节点，校内网访问速度极快。
  2. **Cloudflare Pages（免费版）**：直接关联同一 GitHub 仓库，提供免费 `*.pages.dev` 域名并自动同步更新。
  3. **离线分发兜底**：任意老师或学生均可直接下载单文件 `.html`，无网络也能 100% 完整授课。
