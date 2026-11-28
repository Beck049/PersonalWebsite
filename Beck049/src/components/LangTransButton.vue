<template>
<div class="lang-container">
    <div class="lang-button" @click="toggleText">
        <img src="/icons/Lang.png" alt="Language Icon" />
    </div>
    <div class="lang-text" v-if="showText">
        <div class="dropdown-button" @click="toggleDropdown(0)" v-if="isOpen|(lang==0)">
            中文 ▽
        </div>
        <div class="dropdown-button" @click="toggleDropdown(1)" v-if="isOpen|(lang==1)">
            English ▽
        </div>
    </div>
</div>
</template>

<script setup>
import { ref } from 'vue'

// 定義回傳 Parent Node 事件
const emit = defineEmits(['updateLang'])

const showText = ref(false)
const isOpen = ref(false)

const lang = ref(0)
const langList = ['Chinese', 'English']

const toggleText = () => {
    showText.value = !showText.value
    isOpen.value = false
}

const toggleDropdown = (input) => {
    isOpen.value = !isOpen.value
    lang.value = input
    if (!isOpen.value) { 
        console.log(langList[lang.value])
        showText.value = 0
    }
    emit('updateLang', lang.value) // 這裡發送事件，把 lang.value 傳出去
}
</script>

<style scoped>
.lang-container {
    position: fixed;
    bottom: 20px;
    right: 20px;
    display: flex;
    align-items: center;
    background: rgba(15, 22, 36, 0.9);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(34, 211, 238, 0.35);
    border-radius: 25px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.5), 0 0 16px rgba(34, 211, 238, 0.12);
    z-index: 999;
    transition: border-color 0.25s ease, box-shadow 0.25s ease;
}
.lang-container:hover {
    border-color: var(--primary);
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.6), 0 0 20px rgba(34, 211, 238, 0.24);
}

.lang-button {
    width: 48px;
    height: 48px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}
.lang-button img {
    width: 26px;
    height: 26px;
    filter: invert(1) brightness(0.92);
}

.lang-text {
    font-family: var(--font-mono);
    padding: 8px 16px 8px 4px;
    font-size: 14px;
    color: var(--gray-text);
    cursor: pointer;
}

.dropdown-button {
    padding: 3px 6px;
    border-radius: 6px;
    transition: color 0.2s ease, background-color 0.2s ease;
}
.dropdown-button:hover {
    color: var(--primary);
    background: rgba(34, 211, 238, 0.1);
}
</style>
