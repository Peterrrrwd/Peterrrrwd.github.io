# Peter Huang · 个人主页

学术简洁风格的单页个人主页，纯静态（HTML / CSS / JS），可直接部署到 **GitHub Pages**。

## 文件结构

```
.
├── index.html      # 页面主体：简介 / 技能 / 作品 / 联系
├── styles.css      # 样式（学术简洁 / 响应式）
├── script.js       # 移动端菜单 + 自动年份
├── assets/
│   └── avatar.svg  # 头像占位图，替换成你的照片即可
└── .gitignore
```

## 使用前：替换占位内容

在 `index.html` 中搜索并替换以下占位符（页面中蓝色高亮的 `占位` 文字也是提示）：

| 占位符 | 替换为 |
| --- | --- |
| `YOUR_GITHUB_USERNAME` | 你的 GitHub 用户名 |
| `YOUR_LINKEDIN` | 你的 LinkedIn 用户名（没有可删除该行） |
| `you@example.com` | 你的邮箱 |
| `你的研究方向` / `机构` / `职位` / `领域` | 你的真实介绍 |
| 三个「项目名称」卡片 | 你的作品 / 项目 |
| `assets/avatar.svg` | 换成你的头像图片（如 `assets/avatar.jpg`） |

> 注意：GitHub 用户名不能含空格。"Peter Huang" 作为**显示名**已写好；仓库名请用真实用户名。

## 部署到 GitHub Pages

1. 在 GitHub 上新建一个**公开**仓库，命名为 `<你的用户名>.github.io`
   （例如用户名是 `peter-huang`，仓库名就是 `peter-huang.github.io`）。

2. 把本目录推送到该仓库（git 仓库已在本目录初始化并完成首次提交）：

   ```bash
   cd peterhuang.github.io
   git remote add origin https://github.com/<你的用户名>/<你的用户名>.github.io.git
   git branch -M main
   git push -u origin main
   ```

3. 打开仓库 **Settings → Pages**，Source 选择 `Deploy from a branch`，
   Branch 选择 `main` / `/(root)`，保存。

4. 约 1 分钟后访问 `https://<你的用户名>.github.io` 即可看到主页。

## 本地预览

直接用浏览器打开 `index.html`，或启动一个本地服务器：

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 自定义配色

在 `styles.css` 顶部 `:root` 修改 `--accent`（学术蓝）等变量即可整体换色。
