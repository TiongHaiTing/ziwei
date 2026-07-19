# 紫微斗数排盘 PWA · 网站直接上传版

这个版本专为「GitHub 网站直接拖拽上传」准备：只含 7 个普通文件，无隐藏文件、无子文件夹，拖拽不会遗漏。

## 上传步骤（全程在 github.com 网页操作，无需本地 git）

1. 在 GitHub 新建仓库 `ziwei`（Owner 选 TiongHaiTing，Public，**不要**勾 Add README / .gitignore / license）。
2. 空仓库页面 → **uploading an existing file**（或 Add file → Upload files）。
3. 把这 7 个文件**全选一起拖进去**：
   `index.html`、`manifest.json`、`sw.js`、`icon.svg`、`icon-192.png`、`icon-512.png`、`icon-maskable.png`
4. 页面底部 **Commit changes**。

## 开启 Pages（分支部署，不用 Actions）

仓库 **Settings → Pages**：
- Source 选 **Deploy from a branch**
- Branch 选 **main**，目录 **/ (root)** → **Save**

约 1-2 分钟后访问：

```
https://tionghaiting.github.io/ziwei/
```

## 手机安装

- iPhone Safari：分享 → 添加到主屏幕
- Android Chrome：菜单 → 安装应用

## 更新

改动后重新上传对应文件覆盖即可；若改了逻辑，顺手把 `sw.js` 里 `ziwei-v1` 改成 `ziwei-v2`，用户端下次联网自动更新。

> 注：`manifest.json` 里已按仓库名 `ziwei` 写成 `/ziwei/`。若仓库改别的名字，需同步改这两行。
