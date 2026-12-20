# 设计文档入口

本站现有设计的统一规范与页面契约，不另换视觉体系。当前验收入口与历史交付证据分别维护。

## 阅读顺序与职责

| 文档 | 职责 |
| --- | --- |
| [PRODUCT.md](../../PRODUCT.md) | 用户、产品能力与内容边界 |
| [DESIGN.md](../../DESIGN.md) | 全站视觉、控件、主题、排印、布局与动效标准 |
| 本文件 | 页面流程、实现入口与验收要求 |
| [控件标准](controls/README.md) | 共享控件用途及获准例外 |
| [OpenDesign 迁移规则](open-design/rules.md) | 来源依据与本站适配；source 只读 |
| [前端 Agent 指引](../../apps/web/AGENTS.md) | 修改和验证代码的操作要求 |
| [当前验收索引](execution/README.md) | 当前启动与检查入口、适用范围和待验证覆盖 |

回溯交付结果时读 [执行历史](execution/history.md)；回溯本入口原有的2026-09页面调整与核对记录时读 [设计历史](execution/design-history.md)。`execution/` 内专项文档按各自的现行契约／历史标记阅读；`redesign-v2/`、`emil-design-eng/` 及历史 review 图像只记录当时交付结果。历史证据不能覆盖现行规范，也不能证明当前版本已通过验收。

## 页面契约

### 首页 `/`

- Lifeline 风格的稀疏单色横向时间轴；作品按 date 升序，同日保持注册顺序，日期只显示日期值，不追加“收录”等日期性质标签。
- 时间轴起点与页头头像图像左边缘对齐，宽屏随1440px页头容器居中，窄屏跟随页头留白。
- 日期在细轨上方，名称、用途与真实预览在下方；每个作品一个链接。末尾只留“未完待续”，不恢复站牌、LED、轴标签、图例或额外关于／许可说明。
- 布局参考预览为八本分类书，随机逐本抽取展示封面；灵感集预览为真实动态媒体；个人网站预览保留小票打印与网站画面。
- 设计工程工具预览为四个带 favicon 的工具格；可见且前台时按顺序短暂切换为外链箭头，离屏、后台或减少动态效果时静止。
- 首页时间轴可保留像素漫步者：仅在可见、前台且未启用减少动态效果时，先用1秒从时间轴线下爬出并淡入，站稳后用2秒将整个身体水平镜像向左、再翻回右侧张望，随后沿横线走到日期下方上跳顶动日期，落回横线后继续到下一日期；路线随实际作品数量延长，始终走到“未完待续”节点；到达后停步，在2秒内整身向左翻、再翻回右侧，隐藏前最终转向时间轴内侧（左侧），然后用2秒向下收回并淡出，身体在线处裁切；离屏暂停并从原进度恢复，一次性完成整条路线后退出，再次进入首页才重播，以两帧步态推进，不作为全站背景装饰扩散。
- 首页不显示“年份 — 持续更新”及“拖动或沿时间浏览”提示，保留时间轴留白；底部右侧提供无常态外框的轻量箭头按钮，无作品名称、文字提示或位置条。
- 水平滚动与拖动浏览；超过 6px 后判定拖动并抑制误点，仅溢出时显示上一项／下一项按钮，首末端禁用；按钮移动一列，时间轴区域方向键即时移动一列。
- 进入站内作品时名称衔接到内页页头；返回时原页面先退场，再反向衔接到首页。原生新标签、复制链接与预取行为保留。
- AI 问答预览以8秒循环呈现提问、短暂等待、数据卡片、完成率图表和追问入口；仅可见且前台播放，离屏／后台暂停，键盘与减少动态效果显示完整静态结果。预览沿用内置试用样本，不调用模型，不嵌套交互控件；整件作品仍是一个原生入口。
- 工程护照预览以8秒循环在切割垫上呈现封面扫光、3D 翻开档案页与 MRZ 扫描、再翻至项目签证与盖章、最后合拢回封面；仅可见且前台播放，离屏／后台暂停，键盘与减少动态效果显示静态封面。预览仅动画 transform/opacity，不嵌套交互控件。
- 首页顶部采用随主题变化的中性灰数字／符号雨，与视口等宽的自适应画布，仅底部渐隐，左右铺满，鼠标附近局部提亮；仅首页显示，不占布局、不接收点击，后台、离屏、键盘和减少动态效果时静止。
- 页头头像为点击触发的太极彩蛋，支持 Esc 收起；不阻塞作品链接。

