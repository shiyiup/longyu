# 版本变更日志

## [0.8.1] - 2026-12-11 14:24
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **重构「作品档案库」与「AI 实验室」弹窗自适应高度策略**（[viewports.css](src/styles/viewports.css)）：
     - 取消桌面端过低固定高度锁，改为 `height: auto; max-height: 90vh;` 适应内容模式：在 1920×1080 等高度充裕的桌面屏幕下，全部 46 件作品与全部 9 个 AI 实验项目均完整展现、**彻底消除多余滚动条**；
     - 在小屏笔记本或窗口高度不足时，自动受限于 `max-height: 90vh` 并在顶部导航条下方独立平滑出现内部滚槽；
     - 同步以实测全量最大自然高度统一桌面端主栏基线（作品馆左右列 `min-height: 500px`，AI 实验室右列 `min-height: 424px` + 底部工程面板自动齐平、左屏垂直居中），确保大屏无滚动条的同时，**切换任意作品/实验项目窗口高度依然 0px 跳动**；移动端抽屉取消 `min-height` 并保持 `93dvh` 自适应。

## [0.7.5] - 2026-12-10 19:25
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 为 AI 实验室 `LAB-32（痕迹 · Traces）` 配置并点亮在线预览地址 `https://trace.aidesignlab.cc/`（[knowledgeBase.ts](src/data/knowledgeBase.ts)）；
  2. 为 AI 实验室 `LAB-30（Vibe Coding 急诊室）` 配置并点亮在线预览地址 `https://vibe-er.aidesignlab.cc/`，同步更新项目状态为「运行中」；两个项目的私有仓库链接均保持预留态暂不公开。

## [0.7.4] - 2026-12-10 18:24
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **锁定管理平衡仪「示波诊断屏」恒定高度消除页面跳动**（[workbench.css](src/styles/workbench.css)）：
     - 将桌面端 `.screen-main-body` 锁定为 `248px` 恒定高度，右侧 `.screen-text-box` 垂直居中自适应收容不同长度的「龙御十年一线带队洞察」与处方文案（移动端单列保持自然伸展并设 `min-height: 230px`）；
     - 拖动 4 个维度推子或切换 4 套管理预设时，示波屏、下方服务矩阵与整页高度保持 `0px` 绝对稳定。
  2. **重构首屏 5 张实体卡匣入场轨迹为「读卡舱正中顶部对称发牌」**（[WorkspaceBoard.tsx](src/components/WorkspaceBoard.tsx) & [workbench.css](src/styles/workbench.css)）：
     - 将首屏坐标初始化提前至 `useLayoutEffect`，先在首帧绘制前将 5 张卡匣静默叠放于光学读卡舱正中下方中轴点，彻底根治此前因临时初始坐标导致的「从左上方飞入」瑕疵；
     - 随后以中央第 3 张为先导、向左右两侧对称错峰（`0ms / 45ms / 90ms`）优雅向下舒展落位，无论首次访问还是从其他工位切回首屏均呈现精密秩序感。

## [0.7.3] - 2026-12-10 18:19
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **彻底消除 AI 实验室切换项目时的窗口高度跳动**（[viewports.css](src/styles/viewports.css)）：
     - 将 `.inspector-shell.viewport-type-ailab` 锁定为紧致恒定高度 `height: min(86vh, 656px)`（移动端底部抽屉同步为 `93dvh`）；
     - 顶部标题栏与 9 项横向项目条固定不滚，下方 `.lab-showcase-grid` 独立平稳滚槽，切换全部 9 个实验项目时外框高度保持 `0px` 变化。
  2. **梳理全站五大视口大屏自适应高度规则，消除作品档案库底部过剩留白**（[viewports.css](src/styles/viewports.css)）：
     - 将作品档案库 `.inspector-shell.viewport-type-portfolio` 高度由 `min(86vh, 760px)` 精准收紧为 `min(86vh, 692px)`，并让右侧详述列与左侧色板垂直底线对齐（`.inspector-cta { margin-top: auto }`），在大尺寸屏幕下紧致饱满无废白，小屏笔记本自动按 `86vh` 柔和收缩滚动；
     - 同步微调 Skill 库（`min(84vh, 720px)`）与笔记阅览室（`min(86vh, 780px)`）上限高度，实现全站五大视口在不同分辨率下的协调统一。

## [0.7.2] - 2026-12-10 18:14
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **全站三大工位统一精密网格底纹与版心宽度**（[workbench.css](src/styles/workbench.css) & [WorkspaceBoard.tsx](src/components/WorkspaceBoard.tsx)）：
     - 将 32px 瑞士工程网格底纹与 `--rhythm-grid-alpha` 透明控制提升至全站主舞台 `.atelier-main::before`，确保「物理工作台 / 管理平衡仪 / 活字印票台」三大工位均拥有连续一致的网格底纹，底部「网格显影」推子全站实时生效；
     - 统一 `.station-stage` 净内容区宽度为 `1320px`（外宽 `1388px` 含左右 `34px` 内边距），并对齐工作台五张卡匣分布版心，彻底消除工位切换时的左右缩进感。
  2. **细化顶部工位切换与底部音效开关微交互**（[TopTelemetryBar.tsx](src/components/TopTelemetryBar.tsx)、[ControlDeck.tsx](src/components/ControlDeck.tsx)、[workbench.css](src/styles/workbench.css)）：
     - 顶部三工位导航新增弹性滑动背景指示块（`.station-tab-indicator`），点击切换时背景滑块平滑滑移至目标按钮并自适应缩放与异步字体宽度，彻底告别硬切；
     - 底部「机械音效 / 音效静音」与「职业透视镜」拨片接入实测像素宽平滑裁剪盒（`SmoothPaddleLabel`），文案长短变化时宽度丝滑伸缩过渡。
  3. **抽屉与视口打开时锁定背景页面滚动**（新增 [useBodyScrollLock.ts](src/utils/useBodyScrollLock.ts)，接入 [ExperienceDrawer.tsx](src/components/ExperienceDrawer.tsx) 与 [ViewportModal.tsx](src/components/ViewportModal.tsx)）：
     - 打开个人经历特刊抽屉或光学视口期间彻底禁用背景页面滚动，并自动补偿桌面端滚动条宽度防止页面轻微横移，支持多层叠加引用计数安全还原。

## [0.7.1] - 2026-12-10 17:38
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **消除全局高频重渲染瓶颈**（新增 [pointerTracker.ts](src/utils/pointerTracker.ts)，改造 [App.tsx](src/App.tsx)、[TopTelemetryBar.tsx](src/components/TopTelemetryBar.tsx)、[OpticalLoupe.tsx](src/components/OpticalLoupe.tsx)）：
     - 移除根组件 `<App>` 随鼠标 60~144Hz 触发全树重绘的 `pointerPos` 状态，改为单监听器 + `rAF` 合并 + DOM `ref` 直写坐标与透视镜位置，实现鼠标移动全程 **0 次 React 重渲染**；
     - 同步以 `React.memo` 隔离 [TicketPrinter.tsx](src/components/TicketPrinter.tsx) 重型矢量版画与 [PortalCoverArt.tsx](src/components/PortalCoverArt.tsx) 桌面卡匣封面，并将 [NotesReaderViewport.tsx](src/components/viewports/NotesReaderViewport.tsx) 长文阅读进度条改为 `rAF` + `ref` 直写，彻底消除手撕拖拽与长文滚动时的冗余重绘。
  2. **首屏按需拆包、悬停静默预取与非阻塞字体加载**（[App.tsx](src/App.tsx)、[WorkspaceBoard.tsx](src/components/WorkspaceBoard.tsx)、[vite.config.ts](vite.config.ts)、[index.html](index.html)）：
     - 通过 `React.lazy` + 悬停静默预取拆分管理平衡仪、活字印票台、五大光学视口与个人经历抽屉，并将 [ticketCanvas.ts](src/engines/ticketCanvas.ts) 改为点击下载时按需动态导入；
     - 拆分稳定依赖 `vendor-react` / `vendor-icons`，首屏 JS 传输体积由 `381.91 kB`（gzip `125.42 kB`）降至 `218.71 kB`（gzip `70.45 kB`，降幅 **43.8%**，核心业务主包仅 `55.99 kB` / gzip `20.29 kB`）；
     - 外部 Google Fonts 改为异步非阻塞加载并保留 `<noscript>` 降级，避免弱网环境阻塞首屏绘制；作品档案库图片补充 `decoding="async"` 与缩略图懒加载。
  3. **清理历史死代码与僵尸 CSS（合计精简约 1,192 行）**：
     - 删除 [designerProfile.ts](src/data/designerProfile.ts) 中已废弃的 `PROJECT_CASES` 及配套未使用类型（457 行）；
     - 精准清除 [modules.css](src/styles/modules.css)（305 行）、[viewports.css](src/styles/viewports.css)（310 行）、[workbench.css](src/styles/workbench.css)（120 行）中的零引用僵尸规则，并将 `.ticket-drop-wrapper` 的 `will-change` 收束至运动态释放静止显存；生产 CSS 体积由 `142.85 kB` 缩减至 `132.52 kB`。

