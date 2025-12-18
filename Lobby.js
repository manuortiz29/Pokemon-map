<template>
<div class="lobby">
<h2>Lobby de la Zona {{ id }}</h2>


<ul>
<li>Hablar con NPCs</li>
<li>Entrenadores online</li>
<li>Captura de Pokémon</li>
<li>Misiones de la zona</li>
<li>PVP (próximamente)</li>
</ul>
</div>
</template>


<script setup>
import { useRoute } from 'vue-router'


const route = useRoute()
const id = route.params.id
</script>


<style>
.lobby {
padding: 20px;
}
</style>
