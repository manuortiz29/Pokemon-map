<template>
>
<span class="numero">{{ index + 1 }}</span>
</div>
</div>
</template>


<script setup>
import { ref } from 'vue'


const zonas = ref([
{ id: 1, desbloqueada: true },
{ id: 2, desbloqueada: false },
{ id: 3, desbloqueada: false },
{ id: 4, desbloqueada: false }
])


function completarZona(index) {
if (!zonas.value[index].desbloqueada) return


if (zonas.value[index + 1]) {
zonas.value[index + 1].desbloqueada = true
}
}
</script>


<style>
.map {
display: flex;
flex-direction: column;
align-items: center;
gap: 30px;
padding: 40px;
}


.zona {
width: 80px;
height: 80px;
border-radius: 50%;
background: #58cc02;
display: flex;
align-items: center;
justify-content: center;
font-size: 1.5rem;
font-weight: bold;
color: white;
cursor: pointer;
box-shadow: 0 4px 0 #3aa800;
}


.zona:active {
transform: translateY(4px);
box-shadow: none;
}


.zona.bloqueada {
background: #ccc;
box-shadow: 0 4px 0 #999;
cursor: not-allowed;
}
</style>