实现：[home-view.tsx](../../apps/web/components/home-view.tsx)、[home-previews.tsx](../../apps/web/components/home-previews.tsx)、[workspace-shell.tsx](../../apps/web/components/workspace-shell.tsx)、[site-receipt-preview.tsx](../../apps/web/components/site-receipt-preview.tsx)、[builder-passport-preview.tsx](../../apps/web/components/builder-passport-preview.tsx)、[taichi-avatar.tsx](../../apps/web/components/taichi-avatar.tsx)。

### 布局参考 `/products/layout-compositions`

- 分类入口是八本实体书脊，不是旧图鉴网格。支持即时搜索；保留分类书籍与既有theme链接筛选。
- URL使用theme、cat、page；主题图鉴列表可选作品进入对应分类并定位跨页。空分类禁用，缺图条目仍可浏览；q保留搜索关键词。
- 点击从实际书脊抽出、展示封面、对齐并翻开画册；直达地址不重播抽书。序列期间抑制重复打开和翻页。
- 画册每个真实图鉴占一页；双页显示，单次翻动一个跨页；方向键、触摸横滑可用。图片保持比例，点击放大即为详情阅读，不另加“查看详情”跳转。
- 翻页文字按钮位于各书页页脚：左页“上一页”、右页“下一页”，每张实际书页下方居中显示独立页码；结束空页不编号，不在书外重复展示总页码；标题旁可通过原生页码目录直接定位图鉴。
- 指针点击页头返回时先合册退场再回书架；Esc及减少动态效果即时返回。站内开册记录一级历史；页头返回与浏览器后退均恢复书脊焦点和书架滚动，不留下重复书架记录；关闭放大回到当前书页。

实现：[layout-bookshelf.tsx](../../apps/web/components/layout-bookshelf.tsx)、[book-opening.tsx](../../apps/web/components/book-opening.tsx)。

### 灵感集 `/products/muse`

- 恢复最初的静态作品网格，分类为中文下划线标签，数量集中在结果区；支持搜索，无放映机、旋钮或放映台。
- 首批24件，接近末端自动追加；图片与视频共存，视频可视时静音动态预览、离屏暂停。
- 每件作品是原生链接，进入 `/products/muse/[slug]` 详情；进入详情与相邻导航同制成对过渡，原页先退场再由详情自右接续，键盘与减少动态效果即时；分类及浏览上下文随链接传递，返回恢复分类、已加载数量、位置与焦点。
- 作品详情通过原生链接进入；q保留搜索关键词，post参数不再触发跳转。

实现：[plate-wall.tsx](../../apps/web/components/plate-wall.tsx)、[category-tabs.tsx](../../apps/web/components/category-tabs.tsx)、[muse-catalog.ts](../../apps/web/lib/muse-catalog.ts)。

### 灵感详情 `/products/muse/[slug]`

恢复标题、作者、中文分类、原作入口、媒体和实际说明；视频使用原生控制，图片可点击放大，多媒体可切换。相邻作品沿进入时的筛选范围，返回灵感集保留浏览现场。

实现：[inspora-media-carousel.tsx](../../apps/web/components/inspora-media-carousel.tsx)、[browse-navigation.tsx](../../apps/web/components/browse-navigation.tsx)。

### 设计工程工具 `/products/design-engineer-tools`

