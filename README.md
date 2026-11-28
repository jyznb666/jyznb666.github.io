# 第三稿

一个没有框架、没有构建、没有追踪代码的静态博客。
每篇文章都是一个真实的 HTML 文件，搜索引擎能直接读到正文。

**地址已经填好：`https://jyznb666.github.io`**
12 个文件里的域名、canonical、sitemap 全部改完了，你不用再动。

---

## 文件结构

```
blog/
├── index.html              首页（文章列表）
├── about.html              关于
├── now.html                现在
├── posts/                  每篇文章一个文件
│   ├── thursday.html
│   ├── bus.html
│   ├── domino.html
│   ├── want-english-class.html
│   ├── grade-8-writer.html
│   ├── hot-blood.html
│   └── first-draft.html
├── assets/
│   ├── style.css           所有样式
│   └── app.js              切主题、进度条、搜索、画头像
├── sitemap.xml             给搜索引擎的网址清单
├── robots.txt
├── .nojekyll               让 GitHub Pages 别用 Jekyll 处理
└── README.md

（介绍视频_豆包提示词.md 不属于网站内容，只是草稿，不用上传。）
```

## 本地查看

双击 `index.html` 就行。不用装 Node，不用起服务器。

---

# 一、上线（GitHub Pages，全程免费）

## 第 1 步：注册 GitHub

打开 `github.com` → 右上角 **Sign up**。

**用户名必须填 `jyznb666`** —— 因为 `jyznb666.github.io` 里的 `jyznb666` 就是你的 GitHub 用户名。填别的，网址就不对了。

验证邮箱，登录。

## 第 2 步：建仓库

右上角 **+** → **New repository**

| 填什么 | 填成 |
|---|---|
| Repository name | `jyznb666.github.io` |
| 描述 | 随便，可以不填 |
| Public / Private | **Public**（Private 的 Pages 要收费） |
| Add a README file | **不要勾** |

点 **Create repository**。

## 第 3 步：上传文件

新仓库页面上有一行小字：**uploading an existing file**，点它。

然后把 `blog` 文件夹**里面的所有东西**拖进浏览器窗口：

```
index.html
about.html
now.html
posts        ← 整个文件夹
assets       ← 整个文件夹
sitemap.xml
robots.txt
.nojekyll
README.md
```

⚠️ 注意：是拖**文件夹里面的内容**，不是把 `blog` 这个文件夹本身拖进去。拖错了网址会变成 `/blog/index.html`，所有链接全断。

拖完，下面点绿色按钮 **Commit changes**。

## 第 4 步：开启 Pages

仓库页面 → **Settings** → 左边栏 **Pages**

- **Source**：选 `Deploy from a branch`
- **Branch**：选 `main`，目录选 `/ (root)`
- 点 **Save**

等 1 到 3 分钟，刷新页面，上面会出现一行：
`Your site is live at https://jyznb666.github.io/`

点进去。应该能看到首页。

## 第 5 步：检查这几处

- 首页七篇文章，点进去正文完整
- 点「关于」，头像和昵称在
- 点「现在」，能看到那句话
- 文章底部「上一篇 / 下一篇」能点

如果有哪里断链或者样式跑了，把具体是哪个网址、什么现象发我。

## 以后改文章

不用重新上传整个站。在 GitHub 仓库里点进某个文件 → 右上角铅笔图标 → 改 → **Commit changes**。
一分钟左右网站自动更新。

---

# 二、让搜索引擎收录

网站能打开之后，才可以做这一步。

## Google（最快，建议先做）

1. 打开 `search.google.com/search-console`
2. 添加资源 → 选**网址前缀** → 填 `https://jyznb666.github.io/`
3. 验证：选 **HTML 文件** 方式，下载它给你的那个文件，把文件上传到 GitHub 仓库根目录（和 index.html 放一起）
4. 回到 Search Console 点验证
5. 验证通过后，左边 **索引 → 站点地图** → 提交 `sitemap.xml`

