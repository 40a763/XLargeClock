# 时钟 · XLargeClock

全屏数字时钟 / 倒计时，单页、无构建。打开即用，适合投在电视、平板或副屏上。

![状态](https://img.shields.io/badge/build-none-brightgreen) ![单页](https://img.shields.io/badge/deps-local%20vendor-blue)

## 功能

- **翻页滚动**：每秒变化时数字带弹簧曲线滚动，同单位内十位先动、个位晚约 60ms，整分/整点进位时能看到从「时 → 秒」推过去的涟漪
- **九种字体**：Google Sans Flex / Google Sans / IBM Plex / IBM Plex Serif / Roboto / Roboto Serif / Roboto Mono / Saira / GST Mono
- **可变字轴**：字重、字宽、光学尺寸、圆角、倾斜，按字体实际拥有的轴自动启停
- **倒计时**：按「时长」或「到某时刻」倒数，结束时可闪烁提示
- **秒数开关**：时钟与倒计时都能隐藏秒，四位数自动放大
- **深色模式**：跟随系统，也可手动切换
- **字号自适应**：按视口与字面墨迹自动贴合，窄屏、横竖屏都不裁切
- 设置存在 `localStorage`（键名 `xlargeclock.settings.v1`），刷新后保留

## 目录

```
index.html          全部页面：结构、样式、脚本（约 120KB，字体用内联 @font-face）
vendor/
  number-flow.js    number-flow 0.6.2（自包含 bundle，注册 <number-flow> 自定义元素）
  spring-easing.js  spring-easing 2.2.0（自包含 bundle，把弹簧物理采样成 CSS linear()）
  primer.css        @primer/css 21.5.0（面板组件与色彩令牌）
```

脚本加载顺序是「本地 `vendor/` → esm.sh → jsDelivr」，所以：

- 部署到 GitHub Pages：全部走本地文件，不请求 CDN
- 只把 `index.html` 单独发给别人：本地文件不存在，自动落回 CDN，功能不变

字体从 `fonts.gstatic.com` 加载（内联 `@font-face`，latin 子集）。断网时面板与时钟仍可用，但数字会退回系统字体，可变字轴失效；若要完全离线，可把这些 woff2 下载到 `fonts/` 并把 `@font-face` 的 `src` 改成相对路径。

## 本地预览

```bash
# 任意静态服务器都行；不要直接双击 index.html 之外的方式测试（file:// 下模块会被 CORS 拒）
python3 -m http.server 8000
# 打开 http://127.0.0.1:8000/index.html
```

## 部署到 GitHub Pages

### 方式一：网页上传（不装任何工具）

1. 在 GitHub 新建仓库（Public），名字随意，例如 `clock`
2. 上传 `index.html`、`vendor/`、`.nojekyll`
3. 仓库 → **Settings** → **Pages** → Source 选 **Deploy from a branch**，分支 `main`、目录 `/ (root)` → **Save**
4. 等 1 分钟左右，访问 `https://<用户名>.github.io/clock/`

### 方式二：命令行推送

```bash
cd /Users/user/Desktop/XLargeClock
git remote add origin git@github.com:<用户名>/clock.git
git push -u origin main
```

推完同样在 **Settings → Pages** 打开来源即可。之后每次改动 `git push` 会自动重建（约 30–60 秒）。

### 说明

- `.nojekyll`：跳过 Jekyll 处理，避免带下划线的文件被忽略
- 页面里所有资源都是相对路径，放在 `/clock/` 这类子路径下也能正常工作
- 仓库 Settings 里可选 **Enforce HTTPS**，GitHub 会自动签发证书，建议开着
- 没装 `gh` CLI 也能按上面步骤完成；`gh` 只是省去点几次网页

## 兼容性

需要 `linear()` 缓动与 Web Animations 的 `fill` / `delay` 组合：Chrome 113+、Edge 113+、Safari 17.2+、Firefox 129+。旧浏览器自动退回贝塞尔曲线，动画仍在，只是少了弹簧的末段回弹。

## 依赖版本

| 包 | 版本 | 来源 |
| --- | --- | --- |
| number-flow | 0.6.2 | https://esm.sh/number-flow@0.6.2/es2022/number-flow.bundle.mjs |
| spring-easing | 2.2.0 | https://esm.sh/spring-easing@2.2.0/es2022/spring-easing.bundle.mjs |
| @primer/css | 21.5.0 | https://cdn.jsdelivr.net/npm/@primer/css@21.5.0/dist/primer.css |
