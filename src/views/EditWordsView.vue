<template>
  <div>
    <h2>Editar Palabras Añadidas</h2>
    <div v-for="(words, category) in addedWords" :key="category">
      <h3>{{ category }}</h3>
      <ul>
        <li v-for="word in words" :key="word">
          <span v-if="editingWord !== word">{{ word }}</span>
          <input v-else v-model="newWordValue" @keyup.enter="saveEdit(category, word)" />
          <button @click="editWord(word)">Editar</button>
          <button @click="deleteWord(category, word)">Eliminar</button>
        </li>
      </ul>
    </div>
    <button @click="$router.push('/')">Volver</button>
  </div>
</template>

<script setup>
import * as wordService from '@/services/wordService.js';
import { onMounted, ref } from 'vue';

const addedWords = ref({});
const editingWord = ref(null);
const newWordValue = ref('');

function loadAddedWords() {
  addedWords.value = wordService.getAddedWords();
}

onMounted(loadAddedWords);

function deleteWord(category, word) {
  if (confirm(`¿Seguro que quieres eliminar "${word}"?`)) {
    const result = wordService.deleteWord(category, word);
    if (result.success) {
      loadAddedWords();
    } else {
      alert(result.message);
    }
  }
}

function editWord(word) {
  editingWord.value = word;
  newWordValue.value = word;
}

function saveEdit(category, oldWord) {
  const result = wordService.updateWord(category, oldWord, newWordValue.value);
  if (result.success) {
    editingWord.value = null;
    newWordValue.value = '';
    loadAddedWords();
  } else {
    alert(result.message);
  }
}
</script>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}
li {
  margin: 0.5rem 0;
  display: flex;
  align-items: center;
  gap: 1rem;
}
</style>