## [0.6.2] - 2026-12-09 11:37
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **更新 AI 实验室第 53 号项目「深海图志 · PELAGIC」线上信息与功能描述**（[knowledgeBase.ts](src/data/knowledgeBase.ts)）：
     - 状态由「实验真品」升级为「运行中」；
     - 配置正式在线域名（`https://shtz.longyu.icu/`）与公开 GitHub 仓库（`https://github.com/shiyiup/longyu-shtz`），自动点亮预览与 GitHub 直达按钮；
     - 同步最新五层潜航体验（日光 / 暮光 / 午夜 / 深渊 / 海沟）、本地潜航日志记录重访与滑杆深度控制等核心亮点文案。
  2. **同步刷新 53 号项目双态封面资源**（`public/media/lab/lab-53.png` & `public/media/lab/lab-53.mp4`）：
     - 重新截取新版首屏静图并录制最新五层潜航交互动态封面（演示海月水母甲板 → 点击「开始下潜」→ 驱动深度滑杆平滑潜入 10,800m 五大海层）。

## [0.6.1] - 2026-12-09 10:30
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **新增 AI 实验室第 48 号项目「万象集（VANSHIO）· 视觉风格资料库」**（[knowledgeBase.ts](src/data/knowledgeBase.ts)、[AiLabViewport.tsx](src/components/viewports/AiLabViewport.tsx)、[designerProfile.ts](src/data/designerProfile.ts)）：
     - 按项目编号从新到旧排序插入 `LAB-48`（置于 `LAB-51` 与 `LAB-44` 之间），全站 AI 实验室项目计数与卡匣副标题同步由 `8` 更新为 `9`；
     - 依据本地项目 `README.md`、`CNAME` 与 Git 仓库信息，配置完整中文简介、核心指标（`9 大类 · 1,893 项视觉资产 · 62 子画廊`）、在线预览直达地址（`https://wxj.longyu.icu`）与 GitHub 开源仓库地址（`https://github.com/shiyiup/longyu-vanshio`）。
  2. **补齐万象集双态实景封面资源**（`public/media/lab/lab-48.png` & `public/media/lab/lab-48.mp4`）：
     - 截取 `960×600` 首屏静图作为视频 `poster` 首帧与降级兜底；
     - 自动化录制 `72` 帧高清交互实景循环视频（`484 KB`），完整演示首屏展示 → 九大类目纵览 → 点入「手绘风格」专题画廊浏览。

## [0.5.11] - 2026-12-08 18:31
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **重构纪念票手撕方向感知开口物理模型**（[TicketPrinter.tsx](src/components/TicketPrinter.tsx) & [modules.css](src/styles/modules.css)）：
     - **往右下方撕**：动态锁定右上未撕齿孔为铰链支点（`transform-origin: 96% 0%`），票面逆时针微旋，**开口从左侧慢慢张开**，红虚线与小剪刀由左向右推进，撕断后顺势向右下方 3D 卷曲飘落；
     - **往左下方撕**：动态切换左上未撕齿孔为铰链支点（`transform-origin: 4% 0%`），票面顺时针微旋，**开口从右侧慢慢张开**，红虚线由右向左推进且小剪刀水平镜像朝左进刀，撕断后顺势向左下方 3D 卷曲飘落；
     - 引入向下分量门槛与 32% 进度迟滞防抖锁，防止纯水平滑过误触与中途左右抽风跳变。
  2. **模拟真实纸张被撕时的三维扭曲与动态褶皱光影**（[TicketPrinter.tsx](src/components/TicketPrinter.tsx) & [modules.css](src/styles/modules.css)）：
     - 为出纸槽开启 `1120px` 3D 透视场，拉扯过程联动 `rotateX` / `rotateY` 三维翘曲、`skewX` / `skewY` 斜向切变扭曲及方向感知不对称立体投影；
     - 票面顶层新增动态斜向褶皱折痕层（`.ticket-paper-wrinkle`）与顶部掀口反光层（`.ticket-tear-crease-top`），随撕裂应力浮现亮脊与暗谷折痕，并实时追踪当前撕裂尖端位置移动（明底纸基与暗夜声学波纹纸基分别独立调色）；点击按钮自动裁切同步加入渐张褶皱微弯动效。

## [0.5.10] - 2026-12-08 17:48
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **按参考图重塑「声学波纹」有机等高线满版版面**（新增共享几何模块 [acousticWaveGeometry.ts](src/engines/acousticWaveGeometry.ts)，同步接入 [TicketPrinter.tsx](src/components/TicketPrinter.tsx) 与 [ticketCanvas.ts](src/engines/ticketCanvas.ts)）：
     - 以暗夜黑紫氛围光场为底，采用多阶傅里叶谐波叠加与逐层摇曳偏心漂移算法生成 **28 层连续形变冰蓝—丁香紫有机等高线声波雕塑**，局部自然聚拢出绸缎般的立体褶皱；
     - 在中层叠加标志性加粗纯白微光闭合轮廓环与深邃不规则暗核空腔，并配以冷白轻细无衬线排印（`ACOUSTIC-WAVE` / `SOUND-STYLE`）与黑紫丁香微光圆形印章，屏幕 SVG 与 `760×1140` 高清导出 PNG 100% 同源。
  2. **彻底消除三套版面切换时的标题位移与票面高度跳动**（[workbench.css](src/styles/workbench.css) & [modules.css](src/styles/modules.css)）：
     - 将包豪斯顶部三原色条 `.ticket-bh-tribar` 改为绝对定位贴顶（不占文档流高度），消除 7px 整体下沉；
     - 统一三套风格 `.ticket-head` 恒定高度 `52px`、统一左侧 `3px` 专属色坐标竖标（朱橙红 / 丁香紫 / 朱红）与单行省略号约束，消除标题左右/上下位移；
     - 统一三套风格的票体左右边框、抬头/底栏分隔线及版画框厚度为 `1.5px`，并锁定访客名行高 `28px` 与交汇议题行高 `26px`，实现三套票面切换 **0px 高度差、零跳动无缝换皮**。

## [0.5.9] - 2026-12-08 16:48
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. **彻底根治「瑞士网格」票面版画缩小为 1/3 的样式类名冲突 Bug**（[TicketPrinter.tsx](src/components/TicketPrinter.tsx) & [workbench.css](src/styles/workbench.css)）：
     - 查明原 `.ticket-art-box.pattern-grid` 与左侧三列风格选卡容器 `.pattern-grid { display: grid; grid-template-columns: repeat(3, 1fr); }` 发生 CSS 类名撞车，导致瑞士网格 SVG 被挤压在 3 列网格的第 1 格内、周围空出 2/3 红底；
     - 将艺术视窗风格类名统一隔离为 `.is-art-grid` / `.is-art-wave` / `.is-art-bauhaus`，并将 `.ticket-art-svg` 锁定为 `position: absolute; inset: 0; width: 100%; height: 100%`，确保全部三套版面 100% 满框顶满四边零留白。
  2. **按参考图重绘「瑞士网格」满版射线切割海报版面**（新增共享几何模块 [swissGridGeometry.ts](src/engines/swissGridGeometry.ts)，同步接入 [TicketPrinter.tsx](src/components/TicketPrinter.tsx) 与 [ticketCanvas.ts](src/engines/ticketCanvas.ts)）：
     - 还原 1974 年经典瑞士现代主义丝网印刷配色（炽烈朱橙红 `#EE5624` × 深午夜黑 `#090B16` × 暖象牙白 `#EDE7DA`）；
     - 顶部采用左/中不对称两栏瑞士微排小字与跨栏小写粗体无衬线标题 `swiss grid` / `with longyu atelier`；
     - 下方主体以共享 Sutherland-Hodgman 半平面精确裁剪算法构建 **10 列 × 6 行精密射线切割矩阵**，58 枚锐利朱橙红楔形斜边直指偏心深黑汇聚黑洞，实时 SVG 预览与 `760×1140` 高清导出 PNG 100% 像素级同源。

