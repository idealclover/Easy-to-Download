---
name: 心花日记 4.0 下载页
description: 米白手账纸、墨绿宋体和一封可以拆开的信。
colors:
  bg: "#f8f6ee"
  ink: "#203e34"
  action: "#31634f"
  action-ink: "#fffef8"
  card: "#fffef9"
  muted: "#50665c"
  line: "#d1d8ca"
typography:
  display:
    fontFamily: "Diary Serif, Songti SC, STSong, SimSun, serif"
    fontSize: "clamp(58px, min(6.35vw, 10svh), 92px)"
    fontWeight: 600
    lineHeight: 1.23
    letterSpacing: "0.035em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, PingFang SC, Microsoft YaHei, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  button: "14px"
  qr: "18px"
  dialog: "22px"
spacing:
  row-gap: "12px"
  columns: "24px"
components:
  button-primary:
    backgroundColor: "{colors.action}"
    textColor: "{colors.action-ink}"
    rounded: "{rounded.button}"
  button-secondary:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
---

## Overview

**Creative North Star: "世界太吵，听听自己"**

让读者先读到一句话，再看到一页真实的日记。手机旁的信封可以拆开，里面是一篇示例日记。想直接使用的人不用先看完演示。

**Key Characteristics:**

- 米白纸面和墨绿标题
- 水彩花枝和航空信封
- 单部手机、六张截图

## Colors

纸面沿用应用的浅色手账。深墨绿用于文字，绿底白字用于当前设备的主要入口。暖红、姜黄留给插画和信封，不拿来标记下载按钮。

## Typography

品牌名和标题用本地 Noto Serif SC 600 子集。改标题时要更新字集，核对标点和换行。说明与操作用系统无衬线体，小屏说明为 16px。

## Layout

版心最宽 1200px。宽屏两列垂直居中；宽度不超过 900px 时改为上下排列。窄屏把下载放在手机上方，短横屏恢复两列，空间不足时收起装饰和信封。大图仍可从手机打开。

## Elevation & Depth

手机和信封有向下的软阴影。花草从底部向纸面淡出，避开标题和下载按钮。二维码保留纯白静区。

## Shapes

按钮圆角 14px，二维码外框 18px，对话框 22px。页码用圆点，选中项拉长；不靠颜色单独表示选中。

## Components

电脑展示二维码和三个链接；已识别的手机直接给出适用入口。小程序码与下载二维码分开。横滑、方向键、页码和大图共享顺序。切换图片用 240ms，开启减少动态效果时直接替换。

## Do's and Don'ts

- **Do** 让下载链接在脚本执行前就可用。
- **Do** 使用离线演示截图，保留原有花标和纸页颜色。
- **Don't** 自动轮播或同时展示两部手机。
- **Don't** 用真实用户日记作演示。
