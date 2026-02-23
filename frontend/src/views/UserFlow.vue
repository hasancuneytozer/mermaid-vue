<template>
  <div class="user-flow">
    <h1>Kullanıcı Oluşturma Akışı</h1>
    <p>Bu diyagram, kullanıcı oluşturma sürecinde frontend, backend ve veritabanı arasındaki akışı gösterir.</p>
    <MermaidDiagram :chart="chart" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import MermaidDiagram from '../components/MermaidDiagram.vue';

const chart = ref(`
sequenceDiagram
    participant U as User
    participant V as Vue UI (/users)
    participant A as API (/api/users)
    participant M as MongoDB

    U->>V: Formu doldurur (isim, e-posta, şifre)
    V->>A: POST /api/users (JSON)
    A->>M: User belgesini kaydet
    M-->>A: Kayıt başarılı
    A-->>V: 201 Created + JSON
    V-->>U: Başarı mesajı ve güncellenmiş liste
`);
</script>

<style scoped>
.user-flow {
  padding: 2rem;
}
</style>