## [0.5.8] - 2026-12-08 16:42
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 为 **AI 实验室（`DECK-02`）全部 8 个可运行实验项目** 自动化录制高清交互式实景动态封面并压制为全端兼容的静音循环 H.264 `.mp4` 短视频（`960×600`、`yuv420p`、`+faststart`，8 条合计仅 `3.8 MB`，存于 `public/media/lab/`）：
     - `lab-56.mp4`（万象格物：总馆双馆悬停预观 → 步入「千峰青绿」全屏山水拨雾互动，395 KB）；
     - `lab-53.mp4`（深海图志：发光水母首屏 → 平滑下潜至海域图鉴，766 KB）；
     - `lab-51.mp4`（视觉风格灵感库：画廊浏览 → 标签筛选即时过滤，796 KB）；
     - `lab-44.mp4`（前端组件库全解：亮色工作台 → 实时一键换肤暗黑主题，117 KB）；
     - `lab-37.mp4`（智慧阅读可视化驾驶舱：封面大屏 → 切入数据驾驶舱看板，423 KB）；
     - `lab-34.mp4`（JIULI 国际 VI 系统：品牌主视觉 → 平滑翻阅色彩规范体系，548 KB）；
     - `lab-32.mp4`（痕迹：暗黑首屏 → 滑入多维历史折线数据看板，742 KB）；
     - `lab-30.mp4`（Vibe Coding 急诊室：急诊大厅 → 自动切换「药房」处方页，105 KB）。
  2. 完成前端动态视频展示与无损兜底接入（[knowledgeBase.ts](src/data/knowledgeBase.ts)、[AiLabViewport.tsx](src/components/viewports/AiLabViewport.tsx)、[ImageLightbox.tsx](src/components/ImageLightbox.tsx)、[viewports.css](src/styles/viewports.css)）：
     - 预览框优先使用 `<video autoPlay loop muted playsInline preload="metadata" poster={cover} />` 流畅循环播放，原静图作为首帧 `poster` 与加载异常 `onError` 自动回退兜底；
     - 屏幕顶栏新增绿色呼吸脉冲指示点与「动态实景演示」状态标识；
     - 全局 Portal 放大灯箱扩展支持 `.mp4/.webm` 视频识别，点击「放大」可全屏循环观看带控制条的高清实景演示；作品档案库 46 件政务作品保持无放大静态保密模式不受影响。

## [0.5.7] - 2026-12-08 16:12
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 全面重绘活字印票台三套「满版高张力」原创纪念票主视觉版画（[TicketPrinter.tsx](src/components/TicketPrinter.tsx)、[ticketCanvas.ts](src/engines/ticketCanvas.ts) & [workbench.css](src/styles/workbench.css)），消除零散留白、扩充画幅比例至 `340:184` 并实现页面 SVG 与 `760×1140` 高清导出 PNG 100% 像素级同源：
     - **瑞士网格**：升级为满版红/黑/棉白高对比不对称海报构图，包含跨界反色切割正圆、左下密集水平排线、全幅 6 栏瑞士精密坐标网格与粗排 `GRID` 主字形；
     - **声学波纹**：升级为满版 13 层 Op-Art 干涉声浪地形场 × 黑胶偏心声压靶心 × 全幅声学频谱均衡器 × 右侧满高朱红「声·韵」竖牌；
     - **包豪斯几何**：深度吸收参考图精髓纯手工原创 4×2 满版模块化几何切割构图，融合两枚跨四象限反色正圆、黑底平行横/竖条纹、45° 锐利斜切三角与圆拱扇形角块，零多余留白、冲击力拉满。

## [0.5.6] - 2026-12-08 16:07
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 批量精简全部 46 个作品中的 65 处过长指标数值（[portfolioCatalog.ts](src/data/portfolioCatalog.ts)），全部收束为 2–6 字高信息密度短词（如「企业移动办公」「对话+卡片」「全渠道覆盖」「16:9 宽屏」等），确保三枚指标卡天然单行完整显示。
  2. 锁定作品指标卡固定高度与单行省略号兜底（[workbench.css](src/styles/workbench.css) & [PortfolioViewport.tsx](src/components/viewports/PortfolioViewport.tsx)）：将 `.metric-box` 锁死为 `60px` 恒定高度、`repeat(3, minmax(0, 1fr))` 均分三列并对标题与数值强制 `text-overflow: ellipsis`（悬停 `title` 可查看完整信息）。
  3. 锁定「作品档案库」桌面端弹窗恒定视口高度（[viewports.css](src/styles/viewports.css)）：顶部分类横向条固定不滚、下方主展示区独立平稳滚槽，彻底消除切换分类或作品时弹窗外框忽高忽低的跳动感。

## [0.5.5] - 2026-12-08 15:11
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 精简全站三处核心工位文案，去除冗余引导字样：
     - 首屏简介（[designerProfile.ts](src/data/designerProfile.ts)）：删除末尾「拖入下方卡匣，开启专属视口。」；
     - 光学读卡舱（[WorkspaceBoard.tsx](src/components/WorkspaceBoard.tsx)）：大幅精简顶栏与暗槽内部文字，仅保留极简铭牌「光学读卡舱 / NO.01 — 05」与单行提示「拖入下方卡匣，或点击卡片开启」；
     - 管理平衡仪（[ManagementSandbox.tsx](src/components/ManagementSandbox.tsx)）：顶部标语调整为「10年带队实录」，主标题下简介精简为易懂的单行资源博弈说明；
     - 活字印票台（[TicketPrinter.tsx](src/components/TicketPrinter.tsx)）：大标题精简为「亲手印一张联名纪念票」，副说明压缩为单行。
  2. 全面重塑「瑞士网格 / 声学波纹 / 包豪斯几何」三套美术馆级个性联名纪念票面（[TicketPrinter.tsx](src/components/TicketPrinter.tsx)、[ticketCanvas.ts](src/engines/ticketCanvas.ts)、[workbench.css](src/styles/workbench.css)、[modules.css](src/styles/modules.css)）：
     - **瑞士网格**：象牙棉纸基调 × 左侧朱红坐标竖标 × 12×6 精密网格、四角印刷套准十字标、黄金红圆斜线切面与毫米标尺版画；
     - **声学波纹**：深曜石黑胶纸基 × 偏心莫尔同心声波干涉环、双轨示波器正弦谐波、频谱均衡柱、朱红声学竖牌与暗夜微光圆形印章；
     - **包豪斯几何**：复古暖麦黄海报纸 × 顶栏红黄蓝三原色带 × 真实叠印（multiply）三原色几何体、构成主义对角主轴、黑白琴键韵律条与群青反白议题铭牌；
     - 实时预览与 760×1140 高清下载 PNG 100% 视觉同源，存根纸尾同步随版面切换材质，并在左侧风格选择卡加入三色标预览。

## [0.5.4] - 2026-12-08 14:57
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 落实作品档案库政务保密展示约束（[PortfolioViewport.tsx](src/components/viewports/PortfolioViewport.tsx) & [viewports.css](src/styles/viewports.css)）：彻底移除「放大原图」按钮、主画框点击放大事件、右下角放大提示、全屏灯箱组件与悬停缩放动效，并为作品封面禁用拖拽与右键菜单。
  2. 修复移动端竖长封面图被截断问题（[viewports.css](src/styles/viewports.css)）：将主画框 `.pure-artwork-img` 与下方单行 6 格缩略条 `.cat-strip-thumb img` 统一升级为绝对定位等比完整收容（`position: absolute; inset: 0; object-fit: contain`），彻底解决 CSS Grid 隐式行高撑破与 `cover` 裁剪问题，确保竖屏移动端界面完整呈现全貌。

