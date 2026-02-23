<template>
  <div ref="mermaidContainer" class="mermaid-container">
    <div v-if="error" class="error">{{ error }}</div>
    <div v-else v-html="svgContent"></div>
  </div>
</template>

<script setup>
import mermaid from 'mermaid';
import { ref, onMounted, watch } from 'vue';

const props = defineProps({
  chart: {
    type: String,
    required: true,
  },
});

const svgContent = ref('');
const error = ref(null);
const mermaidContainer = ref(null);

// Initialize Mermaid
mermaid.initialize({
  startOnLoad: false,
  theme: 'default',
  securityLevel: 'loose',
});

const renderChart = async () => {
  if (!props.chart) return;
  
  try {
    error.value = null;
    const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
    const { svg } = await mermaid.render(id, props.chart);
    svgContent.value = svg;
  } catch (err) {
    console.error('Mermaid rendering error:', err);
    error.value = 'Failed to render diagram. Check console for details.';
  }
};

onMounted(() => {
  renderChart();
});

watch(() => props.chart, () => {
  renderChart();
});
</script>

<style scoped>
.mermaid-container {
  width: 100%;
  display: flex;
  justify-content: center;
  margin: 1rem 0;
}

.error {
  color: red;
  padding: 1rem;
  border: 1px solid red;
  border-radius: 4px;
}
</style>
