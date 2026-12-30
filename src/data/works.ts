export type CategorySlug = "product" | "game" | "aigc" | "photo" | "visual";

export type Project = {
  slug: string;
  title: string;
  en: string;
  category: CategorySlug;
  year: string;
  kind: string;
  summary: string;
  description: string;
  role: string[];
  facts: string[];
  cover: string;
  images: string[];
  accent: string;
  featured?: boolean;
};

export type Category = {
  slug: CategorySlug;
  index: string;
  title: string;
  en: string;
  description: string;
  cover: string;
  tone: "light" | "dark";
  art: "ember" | "aurora" | "dusk" | "glacier" | "verdant" | "none";
};

export const categories: Category[] = [
  {
    slug: "product",
    index: "01",
    title: "产品与体验",
    en: "Product & Experience",
    description:
      "从语义、结构与界面出发，把模糊的想法收拢成可被使用的物件。",
    cover: "/works/moondial_detail.jpg",
    tone: "light",
    art: "ember",
  },
  {
    slug: "game",
    index: "02",
    title: "游戏与三维",
    en: "Game & 3D",
    description:
      "在 UE5 与生成式三维工具之间，搭建世界、资产与镜头。",
    cover: "/works/vr_hero.jpg",
    tone: "dark",
    art: "ember",
  },
  {
    slug: "aigc",
    index: "03",
    title: "AIGC 视觉",
    en: "Generative Image",
    description:
      "把生成模型放进真实的设计流程，而不是停在一次性的惊奇。",
    cover: "/works/dongfang_moon.jpg",
    tone: "dark",
    art: "dusk",
  },
  {
    slug: "photo",
    index: "04",
    title: "摄影",
    en: "Photography",
    description:
      "在行走、光线与人的停顿之间，收集看得更慢的瞬间。",
    cover: "/works/portrait_blue_01.jpg",
    tone: "light",
    art: "glacier",
  },
  {
    slug: "visual",
    index: "05",
    title: "视觉与新媒体",
    en: "Visual & New Media",
    description:
      "让信息被看见：海报、字标、动态图形与持续更新的内容。",
    cover: "/works/motion_kai.jpg",
    tone: "light",
    art: "aurora",
  },
];