## [0.5.3] - 2026-12-08 12:34
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 彻底修复笔记配图展示异常问题：
     - 从 `10_公众号草稿` 找回并压缩补齐了 `note-09`（哪吒 5 模型对比 5 张）与 `note-11`（大妈看得懂的标志 3 张）遗漏的 **8 张实景原图**，统一转为安全英文文件名迁入 `public/media/notes/`（总计 308 张实景配图 100% 齐全）；
     - 彻底清除 `note-39`（可视化大屏测评）内遗留的 **12 个空地址 `<img src="">` 破图标签**，重新生成 [allNotesPayload.ts](src/data/allNotesPayload.ts) 并完成全量审计（308 有效 / 0 空图 / 0 缺失）；
     - 取消嵌套滚槽内配图的 `loading="lazy"` 防止懒加载停滞，并在 [NotesReaderViewport.tsx](src/components/viewports/NotesReaderViewport.tsx) 中按 `import.meta.env.BASE_URL` 规范化文内图片路径（兼容开发态与构建态），同时解除 [realNotesData.ts](src/data/realNotesData.ts) 手动模块缓存以保证热更新即时生效，并在 [viewports.css](src/styles/viewports.css) 加固 `.note-rich-html img` 通用展示样式。

## [0.5.2] - 2026-12-08 11:29
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 完整迁移原始个人网站全部 **61 篇原创笔记**（涵盖工具测评 18 篇、创作实验 13 篇、设计笔记 8 篇、观点随笔 8 篇、实操手记 5 篇、设计快闪 3 篇、实战案例 3 篇、指南科普 3 篇）至独立按需分包数据 [allNotesPayload.ts](src/data/allNotesPayload.ts) 与加载器 [realNotesData.ts](src/data/realNotesData.ts)，自动清洗个别标题编号前缀与草稿占位行。
  2. 批量高清轻量化压缩迁移全部 **300 张文章实景配图**（含 5 张动态 GIF）至 `public/media/notes/`，总体积由 547.5 MB 优化至 38.58 MB（零缺失），兼顾阅读清晰度与加载流畅度。
  3. 升级 [NotesReaderViewport.tsx](src/components/viewports/NotesReaderViewport.tsx) 与 [viewports.css](src/styles/viewports.css)：新增 8 大分类带篇数筛选、左栏置顶即时关键词搜索、目录配图计数标识、富文本杂志级排印（标题/对比表格/引用块/列表/话题标签）及**文内配图点击高清放大灯箱**。
  4. 同步更新 [designerProfile.ts](src/data/designerProfile.ts) 中 `DECK-04` 卡匣计数标识为「61 篇原创笔记」。

## [0.5.1] - 2026-12-08 10:05
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 重构「设计与 AI 笔记」为**固定高度 × 左右双栏独立滚动阅览室**（[NotesReaderViewport.tsx](src/components/viewports/NotesReaderViewport.tsx) & [viewports.css](src/styles/viewports.css)）：左栏文章目录与右栏文章详情各自拥有独立滚动条且互不干扰，切篇时右栏自动回顶并配备内部吸顶阅读进度栏与快捷切篇按钮；移动端自动切换为顶部横向选篇条 + 下方独立阅读区。
  2. 彻底修复「AI 工具与开源 Skill 装配舱」切换分类时窗口高度跳动问题（[SkillVaultViewport.tsx](src/components/viewports/SkillVaultViewport.tsx) & [viewports.css](src/styles/viewports.css)）：锁定弹窗恒定视口高度并内置独立滚动舞台，切换「开源 Skill / 亲测工具 / 配方拼装」及展开收起手风琴时外框纹丝不动。
  3. 全面扩充「配方拼装」为**龙御反模板提示词实战工坊**：新增 4 套源自真实项目的场景范例模板（政企 B 端、消费品包装、暗色态势大屏、互动独立站）、支持自定义改写任务输入、8 枚分组约束积木自由组合，以及右侧实时结构化合成终端与「常见翻车写法 vs 龙御精准写法」避坑对照卡。

## [0.4.6] - 2026-12-07 17:26
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 重构「AI 工具与开源 Skill 装配舱」为手风琴摊开式精密卷宗布局（[SkillVaultViewport.tsx](src/components/viewports/SkillVaultViewport.tsx) & [viewports.css](src/styles/viewports.css)）：开源 Skill（4 项）与亲测 AI 工具（8 项）均默认展开首项，采用纯网格平滑展开/收起动效与双栏卷宗内构，提示词配方拼装独立为第三标签页。
  2. 重构「设计与 AI 笔记」为手风琴精选阅读与吸顶常驻标题模式（[NotesReaderViewport.tsx](src/components/viewports/NotesReaderViewport.tsx) & [viewports.css](src/styles/viewports.css)）：打开默认全折叠展示 6 篇代表作标题与简介，点击任意篇目原地摊开全文；滚屏阅读长文时当前文章标题栏自动吸顶常驻顶部，附带实时阅读进度丝线及一键「收起 / 下一篇」操作，彻底解决长文滚到底无法切篇的交互痛点。
  3. 全面重塑「商业咨询与方法论」为「曜石黑金建筑蓝图指挥舱」（[AdvisoryViewport.tsx](src/components/viewports/AdvisoryViewport.tsx) & [viewports.css](src/styles/viewports.css)）：打造深炭曜石 × 烫金标尺 × 朱红印章高定视觉壳体，新增「传统模式 → 龙御秩序」交付代差标尺、四类共创模式互动剖面工作台（配 4 套专属精密矢量建筑蓝图）与三阶工程闭环轨道。

## [0.4.5] - 2026-12-07 17:06
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 全面校准全部 46 个作品的项目视觉色板（[portfolioCatalog.ts](src/data/portfolioCatalog.ts)）：通过像素采样聚类直接从每张作品的真实封面 JPG 中精准提取 4 枚主辅色 HEX 值与中文色名，彻底解决原先手工估算色板与真实封面色彩不匹配的问题。
  2. 大幅压缩项目视觉色板区高度（[PortfolioViewport.tsx](src/components/viewports/PortfolioViewport.tsx) & [workbench.css](src/styles/workbench.css)）：将原本 2×2 双行卡片压平为精炼的单行 4 枚色票条（`grid-template-columns: repeat(4, minmax(0, 1fr))`），总高度减半以上，保留一键点击复制色值与原位绿色反馈。

## [0.4.4] - 2026-12-07 16:03
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 将「作品档案库」顶部分类从行业业务线全面重塑为**8 大设计专业类型**（[portfolioCatalog.ts](src/data/portfolioCatalog.ts)）：`AI 设计`、`Web 与 B 端 UI`、`移动端 UI`、`可视化大屏`、`VI 与标志系统`、`平面与展陈`、`高定演示视觉`、`设计系统规范`，精选归集 46 件对应学科真实代表作并按设计类型目录存放单张高清封面图。
  2. 将左侧项目封面切换区改回**单行 6 格超紧凑胶片缩略条**（[PortfolioViewport.tsx](src/components/viewports/PortfolioViewport.tsx) & [viewports.css](src/styles/viewports.css)）：一行精准排布 6 个小封面，彻底解决两行大封面撑高弹窗的问题，色板复位左侧保持左右两栏高度严格齐平，点击任意缩略封面实时联动主画框与右侧项目详述。

## [0.4.3] - 2026-12-07 15:46
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 全面重构「作品档案库（DECK-01）」为**两级分类联动架构**：
     - 新增独立数据模块 [portfolioCatalog.ts](src/data/portfolioCatalog.ts)，承袭旧站真实业务分类，梳理为 **8 大业务分类 × 46 个真实精选项目**（信用体系 6 项 / 社会治理 6 项 / 政务营商 6 项 / 大数据大屏 6 项 / 智慧教育 6 项 / 品牌与平面 6 项 / 高定演示 6 项 / 设计系统 4 项），每个项目提取 1 张高清代表封面图存入 `public/media/portfolio/<分类>/`。
     - 升级 [PortfolioViewport.tsx](src/components/viewports/PortfolioViewport.tsx) 与 [viewports.css](src/styles/viewports.css)：顶部横向标签切换 8 大业务分类，左侧主画框下方改为展示当前分类下 4~6 个具体项目的封面切换网格，点击任意封面同步柔滑联动上方高清大图、全屏灯箱与右侧项目复盘详述及色板。
  2. 同步更新 [designerProfile.ts](src/data/designerProfile.ts) 中 `DECK-01` 卡片文案与 [README.md](README.md) 介绍为「8 大分类 · 46 件真品」。

