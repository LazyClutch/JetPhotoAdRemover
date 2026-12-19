# JetPhotoAdRemover

**作者：[@Lazy Clutch](https://www.jetphotos.com/photographer/101740)** — 点击打开 JetPhotos 摄影师主页。

一个移除 JetPhotos 新站顶部巨型 `Advertisement` 横幅的 Chrome 扩展（Manifest V3）。只处理顶部广告位，不改动账号、照片和网页内容。

## 安装（内部分发）

完整的图文步骤见 [readme.pdf](readme.pdf)。简要步骤：

1. 打开 `chrome://extensions`
2. 开启右上角 **开发者模式**
3. 点击 **加载未打包的扩展程序**
4. 选择本仓库的 **`插件/chrome-jetphotos-top-ad`** 文件夹
5. 刷新 JetPhotos 标签页

首次安装后，已经打开的 JetPhotos 标签页需要刷新一次才会生效。

## 插件里的作者入口

- **左键点击扩展图标**：弹窗中显示作者 **@Lazy Clutch**，点击作者名会打开  
  https://www.jetphotos.com/photographer/101740
- **右键点击扩展图标**：菜单中有 **作者：@Lazy Clutch**，点击打开同一主页
- `manifest.json` 的 `homepage_url` 也指向该主页

## 功能

- 在 `document_start` 用 CSS 隐藏 `<aside aria-label="Advertisement">` 顶部广告位
- 重置站点根据广告高度计算的 `--header-offset` / `top-header-offset`，让导航栏和正文上移，不留大块空白
- 拓展自带的弹窗只展示作者入口，不修改页面

## 目录

```text
JetPhotoAdRemover/
├── 插件/
│   └── chrome-jetphotos-top-ad/
│       ├── manifest.json
│       ├── top-ad.css
│       ├── background.js
│       ├── popup.html
│       ├── popup.css
│       └── popup.js
├── readme.pdf
└── README.md
```

## 权限与隐私

- 仅对 `www.jetphotos.com` 和 `jetphotos.com` 页面生效
- CSS content script 只隐藏顶部广告位并重置 header 偏移
- 额外的 `contextMenus` 权限只用于在扩展图标右键菜单中显示作者链接；点击后打开固定主页
- 不读取或上传账号、照片、浏览数据，没有其他网络请求

如果 JetPhotos 更改广告标记，更新 `插件/chrome-jetphotos-top-ad/top-ad.css` 里的选择器即可。
