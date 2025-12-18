import { createRouter, createWebHistory } from 'vue-router'
import LobbyZona from '../views/LobbyZona.vue'


const routes = [
{
path: '/zone/:id',
name: 'LobbyZona',
component: LobbyZona
}
]


export default createRouter({
history: createWebHistory(),
routes
})
import { useRouter } from 'vue-router'


const router = useRouter()


function completarZona(index) {
if (!zonas.value[index].desbloqueada) return


router.push(`/zone/${zonas.value[index].id}`)
}