## [0.4.2] - 2026-12-07 15:29
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 彻底修复「AI 实验室」及「作品档案库」横向切换标签栏末项被部分裁剪的问题：
     - 升级 [scrollCenter.ts](src/utils/scrollCenter.ts) 改用 `getBoundingClientRect` 精准计算横向偏移，并对首张/末张卡片取消 14px 容差短路，点击最后一张必完整滚满至 `maxScroll`；
     - 在 [viewports.css](src/styles/viewports.css) 为 `.lab-rail-chip` 与 `.filmstrip-chip` 锁定等宽防撑宽边界（`width / max-width / min-width: 0 / overflow: hidden`），在横向滚条末端补充右侧安全缓冲留白（含光晕不裁切），并移除移动端干扰末项滚动的 `scroll-snap-align: start`。

## [0.4.1] - 2026-12-07 15:08
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 精简并压低「AI 实验室」视口顶部区域高度（[AiLabViewport.tsx](src/components/viewports/AiLabViewport.tsx) & [viewports.css](src/styles/viewports.css)）：移除顶部冗余英文眉题与含内部编号的长段说明，仅保留核心主标题与一行简明介绍，收紧上下间距与按钮高度，让横向项目卡片条与实景画面更靠上呈现。

## [0.3.1] - 2026-12-05 18:36
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 全面更新「AI 实验室」数据与实景封面（[knowledgeBase.ts](src/data/knowledgeBase.ts)）：按从新到旧替换为 8 个精选代表项目——`56 万象格物数字互动艺术总馆`、`53 深海图志 PELAGIC`、`51 LONG STYLE 策展白视觉库`、`44 B 端组件库全解`、`37 厦门图书馆智慧阅读驾驶舱`、`34 玖立国际控股数字化互动 VI`、`32 痕迹三十年数据可视化`、`30 Vibe Coding 急诊室`。
  2. 新增 5 张高清实景封面图（`lab-56 / 53 / 51 / 37 / 34.png`），同步清理已被替换的 7 张旧实验图片释放仓库体积，并为 `56 万象格物` 接入已上线在线预览地址 `https://wxgw.longyu.icu/#/`，其余项目保持预留外链口。
  3. 同步更新 [AiLabViewport.tsx](src/components/viewports/AiLabViewport.tsx)、[designerProfile.ts](src/data/designerProfile.ts) 与 [README.md](README.md) 中对应的 8 项实验文案。

## [0.2.2] - 2026-12-04 15:48
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 将移动端「五大视口」（[ViewportModal.tsx](src/components/ViewportModal.tsx)）与「人物特刊」（[ExperienceDrawer.tsx](src/components/ExperienceDrawer.tsx)）统一升级为原生 **底部向上弹出抽屉（Bottom Sheet）**：底部平滑升起、关闭时原路沉回底部，顶部内置手势拖拽滑条并支持手指按住向下拖动跟手关闭（超阈值松手自动关闭，未达阈值弹性回弹）。
  2. 彻底修复移动端五大视口抽屉内部未铺满问题（[viewports.css](src/styles/viewports.css) & [workbench.css](src/styles/workbench.css)）：移除 `.vp-portfolio` 多余的外层嵌套边距，为全部五套视口容器及网格子项补充 `width: 100%; min-width: 0;`，确保顶部横向选片条、图片画框与正文严丝合缝铺满抽屉宽度，并支持横向滑片轻吸附（`scroll-snap`）与底部安全区留白。
  3. 大幅提升移动端人物特刊画报高度（[modules.css](src/styles/modules.css)）：将 `.dossier-stage-col` 拉高至 `clamp(470px, 60dvh, 560px)` 并缩减多余留白，让全身贴纸 IP 立绘大而饱满清晰呈现；同时采用粘性固定顶部手势条 + 粘性固定底部联络栏 + 中间单体顺滑滚动流，消除嵌套滚动卡顿，极大提升移动端手指交互愉悦感。

## [0.2.1] - 2026-12-04 14:30
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 全面落地「方案 A · 同源双态手机原生掌机模式」，在 100% 保持 PC 桌面体验不变的前提下，彻底重构 `<= 780px` 移动端全站排版与交互：
     - **首页工作台（[WorkspaceBoard.tsx](src/components/WorkspaceBoard.tsx)）**：移动端自动切换为无重叠「掌上卡匣陈列架」（左迷你封绘 + 右信息与进入视口），轻点任意卡匣直接以卡匣位置为起点全屏展开对应异构视口；个人经历入口自然流式落位底部。
     - **顶栏与底栏瘦身（[ControlDeck.tsx](src/components/ControlDeck.tsx) & [workbench.css](src/styles/workbench.css)）**：顶栏收紧为双行等宽导航（`--topbar-height: 98px`）杜绝遮挡正文；底部操控台收纳为约 `52px` 轻盈单行悬浮胶囊（保留实体主题旋钮循环切换 4 套主题与音效开关，移动端隐藏无鼠标透视镜与归位键）。
     - **管理平衡仪 & 活字印票台防抢手势（[ManagementSandbox.tsx](src/components/ManagementSandbox.tsx) & [TicketPrinter.tsx](src/components/TicketPrinter.tsx)）**：`PrecisionFader` 扩展横向模式，移动端自动转为 4 条横向触控精密推轨（`touch-action: pan-y`），左右调参不抢上下滚屏；印票台在触屏端放行票面竖向滚屏，点击按钮流畅触发小剪刀沿半圆齿孔滑切下载。
     - **五大视口与人物特刊抽屉（[viewports.css](src/styles/viewports.css) & [modules.css](src/styles/modules.css)）**：移动端视口弹窗铺满 `100dvh` 零边距单栏展示，人物特刊抽屉隐藏窄屏遮脸锚点保留清晰全身 IP 立绘与流畅纵向编年阅读。

## [0.1.24] - 2026-12-03 21:51
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 重写 [README.md](README.md) 为个人品牌定位版本：移除技术栈与本地运行命令段落，聚焦介绍「龙御 · 秩序工坊」个人站定位、作者龙御（LongYu）的个人背景与专业方向、核心交互体验、商务联络方式，并明确补充「支持克隆学习、必须标明出处与来源、禁止商用、个人作品与 IP 资产保留全部权利」的版权声明。

## [0.1.23] - 2026-12-03 21:49
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 将 [README.md](README.md) 中的线上访问入口更新为正式独立主域名 `https://www.longyu.icu/`。
  2. 新增 [public/CNAME](public/CNAME)（内容为 `www.longyu.icu`），确保后续每次 GitHub Actions 自动构建发布均稳固保持独立域名绑定。

## [0.1.22] - 2026-12-03 21:24
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 在 [.gitignore](.gitignore) 中新增 `docs/` 忽略规则，并重建无 `docs/` 历史痕迹的干净 Git 提交推送至远程仓库，确保内部策划文档仅保存在本地、不再对外公开。
  2. 截取个人站首页首屏高清实景预览图保存至 `.github/preview-home.png`，并新增中文说明文档 [README.md](README.md)（包含线上访问入口、首屏预览图、核心功能一览、本地运行指南与商务联络信息）。

## [0.1.21] - 2026-12-03 21:19
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 适配 GitHub Pages 子路径部署（文根兼容）：在 [vite.config.ts](vite.config.ts) 配置相对基础路径 `base: './'`，并将 [index.html](index.html)、[designerProfile.ts](src/data/designerProfile.ts) 与 [knowledgeBase.ts](src/data/knowledgeBase.ts) 中全部 41 处静态资源路径改造为相对路径（`./favicon.svg`、`./media/...`），同时兼容 GitHub Pages `/longyu/`、本地开发与独立根域名。
  2. 新增 GitHub Actions 自动构建发布工作流（[.github/workflows/deploy.yml](.github/workflows/deploy.yml)），实现推送至 `main` 分支后自动打包并发布 `dist` 至 GitHub Pages。

## [0.1.20] - 2026-12-03 21:11
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 新增标准 `.gitignore` 忽略规则，隔离 `node_modules`、`dist` 构建产物、TypeScript 增量缓存及本地环境变量文件。
  2. 完成全站首次交付前静态编译与生产打包安全校验（`npm run build` 零错误通过），初始化 Git 仓库（`main` 分支）并关联推送至 `https://github.com/shiyiup/longyu.git`。

