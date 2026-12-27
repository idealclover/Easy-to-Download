# 心花日记 · 下载页

[下载页](https://flowerdiary.top/) · [网页版](https://m.flowerdiary.top/)

![心花日记下载页预览](public/share.jpg)

这是 Easy-to-Download 的心花日记版本。`flower` 是原有站点分支，`main` 是南哪课表，两者的产品素材和下载地址不同。

## 本地运行

使用 Node.js 22 或更新的 LTS 和 Yarn Classic。

```sh
yarn install --frozen-lockfile
yarn dev
```

```sh
node --test platform.test.js
yarn build
yarn preview --host 127.0.0.1
```

静态站点在 `dist/`，按域名根路径提供。仅运行构建或预览不会切换正式站。

## 下载和预览

- 电脑可扫码，或直接选择 App Store、Android APK、网页版。手机优先提供当前系统入口；尚无单独的鸿蒙商店链接，鸿蒙设备优先使用网页版。
- 微信、QQ、微博、钉钉内尝试下载时，提示在系统浏览器打开。也可复制地址或继续尝试。微信小程序码是独立的图片，不是下载页二维码。
- 手机内展示日记、书写、花园、来信、拆信、夜间六张离线演示截图。可点按放大、横滑或使用方向键。首屏只请求适合当前屏幕的日记缩略图。
- 禁用 JavaScript 时仍有三个直达链接、桌面下载二维码和小程序码链接。

## 配置与维护

- [`.env`](.env) 中的 `VITE_` 变量均为公开配置，不能放密钥。`VITE_URL` 是以 `/` 结尾的正式地址，供下载二维码、分享和规范网址共用。修改后重新构建。
- `VITE_IOS`、`VITE_ANDROID`、`VITE_WEB`、`VITE_MPCODE` 分别配置三个直达链接和小程序码。二维码由 [Vite 插件](vite.config.js) 在构建时生成，不依赖远端二维码服务。
- 仅生产构建且来源匹配 `VITE_URL` 时加载 `VITE_GCODE` 对应的统计脚本；清空该变量即可关闭。`download_click` 统计点击，不代表安装成功。
- 图片在 [public/images](public/images/)，图集顺序见 [index.html](index.html) 的 `data-screen`。替换截图时同时检查缩略图、分享图、来源记录和 [设计说明](DESIGN.md)。

## 许可与致谢

原始项目参考 [CoolAPK](https://coolapk.com/) 和 [FEMessage/app-download](https://github.com/FEMessage/app-download)。项目原创部分遵循仓库的 [MITNC-1.0](LICENSE)，字体、商标及其他第三方内容见 [第三方声明](THIRD-PARTY-NOTICES.md)。
