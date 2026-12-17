# joye-g5s2

《佳宜时光》五年级下学期（G5-S2），35 篇原创儿童校园成长故事。骨架来自 joye-g5s1。

## 这一册讲什么

- 二月十日开学，第一节课就是寒假存的十个真问题；问题银行开张：存一个问题，取一个问题，利息是新问题。
- 春分那天在操场上量影子，恒之报出“八十一点五厘米”；夏至再量一次，只剩四十三厘米——一年里最短。
- 家里的弟弟于清华从一岁八个月长到两岁一个月：一天四十个“为什么”，六月一日两岁生日，有了自己的问题本（一星期四十三问）。
- 愚人节的假批条、清明挂青、期中“我还不敢举手”、家长会的字条；运动会子默扔出九米二；立夏斗蛋，母亲节妈妈的台灯；传闻与澄清；小满与芒种结息（共存二百一十八问）。
- 六月二十四日，樟树下揣了一年的玻璃瓶开了盖，三个问题一一作答；期末考场第七题缺一个条件，佳宜第一次举全手；七月四日结业，黑板上的暑假功课只有四个字：去看云吧。

## 插图

暂未生成，全部故事封面先落回 `public/images/placeholder.svg`。图片路径已按约定写好：

- 故事封面：`public/images/stories/NN.webp`（1024×768）
- 章节封面：`public/images/chapters/chapter-N.webp`（1536×1024）
- 人物：`public/images/characters/*.webp`（900×1200）
- 首页大图：`public/images/hero/hero.webp`（1792×1024）
- 场景图：`public/images/scenes/*.webp`（1024×768）

把原图放进 `raw-images/generated/`，再跑 `npm run images` 即可转成 WebP。

## 命令

```bash
npm install
npm run dev       # 本地开发，端口 5182
npm run validate  # 校验 35 篇故事的结构、字数与时间线
npm run build     # 生成 sitemap 并打包到 dist
npm run preview   # 预览打包结果，端口 4182
```
