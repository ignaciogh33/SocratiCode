<template>
  <svg
    class="logo-wordmark"
    viewBox="0 0 130 20"
    overflow="visible"
    role="img"
    aria-label="SocratiCode"
    xmlns="http://www.w3.org/2000/svg"
  >
    <text y="15" font-size="16" font-weight="600" letter-spacing="-0.25">
      <tspan class="wm-socrati">Socrati</tspan><tspan class="wm-code">Code</tspan>
    </text>
  </svg>
</template>

<style scoped>
.logo-wordmark {
  height:   1.375rem;
  width:    auto;
  display:  block;
  overflow: visible;
}

.wm-socrati {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  fill:        #F5F5F7;
}

.wm-code {
  font-family: 'Fira Code', Menlo, Consolas, monospace;
  font-weight: 500;
  fill:        #94618E;
}
</style>
