# Vue AMap 示例

基于 Vue 2.7 和 `vue-amap` 0.5 的高德地图最小示例。

## 配置与运行

1. 安装依赖：`npm install`
2. 复制 `.env.example` 为 `.env.local`，将 `VUE_APP_AMAP_KEY` 设置为你申请的高德地图 JavaScript API Key。
3. 启动开发服务器：`npm run serve`
4. 构建生产版本：`npm run build`

`.env.local` 已加入 `.gitignore`，不要将真实 Key 提交到仓库。地图加载器在 `src/main.js` 中初始化，插件及 SDK 版本沿用示例配置。
