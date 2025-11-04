<template>
  <div class="word-container">
    <div v-if="currentWord" class="word-display">
      {{ currentWord }}
    </div>
    <div v-else class="word-display">
      No hay palabras en esta categoría.
    </div>
    <div class="navigation">
      <button @click="prevWord">Anterior</button>
      <button @click="nextWord">Siguiente</button>
      <button @click="goHome">Volver a categorías</button>
    </div>
  </div>
</template>

<script setup>
import { categories as initialCategories } from '@/data/words.js';
import * as wordService from '@/services/wordService.js';
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();
const words = ref([]);
const currentIndex = ref(0);
const currentWord = ref('');

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function setupCategory(category) {
  const allCategories = wordService.getCategories();
  let wordList = [];

  if (category === 'random') {
    for (const cat in allCategories) {
      // Incluir la categoría 'Usuario' siempre
      if (initialCategories.hasOwnProperty(cat) || cat === 'Usuario') {
        const shuffled = shuffle([...allCategories[cat]]);
        wordList.push(...shuffled.slice(0, 10));
      }
    }
    wordList = shuffle(wordList);
  } else {
    wordList = allCategories[category] ? [...allCategories[category]] : [];
  }

  words.value = wordList;
  if (words.value.length > 0) {
    currentIndex.value = 0;
    currentWord.value = words.value[0];
  } else {
    currentWord.value = null;
  }
}

onMounted(() => {
  setupCategory(route.params.category);
});

watch(() => route.params.category, (newCategory) => {
  setupCategory(newCategory);
});

function nextWord() {
  if (words.value.length > 0) {
    currentIndex.value = (currentIndex.value + 1) % words.value.length;
    currentWord.value = words.value[currentIndex.value];
  }
}

function prevWord() {
  if (words.value.length > 0) {
    currentIndex.value = (currentIndex.value - 1 + words.value.length) % words.value.length;
    currentWord.value = words.value[currentIndex.value];
  }
}

function goHome() {
  router.push({ name: 'Home' });
}
</script>

<style scoped>
.word-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 80vh;
}
.word-display {
  font-size: 4rem;
  font-weight: bold;
  margin-bottom: 2rem;
  text-align: center;
}
.navigation {
  display: flex;
  gap: 1rem;
}
</style>