export const projects: Project[] = [
  {
    slug: "moondial",
    title: "蚀影·月晷",
    en: "Eclipse MoonDial",
    category: "product",
    year: "2025",
    kind: "产品设计 / 产品语义",
    summary: "以月相盈亏为语义的壁灯，把时间转译成光。",
    description:
      "月相不只是图案，而是可被感知的时间。用遮光片与月盘的相对位置形成盈亏，让夜间照明同时成为节律提示。外圈为哑光白机身，内部为金箔质感月盘，黑色遮光片与 1–2mm 阴影缝共同构成“月食”的轮廓。",
    role: ["概念构思", "造型推演", "结构分层", "场景渲染"],
    facts: ["Ø220mm", "环形 LED", "遮光片 / 月盘 / 机身环"],
    cover: "/works/moondial_scene.jpg",
    images: [
      "/works/moondial_scene.jpg",
      "/works/moondial_detail.jpg",
      "/works/moondial_phase.png",
      "/works/moondial_sketch.jpg",
    ],
    accent: "#b07a3c",
    featured: true,
  },
  {
    slug: "safesight",
    title: "观域 SafeSight",
    en: "SafeSight",
    category: "product",
    year: "2025",
    kind: "产品概念 / HUD 智能护目镜",
    summary: "为高风险现场设计的 HUD 智能护目镜，把防护与环境信息放进同一视野。",
    description:
      "面向建筑、化工、实验室等场景。将气体传感、双风扇除雾、ITO 加热与模块化电池整合到护目镜结构，HUD 只保留必要信息，降低佩戴者的认知负担。设计不追求功能堆叠，而是让防护在视野里保持安静。",
    role: ["场景研究", "功能定义", "结构标注", "佩戴场景"],
    facts: ["HUD 显示", "双风扇 + ITO", "模块化电池"],
    cover: "/works/safesight_hero.jpg",
    images: [
      "/works/safesight_hero.jpg",
      "/works/safesight_annotated.jpg",
      "/works/safesight_sketch.jpg",
      "/works/safesight_kit.jpg",
      "/works/safesight_worn.jpg",
    ],
    accent: "#3e8b96",
    featured: true,
  },
  {
    slug: "somna",
    title: "眠序 SomnaRhythm",
    en: "SomnaRhythm",
    category: "product",
    year: "2026",
    kind: "产品与 UX/UI",
    summary: "头戴式睡眠监测仪与 App，围绕“监测—引导—反馈”构建睡眠体验。",
    description:
      "从睡眠困扰的访谈与问卷出发，将夜间监测、4-7-8 呼吸引导和晨间报告组织成一条低干扰的体验路径。产品采用柔性头带与三组低饱和配色，界面以柔和的冷色区分阶段，让数据在合适的时间出现。",
    role: ["用户研究", "产品造型", "UI 设计", "交互原型"],
    facts: ["4 屏界面", "3 款配色", "监测 + 引导 + 报告"],
    cover: "/works/somna_product.jpg",
    images: [
      "/works/somna_ui.png",
      "/works/somna_trio.jpg",
      "/works/somna_product.jpg",
      "/works/somna_exploded.jpg",
    ],
    accent: "#6f6aad",
    featured: true,
  },
  {
    slug: "artificial-eden",
    title: "人工伊甸",
    en: "Artificial Eden",
    category: "game",
    year: "2026",
    kind: "UE5 / VR / 游戏场景",
    summary: "以《尼尔：机械纪元》为视觉参考，在 UE5 中搭建一段“废墟之上的诗意”。",
    description:
      "围绕废弃的游乐园与机械生命体展开。使用 Tripo3D 生成并筛选资产，在 UE5 中用 Nanite 与 Lumen 完成场景搭建，加入 Blueprint 交互和 Sequencer 镜头，最终导出 6 秒宣传片。项目同时作为 Tripo3D 第三季 3D 渲染挑战赛参赛作品。",
    role: ["场景设定", "AIGC 资产", "UE5 场景", "Sequencer PV"],
    facts: ["UE5", "Tripo3D", "6 秒 PV"],
    cover: "/works/vr_hero.jpg",
    images: [
      "/works/vr_hero.jpg",
      "/works/vr_cast.jpg",
      "/works/vr_wide.jpg",
      "/works/concept_mecha.jpg",
    ],
    accent: "#b26b43",
    featured: true,
  },
  {
    slug: "asset-studies",
    title: "角色与载具研究",
    en: "Asset Studies",
    category: "game",
    year: "2026",
    kind: "3D 资产 / Tripo3D",
    summary: "在生成式三维工具里，练习把“好看的图”变成可用的资产。",
    description:
      "从角色、武器到飞行器，比较不同参考图对生成结果的影响，筛选结构清晰、适合继续布尔与拓扑的模型。关注轮廓可读性、材质分区和后续 UE5 导入的可行性，而不是只追求一次生成的好看。",
    role: ["参考图整理", "3D 生成", "筛选与修整", "场景测试"],
    facts: ["Tripo3D", "角色 / 载具", "UE5 导入"],
    cover: "/works/asset_2b.jpg",
    images: [
      "/works/asset_2b.jpg",
      "/works/asset_9s.jpg",
      "/works/concept_mecha.jpg",
    ],
    accent: "#5f7186",
  },
  {
    slug: "horizon",
    title: "临-Horizon",
    en: "Horizon",
    category: "aigc",
    year: "2025",
    kind: "AIGC 视觉 / 海报",
    summary: "第一届“北极星”职工创新（AI 应用）大赛三等奖作品。",
    description:
      "围绕“未来制造·人机交接”的命题，用一只人类的手与机械手握住的火炬，讨论技术传承。以 15 轮关键问答推进叙事与视觉迭代，主视觉由 ChatGPT / DALL·E 生成，再用 Python 与 Pillow 完成排版和字标，最终输出 3508×4961 的印刷尺寸。",
    role: ["概念提案", "提示词迭代", "主视觉生成", "版式与字标"],
    facts: ["3508×4961", "15 轮迭代", "A3 印刷"],
    cover: "/works/horizon.jpg",
    images: ["/works/horizon.jpg"],
    accent: "#277078",
    featured: true,
  },
  {
    slug: "dongfang",
    title: "东方绮梦录",
    en: "Oriental Reverie",
    category: "aigc",
    year: "2026",
    kind: "AIGC 短片 / 非物质文化遗产",
    summary: "以火老虎、打铁花与火壶为线索，构成一部中式奇幻短片。",
    description:
      "把三项与火有关的非遗放进一个连续的梦境：月下云海、火虎夜行、打铁花与火壶仪式。使用首尾帧控制镜头衔接，在生成工具中保持角色、服装与色调的一致性，再进入图生视频完成分镜。",
    role: ["故事设定", "视觉风格", "首尾帧", "分镜生成"],
    facts: ["国风奇幻", "非遗", "首尾帧"],
    cover: "/works/dongfang_tiger.jpg",
    images: [
      "/works/dongfang_moon.jpg",
      "/works/dongfang_tiger.jpg",
      "/works/dongfang_fire.jpg",
    ],
    accent: "#b24c2e",
  },
  {
    slug: "plastic",
    title: "别让塑料 长成触须",
    en: "Plastic Tentacles",
    category: "aigc",
    year: "2025",
    kind: "公益海报 / 视觉设计",
    summary: "把塑料袋变成水母，让“塑料污染”以更安静的方式被看见。",
    description:
      "用白色塑料袋包裹出半透明的水母形态，置于大面积留白中；标题与分类图标保持克制的黑白色，让环保信息先被感知，再被阅读。",
    role: ["概念", "主视觉", "版式", "图标系统"],
    facts: ["公益海报", "水母意象", "垃圾分类"],
    cover: "/works/poster_plastic.jpg",
    images: ["/works/poster_plastic.jpg"],
    accent: "#4f9eaa",
  },
  {
    slug: "build-art",
    title: "建设主艺",
    en: "Jian She Zhu Yi",
    category: "visual",
    year: "2026",
    kind: "新媒体运营 / 内容视觉",
    summary: "把学院公众号做成一份持续更新的视觉刊物。",
    description:
      "作为艺术设计学院融媒体中心主任，统筹“建设主艺”的内容与视觉。2026 年度完成 370 篇推文、64 条视频，关注者 4,517，阅读量 8.8 万；秋季学期支持 57 场活动、3,577 张照片与 889 段素材。推进公众号从“拾艺 Art Design”迁移，并建立选题—拍摄—剪辑—排版—发布流程。",
    role: ["内容策划", "视觉规范", "团队统筹", "流程搭建"],
    facts: ["370 篇推文", "4,517 关注", "8.8 万阅读"],
    cover: "/works/wechat_team.jpg",
    images: [
      "/works/wechat_team.jpg",
      "/works/wechat_event.jpg",
      "/works/photo_lanterns.jpg",
    ],
    accent: "#b05b3b",
    featured: true,
  },
  {
    slug: "identity",
    title: "姓名作为图像",
    en: "Name as Image",
    category: "visual",
    year: "2025",
    kind: "视觉识别 / 实验",
    summary: "用两种极端方式写下同一个名字：字体的秩序，与书写的速度。",
    description:
      "一组围绕“张子腾”展开的视觉实验：一边是几何化的 ZZT 字母标记，一边是保持飞白与速度的书法笔触，比较两种身体性如何在姓名中留下痕迹。",
    role: ["字标", "实验排版", "书法", "色彩"],
    facts: ["ZZT", "字标", "实验"],
    cover: "/works/signature_black.png",
    images: [
      "/works/signature_black.png",
      "/works/signature_white.png",
      "/works/profile_poster.jpg",
    ],
    accent: "#1f1f1f",
  },
  {
    slug: "motion",
    title: "开学那些事",
    en: "Back to School",
    category: "visual",
    year: "2025",
    kind: "动态图形 / After Effects",
    summary: "用扁平插画与循环动效，做一支开学的校园短片。",
    description:
      "把“开学”拆成情绪与物件：讲义、地球仪、台灯、对话框与飞行中的火箭。所有元素采用扁平矢量绘制，以错峰入场和轻微循环建立节奏，让画面保持轻快，也为后续延展成系列动态海报留出空间。",
    role: ["插画", "关键帧", "动态图形", "节奏设计"],
    facts: ["扁平插画", "AE 动效", "循环"],
    cover: "/works/motion_kai.jpg",
    images: ["/works/motion_kai.jpg"],
    accent: "#2ea9b8",
  },
  {
    slug: "portrait",
    title: "角色肖像",
    en: "Character Portraits",
    category: "photo",
    year: "2025—2026",
    kind: "摄影 / 角色人像",
    summary: "在妆造、光线与角色之间，寻找一次短暂的对视。",
    description:
      "一组以角色造型为对象的人像练习。从柔光室内的回望，到俯拍视角下的服装层次，再到硬光棚景里的动作张力，尝试让角色不只是被扮演的形象，而是在镜头前重新拥有自己的目光。",
    role: ["人像摄影", "取景构图", "色彩", "后期"],
    facts: ["角色人像", "室内 / 棚拍", "色彩"],
    cover: "/works/portrait_blue_01.jpg",
    images: [
      "/works/portrait_blue_01.jpg",
      "/works/portrait_blue_02.jpg",
      "/works/portrait_orange.jpg",
      "/works/portrait_cyber.jpg",
    ],
    accent: "#8a6d78",
    featured: true,
  },
  {
    slug: "water",
    title: "水乡观察",
    en: "Water Town",
    category: "photo",
    year: "2026",
    kind: "摄影 / 旅行",
    summary: "在桥、屋檐与水面之间，练习一种更慢的观看。",
    description:
      "一组拍摄于江南水乡的行走记录。关注水面如何切分建筑、倒影如何延长古镇的纵深，以及游客、宠物与灯笼在画面边缘制造的小小扰动。",
    role: ["取景", "光线", "色彩", "后期"],
    facts: ["水乡", "建筑", "行走"],
    cover: "/works/photo_lake.jpg",
    images: [
      "/works/photo_lake.jpg",
      "/works/photo_water.jpg",
      "/works/photo_roof.jpg",
      "/works/photo_lanterns.jpg",
    ],
    accent: "#476d80",
  },
  {
    slug: "street",
    title: "街头切片",
    en: "Street Fragments",
    category: "photo",
    year: "2026",
    kind: "摄影 / 纪实",
    summary: "在巷子、店面与路人之间，收集未被安排的瞬间。",
    description:
      "关注古镇中游客与居民共用的街道：写生的学生、售卖明信片的摊位、坐在门口的人。镜头尽量保持距离，让场景自己发生。",
    role: ["纪实观察", "街头摄影", "低干扰"],
    facts: ["纪实", "街头", "人文"],
    cover: "/works/photo_street.jpg",
    images: [
      "/works/photo_street.jpg",
      "/works/photo_postcards.jpg",
      "/works/photo_roof.jpg",
      "/works/photo_water.jpg",
    ],
    accent: "#8a6a52",
  },
  {
    slug: "still",
    title: "光与静物",
    en: "Light & Stillness",
    category: "photo",
    year: "2026",
    kind: "摄影 / 静物",
    summary: "在灯笼、旧墙与明信片之间，练习对光线和质地的敏感。",
    description:
      "比起完整叙述，这组照片更在意光落在什么材质上：纸的温度、墙面的颗粒、塑料的反光。它们来自同一次行走，却像是一些互不相关的停顿。",
    role: ["静物", "细节", "色彩", "编辑"],
    facts: ["静物", "材质", "停顿"],
    cover: "/works/photo_lanterns.jpg",
    images: [
      "/works/photo_lanterns.jpg",
      "/works/photo_postcards.jpg",
      "/works/photo_roof.jpg",
    ],
    accent: "#a84d3a",
  },
];

