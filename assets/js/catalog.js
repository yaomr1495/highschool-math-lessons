/**
 * 课件目录数据（单一数据源）
 * 后续新增课件时，只需：
 * 1. 将独立的单文件 HTML 课件放入 lessons/ 目录；
 * 2. 在下方 LESSONS 数组中新增一条记录即可自动出现在首页目录与搜索中。
 */
window.MATH_CATALOG = {
  siteTitle: '高中数学交互课件库',
  lessons: [
    {
      id: '010-cube-cross-section',
      code: '立体几何',
      title: '正方体截面',
      topic: '立体几何',
      questionType: '交互教具',
      grade: '高一 / 高三复习',
      duration: '课堂即时演示',
      date: '2026-12',
      file: 'lessons/010-cube-cross-section.html',
      downloadName: '正方体截面-立体几何交互教具.html',
      summary: '自由旋转正方体视角并连续调节截平面位置与倾斜方向，实时展示三至六边形截面、顶点与棱退化边界及截面真实正视图。',
      tags: ['正方体', '截面', '空间几何', '多边形', '正视图', '立体几何'],
      highlights: ['自由旋转视角', '3–6 边形预设', '真实截面正视图'],
      previewSvg: `
        <svg viewBox="0 0 360 180" role="img" aria-label="正方体及其正六边形截面示意图">
          <rect width="360" height="180" rx="8" fill="#fafcfe"/>
          <line x1="150" y1="112" x2="150" y2="38" stroke="#8da3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
          <line x1="150" y1="112" x2="112" y2="142" stroke="#8da3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
          <line x1="150" y1="112" x2="232" y2="112" stroke="#8da3b8" stroke-width="1.5" stroke-dasharray="5 4"/>
          <polygon points="191,38 232,75 213,127 153,142 112,105 131,53" fill="#087e82" fill-opacity="0.25" stroke="#087e82" stroke-width="2.4"/>
          <line x1="112" y1="68" x2="194" y2="68" stroke="#17324a" stroke-width="2.1"/>
          <line x1="194" y1="68" x2="232" y2="38" stroke="#17324a" stroke-width="2.1"/>
          <line x1="232" y1="38" x2="150" y2="38" stroke="#17324a" stroke-width="2.1"/>
          <line x1="150" y1="38" x2="112" y2="68" stroke="#17324a" stroke-width="2.1"/>
          <line x1="112" y1="68" x2="112" y2="142" stroke="#17324a" stroke-width="2.1"/>
          <line x1="194" y1="68" x2="194" y2="142" stroke="#17324a" stroke-width="2.1"/>
          <line x1="232" y1="38" x2="232" y2="112" stroke="#17324a" stroke-width="2.1"/>
          <line x1="112" y1="142" x2="194" y2="142" stroke="#17324a" stroke-width="2.1"/>
          <line x1="194" y1="142" x2="232" y2="112" stroke="#17324a" stroke-width="2.1"/>
          <circle cx="191" cy="38" r="3" fill="#066d70"/>
          <circle cx="232" cy="75" r="3" fill="#066d70"/>
          <circle cx="213" cy="127" r="3" fill="#066d70"/>
          <circle cx="153" cy="142" r="3" fill="#066d70"/>
          <circle cx="112" cy="105" r="3" fill="#066d70"/>
          <circle cx="131" cy="53" r="3" fill="#066d70"/>
          <text x="100" y="150" font-size="12" font-weight="700" fill="#132d42">A</text>
          <text x="198" y="152" font-size="12" font-weight="700" fill="#132d42">B</text>
          <text x="238" y="117" font-size="12" font-weight="700" fill="#132d42">C</text>
          <text x="95" y="68" font-size="12" font-weight="700" fill="#132d42">A₁</text>
          <text x="180" y="81" font-size="12" font-weight="700" fill="#132d42">B₁</text>
          <text x="237" y="39" font-size="12" font-weight="700" fill="#132d42">C₁</text>
          <text x="139" y="34" font-size="12" font-weight="700" fill="#132d42">D₁</text>
        </svg>
      `
    },
    {
      id: '009-focal-chord-trapezoid',
      code: '第 9 题',
      title: '焦点弦里的隐藏梯形',
      topic: '圆锥曲线',
      questionType: '多选题讲评',
      grade: '高二 / 高三复习',
      duration: '10–15 分钟',
      stepsCount: 6,
      date: '2026-12',
      file: 'lessons/009-focal-chord-trapezoid.html',
      downloadName: '第9题-焦点弦里的隐藏梯形.html',
      summary: '过抛物线 y² = 4x 焦点的弦与准线交点构成隐藏梯形。通过动态拖动焦点弦，直观发现水平底与垂直高，用统一参数高效贯通四个选项。',
      tags: ['抛物线', '焦点弦', '韦达定理', '面积比', '动态几何'],
      highlights: ['6 步课堂节奏', '动态几何演示', '教师提示 + 打印稿'],
      previewSvg: `
        <svg viewBox="0 0 360 180" role="img" aria-label="抛物线焦点弦与隐藏梯形示意图">
          <rect width="360" height="180" rx="8" fill="#fafcfe"/>
          <line x1="20" y1="92" x2="342" y2="92" stroke="#9ab0c4" stroke-width="1.2"/>
          <line x1="138" y1="14" x2="138" y2="168" stroke="#9ab0c4" stroke-width="1.2"/>
          <line x1="88" y1="14" x2="88" y2="168" stroke="#087e82" stroke-width="1.8" stroke-dasharray="5 4"/>
          <polygon points="274,30 156,128 88,128 88,30" fill="#087e82" fill-opacity="0.12"/>
          <polygon points="88,30 188,92 88,128" fill="#d99037" fill-opacity="0.22"/>
          <path d="M 326 16 Q 138 50 138 92 Q 138 134 326 168" fill="none" stroke="#245cbb" stroke-width="2.6"/>
          <line x1="274" y1="30" x2="88" y2="30" stroke="#087e82" stroke-width="2.2"/>
          <line x1="156" y1="128" x2="88" y2="128" stroke="#087e82" stroke-width="2.2"/>
          <line x1="274" y1="30" x2="88" y2="128" stroke="#7890a5" stroke-width="1.3" stroke-dasharray="4 4"/>
          <line x1="156" y1="128" x2="88" y2="30" stroke="#7890a5" stroke-width="1.3" stroke-dasharray="4 4"/>
          <line x1="274" y1="30" x2="156" y2="128" stroke="#b86b18" stroke-width="2.6"/>
          <circle cx="188" cy="92" r="3.8" fill="#b86b18" stroke="#fff" stroke-width="1.3"/>
          <circle cx="274" cy="30" r="3.6" fill="#172d42" stroke="#fff" stroke-width="1.3"/>
          <circle cx="156" cy="128" r="3.6" fill="#172d42" stroke="#fff" stroke-width="1.3"/>
          <circle cx="88" cy="128" r="3.6" fill="#172d42" stroke="#fff" stroke-width="1.3"/>
          <circle cx="88" cy="30" r="3.6" fill="#172d42" stroke="#fff" stroke-width="1.3"/>
          <text x="282" y="28" font-size="13" font-weight="700" fill="#172d42">A</text>
          <text x="164" y="140" font-size="13" font-weight="700" fill="#172d42">B</text>
          <text x="72" y="139" font-size="13" font-weight="700" fill="#172d42">C</text>
          <text x="72" y="28" font-size="13" font-weight="700" fill="#172d42">D</text>
          <text x="195" y="106" font-size="13" font-weight="700" fill="#b86b18">F</text>
          <text x="95" y="19" font-size="11.5" font-weight="600" text-anchor="start" fill="#087e82">x = −1</text>
        </svg>
      `
    }
  ]
};
