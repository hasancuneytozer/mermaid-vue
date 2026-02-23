<template>
  <div class="architecture">
    <h1>Project Architecture</h1>
    
    <section>
      <h2>General Architecture</h2>
      <p>This diagram shows the high-level architecture of the application.</p>
      <MermaidDiagram :chart="architectureChart" />
    </section>

    <section>
      <h2>UI Flow (Vue Router)</h2>
      <p>This diagram illustrates the navigation flow between different pages.</p>
      <MermaidDiagram :chart="uiFlowChart" />
    </section>

    <section>
      <h2>Component Hierarchy (Users Page)</h2>
      <p>This diagram shows the component structure for the Users page.</p>
      <MermaidDiagram :chart="componentChart" />
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import MermaidDiagram from '../components/MermaidDiagram.vue';

const architectureChart = ref(`
graph TD
  User[User] -->|HTTP Request| Vue[Vue Frontend]
  Vue -->|API Call| Express[Express Backend]
  Express -->|Query| Mongo[(MongoDB)]
  Mongo -->|Data| Express
  Express -->|JSON Response| Vue
  Vue -->|Render| User
`);

const uiFlowChart = ref(`
flowchart LR
  Home[/Home/] --> Users[/Users/]
  Home --> Architecture[/Architecture/]
  Home --> Database[/Database/]
  Home --> Playground[/Playground/]
  Home --> UserFlow[/User Flow/]

  Users --> UserFlow
  Users --> Playground
`);

const componentChart = ref(`
flowchart TD
  App[App.vue] --> RouterView["router-view"]
  RouterView --> UsersView[Users.vue]

  UsersView --> UserForm["Form Alanı (Yeni Kullanıcı)"]
  UsersView --> UserTable[Kullanıcı Tablosu]

  UserTable --> TableRow["Satır (user)"]
`);
</script>

<style scoped>
.architecture {
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

section {
  margin-bottom: 4rem;
  border-bottom: 1px solid #eee;
  padding-bottom: 2rem;
}

section:last-child {
  border-bottom: none;
}

h2 {
  color: #42b983;
  margin-bottom: 1rem;
}
</style>