## [0.1.19] - 2026-12-03 19:35
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 修复页头中间三大工位菜单偏移问题（[workbench.css](src/styles/workbench.css)）：将 `.telemetry-bar` 升级为三列对称网格 `grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr)`，确保中间三工位导航栏在桌面视窗中绝对居中。
  2. 大幅精简活字印票台左侧控制台（[TicketPrinter.tsx](src/components/TicketPrinter.tsx)）：移除冗余的「盖印」按钮（默认永久加盖「龙御印信」）；将「拉杆重新印制」与「沿齿孔撕下并下载」合并为一排双键；底部邮箱与微信号坐标合并为单行直点芯片，取消多余「复制」字样按钮，点击任意坐标即刻复制并原位反馈。
  3. 重塑右侧热敏票据上下半圆齿孔与小剪刀滑轨撕票动效（[TicketPrinter.tsx](src/components/TicketPrinter.tsx)、[modules.css](src/styles/modules.css)、[ticketCanvas.ts](src/engines/ticketCanvas.ts)）：
     - 采用 CSS 透明半圆镂空遮罩（`mask-image`）精准还原上下各占一半的半圆齿孔边缘（上方与存根底边半圆咬合为一整排完整圆孔，下方呈现已撕断的一排半圆孔洞，导出的高清 PNG 亦同步改为上下半圆齿孔）；
     - 沿孔洞中轴虚线新增「小剪刀从左滑至最右」裁切动画（点击按钮自动匀速滑切，手撕拖动时实时跟随滑动），滑抵最右后触发脱落下载与自动续纸，并彻底移除生硬的撕开百分比数字。

## [0.1.18] - 2026-12-03 19:24
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 彻底固定顶部遥测导航栏：修复 `tokens.css` 中 `overflow-x: hidden` 导致粘性吸顶失效的问题（升级为 `overflow-x: clip`），并将 `.telemetry-bar` 设为 `position: fixed` 配 `--topbar-height` 主区顶距补偿，页面滚动时页头始终稳固停驻。
  2. 为顶部三大工位菜单（物理工作台 / 管理平衡仪 / 活字印票台）新增极轻盈克制的切换缓冲动效（[App.tsx](src/App.tsx) & [workbench.css](src/styles/workbench.css)）：`240ms` 方向感知淡入微滑，落定不残留 `transform`，消除硬切感且毫无视觉负担，切换时自动柔和复位顶部滚动。
  3. 全面优化活字印票台布局与交互（[TicketPrinter.tsx](src/components/TicketPrinter.tsx) & [modules.css](src/styles/modules.css)）：
     - 将「沿齿孔撕下 · 下载高清联名纪念票」按钮收拢至左侧控制台操作区，微调右侧版画高度，使左右两栏模块下边缘平衡齐平，消除原先下载按钮超界下垂问题；
     - 新增拟真「模拟手撕」物理交互：鼠标悬停票面浮现齿孔提示，按住向下拉扯可真实感受纸张拉力阻尼、倾斜力矩、齿孔裂口张开进度与脆响刻度音；未拉过阈值松手则弹性回弹复位，拉过临界线松手则与点击下载按钮共用同一撕断飞离、高清 PNG 保存与自动续纸闭环。

## [0.1.17] - 2026-12-03 19:21
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 精简首屏核心简介文案（[designerProfile.ts](src/data/designerProfile.ts)），去除冗余长句，提炼为干练直白的 40 余字导语。
  2. 放宽首屏文案展示区域宽度（[workbench.css](src/styles/workbench.css) 中 `.desk-hero-copy` 由 `560px` 拓宽至 `740px`，`.hero-desc` 设为 `max-width: 700px` 并启用 `text-wrap: pretty` 防孤字），彻底消除末尾单字掉行的松散排版问题。

## [0.1.16] - 2026-12-03 19:10
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 将全站工龄统计与对外表述由具体的「19 年 / 十九年」统一调整为更从容克制的 **「10 年+」**（个人独白处顺滑调整为「十余年」），覆盖 [designerProfile.ts](src/data/designerProfile.ts)、[ExperienceDrawer.tsx](src/components/ExperienceDrawer.tsx) 与 [knowledgeBase.ts](src/data/knowledgeBase.ts) 全部相关位置。

## [0.1.15] - 2026-12-03 19:09
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 补充审计 `D:\04aiwork` 商业与工程实战目录（29 个顶层项目）：严格剔除外部开源参考库（`xuyl-design-md`）、`docs` 需求附件里的第三方静态库（`vue.global.js`、`font-awesome`、参考网页 `*_files`）以及 `uiux/frontend/public/design-systems` 静态演示页后，实测净代码约 **93.5 万行**（未去静态演示页为 100.01 万行）。
  2. 合并 `D:\我的知识库\.AI实验室`（22.74 万行）与 `D:\04aiwork` 净代码后，全量实战产出达 **116.24 万行**（即便进一步去重多版历史迭代副本后仍稳定在 **~100 万行**）；现将全站 [designerProfile.ts](src/data/designerProfile.ts) 与 [ExperienceDrawer.tsx](src/components/ExperienceDrawer.tsx) 共 9 处数据统一升级为 **「100 万+」**。

## [0.1.14] - 2026-12-03 19:08
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 为个人经历特刊抽屉（[ExperienceDrawer.tsx](src/components/ExperienceDrawer.tsx) & [modules.css](src/styles/modules.css)）补全完整的「原路滑回退场」动效生命周期（`entering` → `open` → `settled` → `closing`）：无论是点击「收起」、点击遮罩空白、按 `ESC` 还是点击「前往印票台联络」，抽屉均先沿右侧来时路径柔和滑出、遮罩同步淡出，动画结束后再安全卸载，且在展开落定态（`is-settled`）自动卸除 `transform` 保持文字与 IP 立绘原生清晰度。

## [0.1.13] - 2026-12-03 19:03
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 对 `D:\我的知识库\.AI实验室` 全部 60 个目录（51 个含代码项目）进行精准代码量盘点：严格剔除 `node_modules`、打包产物、浏览器调试缓存（`_cdp4` / `_cdp5`）及第三方 Python/语音依赖（如 `asr`、`voice-deps`）后，实测净自研与 AI 协作代码量为 **227,438 行（22.74 万行，789 个代码文件）**。
  2. 将全站 [designerProfile.ts](src/data/designerProfile.ts) 与 [ExperienceDrawer.tsx](src/components/ExperienceDrawer.tsx) 中原有的 9 处「12 万行代码」旧统计文案统一更新为 **「22 万+ 行」**。

## [0.1.12] - 2026-12-03 19:02
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 排查并根治个人经历抽屉底部「前往印票台联络」主按钮文字变灰的设计系统违规问题：定位根因为旧样式 `.archive-footer span` 宽泛后代选择器覆盖了 `.btn-primary-stamp` 内部文字颜色与字号；现于 [tokens.css](src/styles/tokens.css) 补充四套主题统一的 `--on-accent`、`--surface-glass`、`--surface-stage` 语义令牌，在 [workbench.css](src/styles/workbench.css) 锁定 `.btn-primary-stamp` 及其子元素反白令牌，并彻底清除旧版宽泛标签选择器。
  2. 彻底重构个人经历侧边抽屉（[ExperienceDrawer.tsx](src/components/ExperienceDrawer.tsx) & [modules.css](src/styles/modules.css)）为「宽幕杂志跨页双栏 × 实体 IP 人物画报舞台」：
     - 左侧升级为摄影棚级 IP 立绘舞台，将手持瑞幸咖啡与佳能相机的全身贴纸立绘以 100% 高清锐利姿态置于 C 位，配瑞士坐标网格、校准圆环、联动超大年代水印、轻微鼠标视差、3 枚与咖啡/相机/贴纸动作呼应的互动工程引线锚点及底部展品说明铭牌，并支持一键「纯净画报」模式。
     - 右侧升级为高定瑞士人物志编排：固定杂志刊头 + 独立滚动正文 + 精密四栏工业数据标尺带 + 五章互动编年手风琴目录（点击任意章节或左侧 IP 锚点双向实时联动）+ 活字注记印章 + 严格遵从设计系统的固定联络底栏。