export const heroImages = [
  "/works/thumbs/moondial_detail.webp",
  "/works/thumbs/safesight_hero.webp",
  "/works/thumbs/somna_ui.webp",
  "/works/thumbs/vr_hero.webp",
  "/works/thumbs/dongfang_moon.webp",
  "/works/thumbs/horizon.webp",
  "/works/thumbs/moondial_scene.webp",
  "/works/thumbs/somna_trio.webp",
  "/works/thumbs/safesight_worn.webp",
  "/works/thumbs/photo_lake.webp",
  "/works/thumbs/dongfang_tiger.webp",
  "/works/thumbs/profile_poster.webp",
  "/works/thumbs/safesight_kit.webp",
  "/works/thumbs/moondial_macro.webp",
  "/works/thumbs/somna_product.webp",
  "/works/thumbs/photo_water.webp",
  "/works/thumbs/vr_cast.webp",
  "/works/thumbs/dongfang_fire.webp",
  "/works/thumbs/poster_plastic.webp",
  "/works/thumbs/motion_kai.webp",
];

export const projectBySlug = (slug: string) =>
  projects.find((project) => project.slug === slug);

export const categoryBySlug = (slug: string) =>
  categories.find((category) => category.slug === slug);

export const projectsOf = (slug: CategorySlug) =>
  projects.filter((project) => project.category === slug);

export const nextProject = (slug: string) => {
  const index = projects.findIndex((project) => project.slug === slug);
  return index >= 0 ? projects[(index + 1) % projects.length] : projects[0];
};