快的话几天就会被收录。在谷歌搜 `site:jyznb666.github.io` 能看到自己的页面，就是收录了。

## Bing

`bing.com/webmasters` → 可以直接从 Google Search Console 导入，最省事。

## 百度

1. `ziyuan.baidu.com` → 添加网站 → 填 `https://jyznb666.github.io/`
2. 验证方式同样选 **HTML 文件**，下载后传到仓库根目录
3. 验证通过 → **普通收录 → sitemap** → 提交 `https://jyznb666.github.io/sitemap.xml`

## 三句实话

- **百度对 `github.io` 这类境外站收录很慢**，可能一两个月都没动静。这不是你网站的问题，是它在国内的抓取策略。真想要百度收录好，只能用国内服务器 + ICP 备案（未成年人备案需要监护人配合），成本高很多。
- **新站正常要等两到六周**才会被收录第一批页面。
- GitHub Pages 在国内有时候打得开、有时候打不开。如果自己都打不开，让同学帮忙试一下，能打开就没问题。

---

# 三、加一篇新文章（五步）

**1. 复制一个文章文件**

把 `posts/thursday.html` 复制一份，改名成英文短名，比如 `posts/my-new-post.html`。

**2. 改这几处**

```html
<title>文章标题 · 第三稿</title>
<meta name="description" content="一句话摘要，会显示在搜索结果里">
<link rel="canonical" href="https://jyznb666.github.io/posts/my-new-post.html">
<meta property="og:title" content="文章标题">
<meta property="og:description" content="一句话摘要">
<meta property="og:url" content="https://jyznb666.github.io/posts/my-new-post.html">
<meta property="article:published_time" content="2026-12-01">
```

还有 `application/ld+json` 那一段里的 `headline`、`description`、`datePublished`、`@id`，一处都别漏。

然后改正文：

```html
<header class="post-head">
  <div class="post-card-meta">
    <time datetime="2026-12-01">2026.12.01</time>
    <span class="dot">·</span>
    <span>随笔 / 学校</span>
  </div>
  <h1>文章标题</h1>
</header>

<div class="article">
  <p>正文第一段。</p>
  <h2>小标题</h2>
  <p>段落。</p>
  <blockquote><p>引用。</p></blockquote>
</div>
```

正文里能用：`<p>` `<h2>` `<h3>` `<blockquote>` `<ul><li>` `<strong>` `<em>` `<a>` `<hr>` `<code>`。

**3. 首页加一张卡片**

打开 `index.html`，把最上面那张 `<a class="post-card">` 整段复制，改掉 `href`、日期、标题、摘要、`data-search`。

顺手把首屏那句「共 7 篇 · 最近更新」也改掉。

**4. 加进 sitemap**

打开 `sitemap.xml`，复制一段 `<url>`，改 `loc` 和 `lastmod`。

**5. 改上下篇**

新文章的前后两篇，`pager` 里指来指去的链接改一下，别让人点进 404。

---

# 四、以后想换域名

如果你以后买了 `jyznb666.com` 这种自己的域名：

1. 把所有文件里的 `https://jyznb666.github.io` 全部替换成新域名
2. 在仓库根目录新建一个叫 `CNAME` 的文件，里面只写一行：`jyznb666.com`
3. 去域名商那里加 DNS 记录（GitHub 文档里有具体值）

---

# 五、样式与头像

改配色：只改 `assets/style.css` 顶部 `:root` 里的几个变量，明暗两套各一组。

换头像：改 `assets/app.js` 里 `AVATAR` 那张 12×12 的字符图。

| 字母 | 含义 |
|---|---|
| `h` | 头发 |
| `s` | 皮肤 |
| `e` | 眼睛 |
| `m` | 嘴 |
| `c` | 衣服（跟随主题色） |
| `.` | 透明 |

每行 12 个字符，一共 12 行。