- 第三个作品；按中文分类平铺展示同步后的工具目录，不设分类导航或搜索，所有工具以新标签页打开原始地址。
- 同步时把每项工具的 favicon 写入本站 public，常态显示图标，悬停或键盘聚焦切换为外链箭头。
- 每个分类使用与网格间距对齐的浅色线框，分类内部不再额外分隔；首页预览复用四个跨分类的 favicon 工具格。
- 不搬运目标工具网站内容；同步失败保留上一次成功目录。

实现：[工具页](../../apps/web/src/routes/products/design-engineer-tools.tsx)、[页面样式](../../apps/web/src/routes/products/design-engineer-tools.module.css)、[sync.ts](../../packages/design-engineer-tools/scripts/sync.ts)。

### AI Coding 词典 `/products/ai-coding-dictionary`

- 从首页作品入口进入后，在全屏 iframe 中加载本地保存的原版图谱，标题回退导航叠放在画布左上角；原版负责知识网渲染、动效、镜头、收起式搜索和选择，本站不重建图谱。跳过 loading 开场，背景与前景跟随主题，字体采用 Albert Sans。节点放大约 15%，七个章节使用固定低饱和浅色；选中圆点、纸色间隔和粗外圈置顶。保留原版放射排布，碰撞节点沿原方向向外错开，为名称留出空间；保留标签渲染修正，不强制节点进入固定可视区。配色切换、声音控件和音频初始化已移除。
- 详情采用 Impeccable 阅读面。`bridge.js` 创建原生 aside，`detail.css` 提供桌面右侧与小屏底部布局；标题、关闭及相邻导航常驻，正文独立滚动。中英释义和逐段对应的完整中英正文同屏，中文概述单独保留但不代替全文翻译；双语表格使用语义 table。内容定位只滚动阅读区；关联术语默认收起为一行，展开后按章节显示紧凑原生链接，相邻词条显示完整名称。旧详情组件不挂载，分享与 Copy Markdown 控件移除。
- 词条和搜索状态同步到本站 URL 的 `term`、`q`，保留原生链接、修饰键新标签和浏览器历史；关联词条不在当前搜索结果内时清除搜索以显示目标节点。关闭与 Esc 清除选中状态并将焦点返回搜索入口。返回作品统一使用共享页头的标题导航，不另放图谱内返回按钮。
- 详情范围见 [详情阅读区契约](execution/ai-coding-dictionary-detail.md)；全文翻译与关联区的历史检查及截图见 [历史验收记录](execution/evidence/dictionary-full-translation-qa.md)。此前的 [CDP 记录](execution/ai-coding-dictionary-cdp.md) 只证明旧版摘要阅读面与原图谱行为。

- 首页缩略预览按可见性复用原版图谱动画与连线，离屏释放资源；普通首页入口每次创建新的图谱实例，重置上次搜索、选中与镜头状态。

实现：[dictionary-map.tsx](../../apps/web/components/dictionary-map.tsx)、[bridge.js](../../packages/ai-coding-dictionary/runtime/bridge.js)、[detail.css](../../packages/ai-coding-dictionary/runtime/detail.css)。上游快照与增量同步脚本已退役；后续更新需重新捕获上游并重建运行资源。

### AI 问答 `/products/ai-chat`

