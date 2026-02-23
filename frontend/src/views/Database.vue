<template>
  <div class="database">
    <h1>Database Schema</h1>
    <p>This diagram shows the MongoDB schema for the User collection.</p>
    <MermaidDiagram :chart="chart" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import MermaidDiagram from '../components/MermaidDiagram.vue';

const chart = ref(`
erDiagram
    USER {
        ObjectId _id PK
        string name
        string email
        string password
        datetime createdAt
        datetime updatedAt
    }
`);
</script>

<style scoped>
.database {
  padding: 2rem;
}
</style>
