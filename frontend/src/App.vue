<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const message = ref('AWAITING_SIGNAL...')
const cursorX = ref(0)
const cursorY = ref(0)
const dotX = ref(0)
const dotY = ref(0)

const isLoaded = ref(false)

const handleMouseMove = (e: MouseEvent) => {
    cursorX.value = e.clientX
    cursorY.value = e.clientY
}

let animationFrameId: number

const animateCursor = () => {
    // easing for the trailing dot
    dotX.value += (cursorX.value - dotX.value) * 0.15
    dotY.value += (cursorY.value - dotY.value) * 0.15
    animationFrameId = requestAnimationFrame(animateCursor)
}

onMounted(async () => {
    window.addEventListener('mousemove', handleMouseMove)
    animateCursor()
    
    // Simulate initial boot sequence for effect
    setTimeout(async () => {
        try {
            const res = await fetch('/api')
            const data = await res.json()
            message.value = data.message
            isLoaded.value = true
        } catch (error) {
            console.error('Erreur', error)
            message.value = 'ERR_CONNECTION_REFUSED'
            isLoaded.value = true
        }
    }, 1500)
})

onUnmounted(() => {
    window.removeEventListener('mousemove', handleMouseMove)
    cancelAnimationFrame(animationFrameId)
})
</script>

<template>
    <!-- Custom Cursor elements -->
    <div 
        class="fixed top-0 left-0 w-8 h-8 rounded-full border-2 border-neon pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference transition-transform duration-75 hidden sm:block"
        :style="{ left: `${cursorX}px`, top: `${cursorY}px` }"
    ></div>
    <div 
        class="fixed top-0 left-0 w-2 h-2 bg-accent rounded-full pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 hidden sm:block"
        :style="{ left: `${dotX}px`, top: `${dotY}px` }"
    ></div>

    <div class="noise-bg"></div>

    <main class="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden py-20 px-6 sm:px-12">
        
        <!-- Background elements -->
        <div class="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-neon/20 rounded-full blur-[100px] -z-10 animate-pulse-slow"></div>
        <div class="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-accent/10 rounded-full blur-[80px] -z-10 animate-pulse-slow" style="animation-delay: -2s;"></div>

        <!-- Marquee Background Text -->
        <div class="absolute top-10 w-[200%] flex overflow-hidden opacity-5 pointer-events-none select-none z-0">
            <div class="animate-marquee whitespace-nowrap text-[12vw] font-bold tracking-tighter">
                MONOREPO DOCKER COMPOSE VITE VUE EXPRESS NODE &nbsp;
            </div>
            <div class="animate-marquee whitespace-nowrap text-[12vw] font-bold tracking-tighter" style="animation-delay: -7.5s;">
                MONOREPO DOCKER COMPOSE VITE VUE EXPRESS NODE &nbsp;
            </div>
        </div>

        <!-- Main Content -->
        <div class="relative z-10 w-full max-w-4xl flex flex-col gap-12">
            
            <header class="flex flex-col items-start gap-2 border-l-4 border-neon pl-6">
                <p class="font-mono text-neon text-sm sm:text-base uppercase tracking-widest">System Status: <span class="animate-pulse">Online</span></p>
                <h1 class="text-5xl sm:text-7xl font-bold uppercase tracking-tighter hover-glitch transition-colors">
                    Docker <br/><span class="text-transparent bg-clip-text bg-gradient-to-r from-neon to-accent">Monorepo</span>
                </h1>
            </header>

            <div class="glass-panel p-8 sm:p-12 rounded-2xl flex flex-col gap-6 relative group overflow-hidden transition-all duration-500 hover:border-neon/50 hover:shadow-[0_0_40px_rgba(66,184,131,0.2)]">
                <!-- Decorative grid lines inside panel -->
                <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

                <div class="flex items-center justify-between border-b border-white/10 pb-4 relative z-10">
                    <h2 class="font-mono text-lg sm:text-xl text-white/70">API_RESPONSE</h2>
                    <div class="flex gap-2">
                        <div class="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div class="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div class="w-3 h-3 rounded-full bg-neon/50"></div>
                    </div>
                </div>

                <div class="relative z-10 min-h-[100px] flex items-center">
                    <p 
                        class="font-mono text-2xl sm:text-4xl w-full break-words font-bold"
                        :class="[
                            isLoaded ? 'text-neon' : 'text-accent animate-pulse',
                            message === 'ERR_CONNECTION_REFUSED' ? '!text-red-500' : ''
                        ]"
                    >
                        > {{ message }}<span class="animate-ping inline-block w-3 h-8 ml-2 bg-neon align-middle" v-if="!isLoaded"></span>
                    </p>
                </div>
            </div>

            <div class="flex flex-wrap gap-4 font-mono text-xs sm:text-sm text-white/40 justify-end">
                <span>[STACK: VUE3+VITE+TS+TAILWIND]</span>
                <span>[ENV: DEVELOPMENT]</span>
            </div>
        </div>

    </main>
</template>
