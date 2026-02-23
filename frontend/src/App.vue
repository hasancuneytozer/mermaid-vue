<template>
  <div id="app">
    <nav>
      <router-link to="/">Home</router-link> |
      <router-link to="/architecture">Architecture</router-link> |
      <router-link to="/database">Database</router-link> |
      <router-link to="/users">Users</router-link> |
      <router-link to="/user-flow">User Flow</router-link> |
      <router-link to="/playground">Playground</router-link>
    </nav>
    <router-view />
  </div>
</template>

<script setup>
</script>

<style scoped>
nav {
  padding: 30px;
  text-align: center;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
  text-decoration: none;
  margin: 0 10px;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>