## [0.1.11] - 2026-12-03 18:52
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 在「AI 实验室」视口（[AiLabViewport.tsx](src/components/viewports/AiLabViewport.tsx)）每个项目右上角状态标签后方新增双外部链接入口按钮：**「预览 ↗」**（`demoUrl`）与 **「GitHub ↗」**（`repoUrl`）。
  2. 在 [knowledgeBase.ts](src/data/knowledgeBase.ts) 为全部 10 个实验室项目显式预留 `demoUrl` 与 `repoUrl` 配置口：未填地址时呈现优雅虚线预留态并在点击时给出中文轻提示；后续填入真实地址后按钮自动点亮并支持新标签页跳转。

## [0.1.10] - 2026-12-03 18:48
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 升级底部操控台「一键秩序归位」为双向把玩开关（`一键秩序归位` ↔ `一键灵感散落`）：点击归位后自动切换为「一键灵感散落」深色实体键，再次点击伴随新增的拟真散牌纸张音效 `playScatterWhoosh()`，将 5 张卡匣以每次不同的自然随机倾角、安全区错落高度与叠放层级重新散开；若玩家手动拖乱已归位的桌面，按钮亦会自动感应并切回「一键秩序归位」。
  2. 为「作品档案库」与「AI 实验室」视口注入方向感知的柔和渐进转场动效：向后或向前切换横向卡片时，左侧视觉画面与右侧图文复盘沿切换方向以错落节拍柔滑浮现（动画落定即释放 `transform`，兼顾高级观赏性与原生文字清晰度），作品多图缩略切页亦加入柔和淡入过渡，彻底消除生硬硬切感。

## [0.1.9] - 2026-12-03 18:27
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 修复首屏 5 张卡匣遮挡中央光学读卡槽的问题：在 `WorkspaceBoard.tsx` 中改为实时测量读卡槽真实底边坐标，确保 5 张卡匣严格排布在读卡槽底部下方 24px 以外的安全留白区，并同步提升工作台最小高度。
  2. 恢复首屏 5 张卡匣自然舒适的带角度扇形错落摆放姿态（退匣回弹与惯性静止均保留自然倾角），同时新增鼠标悬停自动丝滑回正 `0deg` 与微微上浮的清晰阅读体验。
  3. 彻底根治插卡后弹窗及全屏灯箱内文字与图片轻微模糊的问题：移除 `.inspector-shell` 与 `.global-lightbox-stage` 上常驻的 `will-change: transform, opacity`，改为仅在展开/退场动画期间临时启用；动画落定后（`is-settled`）彻底卸除内联 `transform` 与合成层缓存，并对高清作品预览图补充对比度优化渲染，使弹窗内文字与图像达到原生像素级清晰度。

## [0.1.8] - 2026-12-03 18:11
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 简化「作品档案库」与「AI 实验室」横向卡片列表交互：移除左右切换按钮与冗余滚动条，新增 `src/utils/scrollCenter.ts` 智能居中滚动算法——点击可视区边缘卡片自动平滑回正至中间，已在中间保持不动，首尾卡片自然贴边停靠。
  2. 精简首页 5 张大类卡匣顶部标题栏：左上角仅保留干练的序号标识（`DECK-01` 至 `DECK-05`），移除冗余副文案。
  3. 彻底修复首页 5 张卡片显示发虚模糊问题：静止与归位状态改为严格整数物理像素 `left/top` 定位与 `0deg` 正交停驻，移除常驻 `translate3d` 离屏光栅化与亚像素偏移；`ViewportModal` 展开落定后自动释放 `transform` 以保证弹窗文字清晰锐利。
  4. 新增全局级 Portal 看片灯箱组件 `src/components/ImageLightbox.tsx`：脱离弹窗 `transform` 与 `overflow: hidden` 裁切束缚，完整无裁剪展示高清原图，支持从原图位置放大与缩回的“来时路与去时路”共享形变动效，并严格隔离点击与 ESC 事件，确保点击空白处或按 ESC 逐层退回上一层视口而非直接退回工作台。

## [0.1.7] - 2026-12-03 16:48
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 修复首页五大卡匣拖动抖动问题：在 `WorkspaceBoard.tsx` 拖动会话中缓存容器与读卡舱矩形并引入指数平滑滤波倾角算法，同时消除无关状态重渲染与 `transform` 过渡冲突。
  2. 修复卡匣顶部标题栏挤压导致「插入视口」按钮换行的问题：左侧序号文字超出自动省略，右侧按钮锁定 `white-space: nowrap` 与 `flex-shrink: 0`。
  3. 升级弹窗视口容器 `ViewportModal.tsx` 布局：改为弹性定高结构，标题栏永久固定于顶部不被滚走，滚动条严格限定在正文内容区域内，并将关闭按钮文案精简为干练的「退匣」。
  4. 优化作品档案库 `PortfolioViewport.tsx`：顶部 10 个作品改为单行横向滑动胶片条并附左右快捷翻阅按钮；彻底移除与真实作品图构图不贴合的剖析叠加层，升级为纯净高清看片台与全屏灯箱。
  5. 升级 AI 实验室 `AiLabViewport.tsx` 与 `knowledgeBase.ts`：全面替换为本地 `.AI实验室` 中指定的 10 个真实项目（`03、09、13、19、23、28、30、32、44、48`），并全自动实景截取 10 张高清运行态封面图保存至 `public/media/lab/`。
  6. 清理不再使用的旧矢量剖析组件 `src/components/ArtworkPoster.tsx`。

## [0.1.6] - 2026-12-03 16:09
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 统一全站中英文混排字体栈（[tokens.css](src/styles/tokens.css)）：保留原有英文/数字工业无衬线与等宽字体，在 `--font-mono` 中补充与页面一致的中文黑体回退栈，解决等宽混排区域中文回退为系统默认宋体、小字发虚与风格割裂的问题。
  2. 同步将 [PortalCoverArt.tsx](src/components/PortalCoverArt.tsx)、[ArtworkPoster.tsx](src/components/ArtworkPoster.tsx) 中的矢量内嵌文字字体及 [ticketCanvas.ts](src/engines/ticketCanvas.ts) 离屏画布字体统一至同一中英混排字体栈。
  3. 将工牌页眉、读卡舱副标、卡匣编号与右下角计数标签字号由 `10px` 微调至 `11px`，提升小字清晰度。

## [0.1.5] - 2026-12-03 16:07
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 从旧个人站 282 个项目中克制精选 10 个不同行业、领域与媒介类型的代表作品（信用门户、AI 治理应用、公卫大屏、民生移动端、产业招商看板、企业设计系统、品牌 VI、教育印刷折页、线下展陈展板、海洋生态演示视觉），迁移高清作品图至 `public/media/portfolio/`，升级 `PortfolioViewport` 支持真实高清多图画廊、全屏原图灯箱与学科剖析层切片叠加对比。
  2. 新增模块化数据层 `src/data/knowledgeBase.ts` 与 `src/data/realNotesData.ts`，真实迁移旧站 8 组亲测 AI 工具（含官方可点击外链）、提示词黄金公式与默会知识等技能方法沉淀、真实 AI 实验室落地项目（含 7 小时建站 `aidesignlab.cc` 与 12 万行 AI 编码实践），以及 6 篇完整原创设计/AI 笔记。
  3. 精简提炼 2007–2026 十九年真实个人经历与 4 组实干数据铭牌，并将原站个人 IP 全身照（手持咖啡与相机、全身贴满标签）迁移至 `public/media/ip-longyu-coffee-camera.png`，融作「个人经历档案抽屉」侧边栏底层背景，配备磨砂可读遮罩与趣味「看背后 IP」透视开关。
  4. 新增迁移与融合方案文档 [20261203-003-旧站真实数据精选迁移与个人IP融合方案.md](docs/20261203-003-旧站真实数据精选迁移与个人IP融合方案.md)。

## [0.1.4] - 2026-12-03 15:49
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 全面重绘龙御（LongYu）个人品牌矢量图形标识 [favicon.svg](public/favicon.svg) 与 [BrandMark.tsx](src/components/BrandMark.tsx)：摒弃细线描边拼字方式，改用三枚严格等宽对齐的实心几何体块与平行负形切缝，构建「L 秩序建筑底座 × Y 折笔立柱 × 朱砂专色龙翼切块」块面印章。
  2. 优化顶栏标识悬停动效，悬停时右上朱砂几何飞翼呈现细微向右上跃动微交互。

