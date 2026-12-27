# Easy-to-Download · 南哪课表

[南哪课表下载页](https://nju.app/)使用 Vite、原生 HTML、CSS 和 JavaScript。需要 Node.js 18+ 和 Yarn 1。

## 本地运行

```sh
yarn install --frozen-lockfile
yarn dev --host 127.0.0.1
```

## 构建与验证

```sh
node --test platform.test.js
yarn build
yarn preview --host 127.0.0.1
```

发布目录为 `dist/`，按网站根路径部署。浏览器只会在生产构建且来源与配置的站点相同时加载原有的 Google Analytics。下载点击事件 `download_click` 记录用户点击的目标平台。扫码放大事件 `qr_open` 和内置浏览器引导事件 `browser_tip` 可用于排查下载流程。点击量无法证明实际安装量。

## 修改页面

- 在 [.env](.env) 设置页面标题、描述、简介、图标和三端下载链接。修改后重启开发服务并重新构建。
- `VITE_URL` 使用带末尾斜杠的正式站点地址，供二维码、复制链接、系统分享和分享卡片使用。[vite.config.js](vite.config.js) 在构建时生成内联 SVG 二维码，本地预览扫码也会打开正式地址。
- `VITE_SHARE` 只填分享文案，程序会追加站点地址。留空 `VITE_GCODE` 可关闭统计。
- [platform.js](platform.js) 识别 iOS、Android 和 HarmonyOS。已识别的设备可以展开其他下载入口。未识别的设备保留三个直接链接。微信、QQ、钉钉和微博内点击下载时提示改用系统浏览器。
- 页面沿用南哪课表的蓝鲸标识。标题字体只包含应用名称和本页标题的字形，修改文案时也要核对分享文案与[分享图](public/share.jpg)。
- [截图展示](preview.js)在同一部手机内切换[六张应用截图](public/images/preview)。默认显示七日课表，可左右滑动、点击箭头或页码点，也可在聚焦时使用方向键。点图放大后可按名称选择，关闭时保留当前画面。首屏只加载周课表，其他图片按需加载。
- 更新截图时，开启周末显示，确保每张图的课程数据相同，保留同一份 App 默认色池，课程不单独指定颜色。核对首屏「下一节课」的时间和地点。
- [支持院校](index.html#L184)依据[应用的教务导入配置](https://cdn.idealclover.cn/Projects/wheretosleepinnju/production/schoolList.json)整理，只保留已启用入口的校名和学生类型。更新时按学校合并本科与研究生入口，页面会从名单计算学校数量。下载页不请求导入脚本。
- 平台标识的来源见[图标清单](public/assets/icons/icons-credits.json)，标识和商标归各自所有者所有。标题使用 Noto Sans SC 子集，附[字体许可](public/fonts/OFL.txt)。

## 项目来源

原版参考 [CoolAPK](https://coolapk.com/) 和 [FEMessage/app-download](https://github.com/FEMessage/app-download)。

## License

idealclover 的原创部分采用 [MITNC-1.0](./LICENSE)。上游代码和第三方素材保留各自的授权条款，详见[第三方声明](./THIRD-PARTY-NOTICES.md)。
