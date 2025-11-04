<template>
  <div>
    <button @click="showInstructions = true" class="top-left-button">Instrucciones</button>
    <InstructionsModal v-if="showInstructions" @close="showInstructions = false" />

    <h1>Categorías</h1>
    <div class="category-grid">
      <div
        v-for="category in categories"
        :key="category"
        class="category-card"
        @click="selectCategory(category)"
      >
        {{ category }}
      </div>
      <div class="category-card random" @click="selectCategory('random')">
        Aleatorio de categorías
      </div>
    </div>

    <div class="management-section">
      <div class="add-word-form">
        <input v-model="newWord" placeholder="Añadir nueva palabra" @keyup.enter="addWord" />
        <button @click="addWord">Añadir</button>
      </div>
      
      <div class="actions">
        <button @click="$router.push('/edit-words')">Editar palabras</button>
        <button @click="wordService.exportWords()">Exportar</button>
        <button @click="triggerImport">Importar</button>
        <input type="file" ref="importInput" @change="handleImport" style="display: none" accept=".json" />
        <button @click="resetWords" class="danger">Resetear palabras añadidas</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import InstructionsModal from '@/components/InstructionsModal.vue';
import * as wordService from '@/services/wordService.js';
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';

const categories = ref([]);
const newWord = ref('');
const router = useRouter();
const showInstructions = ref(false);
const importInput = ref(null);

function updateCategories() {
  const allCategories = wordService.getCategories();
  categories.value = Object.keys(allCategories);
}

onMounted(() => {
  updateCategories();
});

function selectCategory(category) {
  router.push({ name: 'WordView', params: { category } });
}

function addWord() {
  if (newWord.value) {
    const result = wordService.addWord(newWord.value);
    if (result.success) {
      newWord.value = '';
      alert('Palabra añadida a la categoría "Usuario"!');
      updateCategories(); // Refresh categories to show 'Usuario' if it's new
    } else {
      alert(result.message);
    }
  }
}

function resetWords() {
  if (confirm('¿Estás seguro de que quieres borrar todas las palabras añadidas?')) {
    wordService.resetAddedWords();
    alert('Palabras reseteadas.');
    updateCategories();
  }
}

function triggerImport() {
  importInput.value.click();
}

async function handleImport(event) {
  const file = event.target.files[0];
  if (file) {
    try {
      const result = await wordService.importWords(file);
      if (result.success) {
        alert('Palabras importadas correctamente.');
        updateCategories();
      } else {
        alert(result.message);
      }
    } catch (error) {
      alert(error.message);
    }
  }
}
</script>

<style scoped>
.top-left-button {
  position: absolute;
  top: 1rem;
  left: 1rem;
}
.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
  margin: 2rem;
}
.category-card {
  padding: 2rem;
  border: 1px solid var(--color-border);
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  background-color: var(--color-background-soft);
  transition: background-color 0.3s;
}
.category-card:hover {
  background-color: var(--color-border-hover);
}
.category-card.random {
  background-color: #d4edda;
  border-color: var(--vt-c-green);
}
.management-section {
  margin-top: 2rem;
  padding: 1rem;
  border-top: 1px solid #eee;
}
.add-word-form {
    display: flex;
    flex-direction: row;
    gap: 1rem;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    flex-wrap: wrap;
}

.actions {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: center;
    margin-bottom: 1rem;
    flex-wrap: wrap;
}
</style>
