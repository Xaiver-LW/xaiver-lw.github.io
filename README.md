# LINEWELL 官网

## 替换旧站

此目录对应 Xaiver-LW/xaiver-lw.github.io 仓库根目录。保留旧仓库的 .git 文件夹，备份未提交的改动后替换旧站文件。不要将旧版 _site、_tools 或预览文件提交到新站。CNAME 沿用 szlinewell.cn，请在 Pages 设置核对该域名。如更换域名，同步更新 CNAME、_config.yml、_layouts/default.html、robots.txt 和 sitemap.xml。

## 通过 GitHub Pages 发布

1. 将源码包解压（如果已经使用上传版文件夹，可直接复制其中的内容），把里面的文件和目录上传到仓库根目录。确认首页位于 `main` 分支的 `/index.html`，同级有 `_config.yml`、`_layouts/` 和 `assets/`。保留下划线和文件名大小写。
2. 打开仓库 Settings → Pages。在 Build and deployment 下选择 Deploy from a branch，选择 main 和 / (root)，保存。若使用其他分支，请选实际上传的分支。
3. 在 Actions 中查看 pages build and deployment，成功后使用 Settings → Pages 显示的网址访问。项目站点通常为 https://用户名.github.io/仓库名/ 。

本项目使用 GitHub Pages 内置的 Jekyll。请勿添加 `.nojekyll`。若仓库已有其他网站，请先核对同名文件和发布设置，避免覆盖。仓库根目录无需放入本地单文件预览、压缩包和本地脚本。

## 更新

- `index.html` 保存页面内容。保留开头的 YAML 和 layout 配置。
- `_layouts/default.html` 保存网页框架。首页资源使用文档相对路径，无需填写仓库名。
- `assets/site.css` 控制外观，`assets/site.js` 控制轮播、问答和弹窗。更新轮播第一屏时同步修改首页与脚本里的初始文案。
- 新图片放入 assets，在首页用 assets/文件名 引用，并确认没有列入 _config.yml 的 exclude。
- 提交后检查产品切换、热成像、工程图、微信二维码以及销售邮箱。公开发布前请确认产品图片、客户标识及工程图的展示授权。
- 语言菜单支持简体、英文、大湾区繁体及台湾繁体。assets/i18n.js 以简体原文为索引，译文顺序为英文、湾区繁体、台湾繁体。两地相同时共用第二项。修改简体文案时请同步修改索引。404 页面跟随已保存的语言偏好。
