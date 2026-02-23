<template>
  <div class="users">
    <h1>Kullanıcı Yönetimi</h1>

    <section class="form-section">
      <h2>Yeni Kullanıcı Ekle</h2>
      <form @submit.prevent="createUser">
        <div class="form-group">
          <label for="name">İsim</label>
          <input id="name" v-model="form.name" type="text" required />
        </div>

        <div class="form-group">
          <label for="email">E-posta</label>
          <input id="email" v-model="form.email" type="email" required />
        </div>

        <div class="form-group">
          <label for="password">Şifre</label>
          <input id="password" v-model="form.password" type="password" required />
        </div>

        <button type="submit" :disabled="loading">
          {{ loading ? 'Kaydediliyor...' : 'Kaydet' }}
        </button>

        <p v-if="error" class="error">{{ error }}</p>
        <p v-if="success" class="success">{{ success }}</p>
      </form>
    </section>

    <section class="list-section">
      <h2>Mevcut Kullanıcılar</h2>
      <p v-if="users.length === 0">Henüz kullanıcı yok.</p>
      <table v-else>
        <thead>
          <tr>
            <th>İsim</th>
            <th>E-posta</th>
            <th>Oluşturulma</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user._id">
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>{{ formatDate(user.createdAt) }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import axios from 'axios';

const users = ref([]);
const loading = ref(false);
const error = ref('');
const success = ref('');

const form = ref({
  name: '',
  email: '',
  password: '',
});

const fetchUsers = async () => {
  try {
    const { data } = await axios.get('/api/users');
    users.value = data;
  } catch (err) {
    console.error(err);
    error.value = 'Kullanıcılar yüklenirken hata oluştu.';
  }
};

const createUser = async () => {
  loading.value = true;
  error.value = '';
  success.value = '';

  try {
    const { data } = await axios.post('/api/users', form.value);
    users.value.push(data);
    success.value = 'Kullanıcı başarıyla oluşturuldu.';
    form.value = { name: '', email: '', password: '' };
  } catch (err) {
    console.error(err);
    error.value = 'Kullanıcı oluşturulurken hata oluştu.';
  } finally {
    loading.value = false;
  }
};

const formatDate = (value) => {
  if (!value) return '-';
  return new Date(value).toLocaleString();
};

onMounted(() => {
  fetchUsers();
});
</script>

<style scoped>
.users {
  padding: 2rem;
  max-width: 900px;
  margin: 0 auto;
}

.form-section,
.list-section {
  margin-bottom: 2rem;
}

.form-group {
  margin-bottom: 1rem;
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 0.25rem;
}

input {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 0.5rem 1rem;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.error {
  color: #b00020;
  margin-top: 0.5rem;
}

.success {
  color: #2e7d32;
  margin-top: 0.5rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border: 1px solid #ddd;
  padding: 0.5rem;
  text-align: left;
}

th {
  background-color: #f5f5f5;
}
</style>

