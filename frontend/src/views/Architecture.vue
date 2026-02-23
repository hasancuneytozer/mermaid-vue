<template>
  <div class="architecture">
    <h1>Project Architecture</h1>
    <p>This diagram shows the high-level architecture of the application.</p>
    <MermaidDiagram :chart="chart" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import MermaidDiagram from '../components/MermaidDiagram.vue';

const chart = ref(`
graph TD
  User[User] -->|HTTP Request| Vue[Vue Frontend]
  Vue -->|API Call| Express[Express Backend]
  Express -->|Query| Mongo[(MongoDB)]
  Mongo -->|Data| Express
  Express -->|JSON Response| Vue
  Vue -->|Render| User
`);
</script>

<style scoped>
.architecture {
  padding: 2rem;
}
</style>
