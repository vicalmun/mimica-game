<template>
  <div class="modal-overlay" @click.self="close">
    <div class="modal-content">
      <h2>Instrucciones del Juego</h2>
      <p>
        ¡Bienvenido a Mímica! El objetivo es que tu equipo adivine la palabra o frase que estás actuando.
      </p>
      <h3>Reglas Básicas:</h3>
      <ul>
        <li>No se puede hablar.</li>
        <li>No se pueden señalar objetos en la habitación.</li>
        <li>Puedes hacer gestos y sonidos (sin palabras).</li>
      </ul>
      <h3>Cómo Jugar:</h3>
      <ol>
        <li>Formen dos o más equipos.</li>
        <li>Decidan el tiempo por turno (recomendado: 1-2 minutos).</li>
        <li>Un jugador de un equipo toma el rol de actor.</li>
        <li>El actor elige una categoría y empieza a actuar la palabra que aparece.</li>
        <li>Si el equipo adivina, gana un punto.</li>
        <li>Alternen turnos entre equipos.</li>
      </ol>
      
      <h3>Participantes:</h3>
      <div v-for="(player, index) in players" :key="index">
        <input type="checkbox" v-model="player.acted" />
        <span :style="{ textDecoration: player.acted ? 'line-through' : 'none' }">{{ player.name }}</span>
      </div>
      <input v-model="newPlayerName" @keyup.enter="addPlayer" placeholder="Añadir participante" />
      <button @click="addPlayer">Añadir</button>

      <button @click="close" class="close-button">Cerrar</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const emit = defineEmits(['close']);

const players = ref([
  { name: 'Jugador 1', acted: false },
  { name: 'Jugador 2', acted: false },
]);
const newPlayerName = ref('');

function addPlayer() {
  if (newPlayerName.value.trim()) {
    players.value.push({ name: newPlayerName.value.trim(), acted: false });
    newPlayerName.value = '';
  }
}

function close() {
  emit('close');
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
}
.modal-content {
  background: var(--color-background);
  padding: 2rem;
  border-radius: 8px;
  max-width: 500px;
  width: 90%;
}
.close-button {
  margin-top: 1rem;
}
</style>