## [0.1.3] - 2026-12-03 15:41
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 落地「方案一：几何连字印 · L/Y 龙角点睛」专属个人品牌图形标识，新增纯矢量浏览器标签图标 `public/favicon.svg` 并在 `index.html` 中完成挂载。
  2. 新增可复用主题自适应图形组件 `src/components/BrandMark.tsx`，替换网站顶栏左上角原文字方框铭牌，支持随四套视觉模态自动反色适配及悬停朱砂点睛微动效。

## [0.1.2] - 2026-12-03 15:40
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 重构全站顶层信息架构为“一匣一世界”多维入口体系：精简顶栏导航回归「物理工作台 / 管理平衡仪 / 活字印票台」三工位，将首页桌面卡片升级为五大核心大类实体卡匣（作品档案库、AI 实验室、AI 工具 & Skill 开源库、设计与 AI 笔记、商业咨询与方法论）。
  2. 为五大入口卡匣绘制专属原创矢量封面组件 `PortalCoverArt`，并在中央读卡舱增加实时识别拖入卡匣名称与对应视口名称的动态反馈。
  3. 抽象通用 FLIP 共享位置放大与退片容器 `ViewportModal`，拆建五套视觉与交互规则完全独立的异构视口组件：`PortfolioViewport`（多作品胶片切换与学科剖析馆）、`AiLabViewport`（暗夜 Web Coding 实验发射台与外链预留位）、`SkillVaultViewport`（开源 Skill 技能命令行仓库与提示词拼装台）、`NotesReaderViewport`（双栏印刷季刊阅览室）、`AdvisoryViewport`（商业共创蓝图）。
  4. 移除已被替代的平铺页面组件 `AiNotesHub.tsx` 与旧版单一作品弹窗 `OpticalInspector.tsx`，拆分专属样式文件 `src/styles/viewports.css`，新增架构文档 [20261203-002-物理桌面多维大类入口与异构视口架构重构方案.md](docs/20261203-002-物理桌面多维大类入口与异构视口架构重构方案.md)。

## [0.1.2] - 2026-12-03 15:40
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 重构全站顶层信息架构为“一匣一世界”多维入口体系：精简顶栏导航回归「物理工作台 / 管理平衡仪 / 活字印票台」三工位，将首页桌面卡片升级为五大核心大类实体卡匣（作品档案库、AI 实验室、AI 工具 & Skill 开源库、设计与 AI 笔记、商业咨询与方法论）。
  2. 为五大入口卡匣绘制专属原创矢量封面组件 `PortalCoverArt`，并在中央读卡舱增加实时识别拖入卡匣名称与对应视口名称的动态反馈。
  3. 抽象通用 FLIP 共享位置放大与退片容器 `ViewportModal`，拆建五套视觉与交互规则完全独立的异构视口组件：`PortfolioViewport`（多作品胶片切换与学科剖析馆）、`AiLabViewport`（暗夜 Web Coding 实验发射台与外链预留位）、`SkillVaultViewport`（开源 Skill 技能命令行仓库与提示词拼装台）、`NotesReaderViewport`（双栏印刷季刊阅览室）、`AdvisoryViewport`（商业共创蓝图）。
  4. 移除已被替代的平铺页面组件 `AiNotesHub.tsx` 与旧版单一作品弹窗 `OpticalInspector.tsx`，拆分专属样式文件 `src/styles/viewports.css`，新增架构文档 [20261203-002-物理桌面多维大类入口与异构视口架构重构方案.md](docs/20261203-002-物理桌面多维大类入口与异构视口架构重构方案.md)。

## [0.1.1] - 2026-12-03 01:02
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 升级活字热敏纪念票印制机：重塑金属热敏出纸机头、实体出纸狭缝与金属锯齿刀口，让纪念票存根纸尾与出纸口无缝交接；为票面上下边缘及高清导出画布增添易撕圆形小孔洞；新增拟真纸张撕裂音效，点击下载时触发“沿孔洞斜向撕断脱离 → 导出高清图片 → 自动续纸”完整物理动效。
  2. 修复管理平衡仪垂直推子与刻度背景未对齐的问题：以自研线性坐标精密推子组件 `PrecisionFader` 替代旋转原生滑块，实现刻度线、凹槽与推子帽中心线像素级严丝合缝对齐。
  3. 重新设计优化管理平衡仪「总资源预算荷载」仪表：增加四色动态构成能量比例条、24 格绿/琥珀/红分段式工业 LED 电平指示条以及实时余量状态提示。
  4. 弱化全站“设计总监”职级头衔表述，突出十年视觉与界面实干经验、一线带队管理与 AI 编程创造者身份。
  5. 新增第四工位「AI 工具与笔记」（`AiNotesHub`），整合自研反模板视觉约束工具、可拼装提示词配方台及 AI 设计与编程实战笔记专栏。
  6. 在物理工作台右下角与全息工牌背面低调植入不起眼的「2015–2026 个人经历档案」入口，点击可滑出右侧时间轴实干履历抽屉（`ExperienceDrawer`）。
  7. 拆分新增模块样式至独立文件 `src/styles/modules.css` 以控制单文件体积，并新增设计方案文档 [20261203-001-热敏撕票动效管理仪重构与AI工具笔记策划方案.md](docs/20261203-001-热敏撕票动效管理仪重构与AI工具笔记策划方案.md)。

## [0.0.2] - 2026-12-02 18:08
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 更新真实商务联系方式（微信 `ItsLongYu`、邮箱 `longyu2037@agent.qq.com`），全面同步至印票台与高清纪念票导出画布。
  2. 深度融合「近一年 AI 氛围编程（打通设计、产品与前端开发）」全栈创造者身份，升级全息工牌、设计宣言、咨询服务矩阵与管理沙盘诊断体系，并新增专属作品样张 `LY-05 灵感引擎`。
  3. 全面重塑中央光学检视槽为嵌入式 CNC 金属精密光学检视舱，加入金属机壳、四角螺钉、三色微型状态灯、深凹磨砂透光暗槽、微米刻度尺与收缩对焦准星。
  4. 实现两段式物理入槽与 FLIP 共享位置放大展开动效：支持拖拽吸附锁定后放大展开，以及点击「送入检视」卡片先自动滑入检视舱摆正锁定、再从槽位无缝放大成弹窗，关闭退片时缩回并弹回桌面原位。
  5. 为六大不同学科作品定制专属光学剖析视图（印刷分版刀版 / B端红线令牌 / 字体九宫锚点 / 交互热区缓动曲线 / AI 意图与代码骨架 / 组织协作拓扑），彻底替代单一网格线框。
  6. 新增设计升级文档 [20261202-002-光学检视与AI创造者身份升级方案.md](docs/20261202-002-光学检视与AI创造者身份升级方案.md)。

## [0.0.1] - 2026-12-02 17:24
- **变更人**：UIUX-Xuyl
- **变更内容**：
  1. 初始化「龙御（LongYu）· 秩序工坊」设计师个人站前端工程，定位个人品牌与行业影响力展示、高端设计咨询与商业合作。
  2. 新增架构与交互设计方案文档 [20261202-001-龙御个人站架构与交互设计方案.md](docs/20261202-001-龙御个人站架构与交互设计方案.md)。
  3. 构建四套可实时拧动切换的视觉设计系统（瑞士秩序、暗房蓝图、实验套色、极简骨架）及动态曲率、网格显影令牌系统。
  4. 开发零外部依赖的原生实时音频合成引擎，模拟旋钮刻度、工业拨片、纸张轻触、卡扣锁止、弹簧归位、朱砂盖章与热敏出纸机械声效。
  5. 实现五大核心可亲手把玩模块：可拖拽抛甩物理工作台与 3D 翻转全息工牌、带结构线框对比拉杆与专色油墨吸管的光学检视槽、可开关的职业之眼网格透视镜、资源守恒物理联动管理平衡沙盘、以及支持朱砂盖章与高清图片导出的活字热敏纪念票印制机。
  6. 抽离独立中文数据配置文件，支持后续零门槛替换真实作品案例、个人宣言与商务联系方式。
