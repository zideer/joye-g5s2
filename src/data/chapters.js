export const chapters = [
  {
    id: 1,
    title: '十个真问题',
    range: '01—07',
    storyIds: [1, 2, 3, 4, 5, 6, 7],
    dateRange: '2 月 — 3 月',
    theme: '十个真问题、一只纸盒、一棵挂了牌的树',
    intro:
      '二月十日开学，陈老师第一节课只收一样作业：寒假存的十个真问题。佳宜的第十个是“为什么我越长大，越不敢举手”。这个月，问题银行开张了：存一个问题，取一个问题，利息是新问题；学雷锋日小队去给王爷爷整理旧相册，得到一个问题：记不住的事，算不算发生过？',
    cover: 'images/chapters/chapter-1.webp',
    alt: '二月的五年级教室，黑板正中写着“真问题”三个字，孩子们举着写满问题的纸条，窗外大樟树刚刚泛绿',
    color: '#A9852D',
    soft: '#F7F0DC'
  },
  {
    id: 2,
    title: '八十一厘米半',
    range: '08—14',
    storyIds: [8, 9, 10, 11, 12, 13, 14],
    dateRange: '3 月 — 4 月',
    theme: '春分的影子、愚人的秤、清明的白纸条',
    intro:
      '春分那天，全班在操场上量影子，恒之报出“八十一点五厘米”；科技馆的镜子迷宫把四十个自己叠在一起；愚人节一张假批条，让全班的秤失了准；清明回老家，爷爷说人是走进东西里去的。期中考、家长会，一张字条写的是：她问的问题，比她的答案珍贵。',
    cover: 'images/chapters/chapter-2.webp',
    alt: '春分正午的操场上，孩子们围着竖起的尺子看自己的影子，影子短短地躺在脚下',
    color: '#567D8C',
    soft: '#EAF1F3'
  },
  {
    id: 3,
    title: '九米二',
    range: '15—21',
    storyIds: [15, 16, 17, 18, 19, 20, 21],
    dateRange: '4 月下 — 5 月',
    theme: '借书卡、实心球、立夏的蛋和四十个为什么',
    intro:
      '世界读书日，盲盒里借到一本写着“给爱问问题的孩子”的旧书；运动会上，子默把实心球扔出九米二，说原来我的肉不光是别人的笑话；立夏斗蛋，鹅蛋输给一只没出手的鸡蛋。母亲节妈妈有了新台灯；传闻之后，程野在看台上讲了实话。小满的麦穗只灌一半浆；弟弟的“为什么”，一天四十个。',
    cover: 'images/chapters/chapter-3.webp',
    alt: '五月的小满时节，金色的麦穗在风里微微弯腰，远处运动场的白线若隐若现',
    color: '#B0722F',
    soft: '#F8EEDF'
  },
  {
    id: 4,
    title: '多出来的一个人',
    range: '22—28',
    storyIds: [22, 23, 24, 25, 26, 27, 28],
    dateRange: '6 月',
    theme: '两岁生日、芒种结息、夏至最短的影子',
    intro:
      '六月一日，弟弟两岁，蜡烛吹了三次才灭；芒种这天问题银行头一回结息，共存二百一十八问；少代会上，慢了三分钟的钟有了提案；父亲节，爸爸的老螺丝刀锉了一下午；拍班级合影，弟弟从栅栏缝里钻进来，蹲在了前排。夏至的影子四十三厘米，是一年里最短的；陈老师的嗓子，在学期末哑了。',
    cover: 'images/chapters/chapter-4.webp',
    alt: '六月的校园，大樟树浓荫铺地，蝉鸣般的强光落在孩子们举着冰棍的笑脸上',
    color: '#9E4A42',
    soft: '#F7E7E4'
  },
  {
    id: 5,
    title: '开瓶',
    range: '29—35',
    storyIds: [29, 30, 31, 32, 33, 34, 35],
    dateRange: '6 月下 — 7 月',
    theme: '开了盖的瓶子、举起的手、夏天的云',
    intro:
      '六月二十四日，柜顶的玻璃瓶开了盖，三个问题一一作答；三天后的毕业典礼上，我们给六年级唱《送别》。期末考场第七题缺一个条件，佳宜第一次举全手；发卷子、大扫除、最后一节提问课。七月四日结业式，陈老师给暑假留的功课只有四个字：去看云吧——那天傍晚，她带弟弟看了夏天的云。',
    cover: 'images/chapters/chapter-5.webp',
    alt: '七月的黄昏，河堤上女孩牵着弟弟仰头看云，巨大的积云被晚霞染成金红色',
    color: '#5C6E85',
    soft: '#ECEFF4'
  }
];

export const getChapter = (id) => chapters.find((chapter) => chapter.id === Number(id));

export const getChapterOfStory = (storyId) =>
  chapters.find((chapter) => chapter.storyIds.includes(Number(storyId)));