见 [AI 问答 `/products/ai-chat`](products/ai-chat.md#ai-问答-productsai-chat)。

### 文字游乐场 `/products/word-arcade`

- 第七个作品，首页时间轴提供自动打砖块动态预览（离屏／后台暂停，键盘／减少动态效果静止）；内页沿用共享标题返回与主题切换。
- 五款游戏直接选择，也可刷新轮换；每轮不重复抽取五款，轮次边界不连续重复。可选会话存储不可用时仍可正常游玩。
- 仅大标题的文字／数字参与碰撞、射击、收集或越障，首关8个目标；标点不计入目标，不显示说明性副标题。HUD明确显示剩余字数，蛇的奖励字母不推进过关。打砖块、文字射击与飞字打靶每次命中10分；贪吃蛇收集文字增长；跑酷按距离和越障得分，过关保留累计分数、提高速度并更换标题。
- 主动点击或 Enter 开始，鼠标／触摸定位，方向键辅助操作，空格跳跃／射击，Esc 暂停。暂停／重来有显式按钮；扣命可继续，结束可再来一局，过关可继续下一关。
- 失焦、后台、布局缩放暂停；切换游戏与返回释放旧循环。减少动态效果关闭装饰运动，主动游戏仍可运行。

实现：[word-arcade.tsx](../../apps/web/components/word-arcade.tsx)、[word-arcade-draw.ts](../../apps/web/components/word-arcade-draw.ts)、[game.ts](../../packages/word-arcade/src/game.ts)。验证与限制见 [文字游乐场验收](execution/word-arcade.md)。

### 个人网站 `/products/personal-sites`

页头返回作品时间轴，正文保留两段静态介绍、唯一“打开网站”主按钮与真实宣传片。无龙卷风、逐字显现或其他文字入场逻辑。宣传片可视静音循环，点击或空格／Enter 切换播放，悬停、聚焦或暂停时显示播放提示，失败可重试；外链在新标签打开。首页的小票预览与这里的介绍文字是不同组件。

实现：[介绍页](../../apps/web/src/routes/products/personal-sites.tsx)、[site-showcase-media.tsx](../../apps/web/components/site-showcase-media.tsx)。

### 灯箱与恢复状态

灯箱为局部暗房：背景 inert 与滚动锁、焦点约束、常驻关闭、Esc 和触发点焦点回归。高清等待使用缩略图兜底，失败可重试；组内翻图同步标题与计数。方向键不能抢占输入与视频原生操作。

404 提供清晰首页出口；页面错误提供重新加载和所属集合返回，不改变查询；媒体失败提供具体恢复动作。禁止原始 JSON、同步信息、内部文件字段或空信息占位。

## 修改后的验收要求

性能约束：灵感集和布局画册在服务器输出当前筛选首屏，媒体不能等客户端脚本才出现。灵感网格链接在悬停或键盘聚焦后预取；视频保留可视自动播放，远离视口的装饰性预览可释放并重载，原生／手动播放器保留播放位置。本地媒体 URL 使用部署提交号作为版本（Vercel 自动提供；其他部署可设置 `MEDIA_VERSION` 为40位提交号），只有带版本号的地址使用长期缓存。当前检查入口、生产预览方式和覆盖缺口统一见 [验收索引](execution/README.md)。首页性能可使用现有 [home-performance.browser.mjs](../../scripts/design-checks/home-performance.browser.mjs)；灵感性能与布局首屏的既有检查尚需按当前页面契约核验或适配，首页检查不替代这两项覆盖。

本节是要求，不是所有现有代码已达标的声明。

1. 对照修改范围运行类型检查、相关文件 lint、适用的已有测试；涉及路由或页面渲染时执行生产构建。
2. 使用 Playwright、CDP 或当前环境可用的浏览器工具检查 1280 / 1440px 桌面、双主题、键盘、减少动态效果；小屏检查现有布局与操作是否被裁切。现有回归子集执行 `pnpm check:browser`，准备及覆盖边界见验收索引。
3. 改集合或详情时验证分类／主题 → 专注／画册 → 相邻浏览 → 返回现场；改媒体时验证等待、失败、暂停、放大、Esc 与焦点回归。
4. 改动效时同时列出进入和退出入口，按 DESIGN.md 的成对动效规则及状态矩阵验收；从 [当前验收索引](execution/README.md)选择适用的回退与动效检查，并记录未覆盖的入口。分别记录行为存在、状态正确、视觉连续三个门槛；站内返回与浏览器原生后退单独记录，缺少视觉证据时不得标为全部通过。
5. 报告实际检查范围与限制，不把共享模板数量写成逐页视觉验收数量。


历史功能结果、旧脚本名称与尚未完成的视觉核对见 [设计历史](execution/design-history.md)；这些记录不构成当前检查结果。
