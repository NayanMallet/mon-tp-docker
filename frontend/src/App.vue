<script setup lang="ts">
import { ref, onMounted } from 'vue'

const message = ref('Chargement...')

onMounted(async () => {
    try {
        const res = await fetch('/api')
        const data = await res.json()
        message.value = data.message
    } catch (error) {
        console.error('Erreur lors de la récupération des données', error)
        message.value = 'Erreur de connexion au backend ❌'
    }
})
</script>

<template>
    <main style="text-align: center; margin-top: 50px; font-family: sans-serif;">
        <h1>TP Docker Compose - Monorepo</h1>
        <div style="padding: 20px; border: 2px solid #42b883; border-radius: 8px; display: inline-block;">
            <h2>Réponse de l'API :</h2>
            <p style="font-size: 1.5em; font-weight: bold; color: #35495e;">
                {{ message }}
            </p>
        </div>
    </main>
</template>