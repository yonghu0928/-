<template>
  <main class="app">
    <h1>Vue AMap 示例</h1>
    <p class="intro">基于 Vue 2 和 vue-amap 的高德地图示例。</p>

    <el-amap
      v-if="hasAmapKey"
      class="map"
      :center="center"
      :zoom="zoom"
    />
    <section v-else class="notice">
      <strong>尚未配置高德地图 Key</strong>
      <p>复制项目根目录的 <code>.env.example</code> 为 <code>.env.local</code>，并填写 <code>VUE_APP_AMAP_KEY</code> 后重新启动。</p>
    </section>
  </main>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      center: [116.397428, 39.90923],
      zoom: 12
    };
  },
  computed: {
    hasAmapKey() {
      return Boolean(process.env.VUE_APP_AMAP_KEY);
    }
  }
};
</script>
