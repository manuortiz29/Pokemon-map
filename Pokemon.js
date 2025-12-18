<template>
<div class="container">
<PokemonCard
nombre="Pikachu"
sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png"
tipo="Eléctrico"
/>


<PokemonCard
nombre="Charmander"
sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/4.png"
tipo="Fuego"
/>


<PokemonCard
nombre="Bulbasaur"
sprite="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png"
tipo="Planta"
/>
</div>
</template>


<script setup>
import PokemonCard from './components/PokemonCard.vue'
</script>


<style>
.container {
display: flex;
gap: 20px;
padding: 20px;
}
</style>