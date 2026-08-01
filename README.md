# EAT 食物选择互动页

这是一个可直接部署到 GitHub Pages 的静态网页项目，画面按 375 × 812 设计，并支持选项切换、轮播、重选、结果页、分享面板和返回主页。

## 文件结构

```text
github-deploy/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── app.js
└── assets/
    ├── images/
    └── svg/
```

## 本地查看

直接打开 `index.html` 即可预览。若浏览器限制本地资源，可在此目录启动任意静态文件服务器。

## 部署到 GitHub Pages

1. 新建 GitHub 仓库。
2. 将本目录内的所有文件上传到仓库根目录。
3. 打开仓库的 **Settings → Pages**。
4. 在 **Build and deployment** 中选择 **Deploy from a branch**。
5. 选择 `main` 分支和 `/ (root)` 目录，保存。
6. 等待 GitHub 生成访问地址。

## 注意事项

- 不要改变 `assets/images`、`assets/svg`、`css` 和 `js` 的相对位置。
- 文件名已在 `index.html` 中通过相对路径引用，适合项目站点和用户站点部署。
- 页面不依赖后端服务。
