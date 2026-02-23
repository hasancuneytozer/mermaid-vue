<template>
  <div class="playground">
    <h1>Mermaid Playground</h1>
    <div class="editor">
      <textarea v-model="chart" placeholder="Enter Mermaid code here..."></textarea>
    </div>
    <div class="preview">
      <MermaidDiagram :chart="chart" :key="chart" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import MermaidDiagram from '../components/MermaidDiagram.vue';

const chart = ref(`
graph TD
  A[Start] --> B{Is it working?}
  B -- Yes --> C[Great!]
  B -- No --> D[Debug]
  D --> B
`);
</script>

<style scoped>
.playground {
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding: 1rem;
}

.editor {
  flex: 1;
  margin-bottom: 1rem;
}

textarea {
  width: 100%;
  height: 100%;
  padding: 1rem;
  font-family: monospace;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.preview {
  flex: 1;
  border: 1px solid #ccc;
  border-radius: 4px;
  overflow: auto;
  padding: 1rem;
}
</style>
