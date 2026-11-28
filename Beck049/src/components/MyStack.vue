<template>
  <div class="my-stack column">
    <div class="my-stack-head">
      <div class="person border" v-bind:ref="setRefs">
        <h3>Beck Xiao</h3>
        <p><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" 
            stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-accent" 
            height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
            <rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect>
            <polyline points="3,6 12,13 21,6"></polyline></svg>                
            beckxiao2001323@gmail.com</p>
        <p><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-accent" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
        Taipei, Taiwan</p>
        <p><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-accent" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
            3+ year working experience</p>
        <p><svg stroke="currentColor" fill="none" stroke-width="2" viewBox="0 0 24 24" 
            stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5 text-accent" 
            height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M4.5 9h15"></path>
            <path d="M4.5 15h15"></path>
            <path d="M12 3a12 12 0 0 1 0 18"></path>
            <path d="M12 3a12 12 0 0 0 0 18"></path></svg>
        Chinese, English</p>                
      </div>
      <div class="column">
        <div class="row">
          <div class="exp-level border" v-bind:ref="setRefs"><p>professional level</p><h2>Junior</h2></div>
          <div class="exp-level border" v-bind:ref="setRefs"><p>project completed</p><h2>5+</h2></div>
        </div>
        <div class="services border" v-bind:ref="setRefs">
          <h4>Service</h4>
          <p><span class="text-accent"> → </span>Full Stack Development</p>
          <p><span class="text-accent"> → </span>Web Design & Development</p>
          <p><span class="text-accent"> → </span>Cloud Architecture</p>
          <p><span class="text-accent"> → </span>Cybersecurity Related</p>
        </div>
      </div>
    </div>
    <div class="row">
      <div class="tech-stack-list border" v-bind:ref="setRefs">
        <div class="tech-stack-box" :class="{ floatUp: index === floatId }"
            v-for="(stack, index) in technologies" :key="index">
            <img :src="stack.src" />
        </div>
      </div>
    </div>
  </div>
</template>
  
<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import type { ComponentPublicInstance } from "vue";
// @ts-ignore
import { SeqAnimate } from "./utils/SeqAnimate.js"

// var for floating tech
const floatId = ref(0);
const technologies = [
  { name: "C", src: "/icons/tools/C.png" },
  { name: "C#", src: "/icons/tools/Csharp.png" },
  { name: "Python", src: "/icons/tools/Python.png" },
  { name: "Javascript", src: "/icons/tools/JS.png" },
  { name: "Typescript", src: "/icons/tools/TS.png" },
  { name: "Go", src: "/icons/tools/go.png" },
  { name: "git", src: "/icons/tools/git.png" },
  { name: "vuejs", src: "/icons/tools/vue.png" },
  { name: "reactjs", src: "/icons/tools/react.png" },
  { name: "nodejs", src: "/icons/tools/nodejs.png" },
  { name: "dotnet", src: "/icons/tools/dotnet.png" },
  { name: "mongo", src: "/icons/tools/mongo.png" },
  { name: "mysql", src: "/icons/tools/mysql.png" },
  { name: "docker", src: "/icons/tools/docker.png" },
  { name: "graphql", src: "/icons/tools/graphql.png" },
  { name: "figma", src: "/icons/tools/figma.png" },
  { name: "godot", src: "/icons/tools/Godot.png" },
  { name: "kali", src: "/icons/tools/kali.png" },
  { name: "ghidra", src: "/icons/tools/ghidra.png" },
  { name: "wireshark", src: "/icons/tools/wireshark.png" },
  { name: "burpSuite", src: "/icons/tools/burpSuite.png" },
  { name: "Jenkins", src: "/icons/tools/jenkins.png" },
  { name: "Playwright", src: "/icons/tools/Playwright.png" },
  { name: "grafana", src: "/icons/tools/grafana.png" },
];

const setFloat = () => {
  setTimeout(() => {
    floatId.value = (floatId.value + 1) % technologies.length;
    setFloat();
  }, 2000);
};

// var for Sequential Animation
const divRefs = ref<HTMLElement[]>([]);
const { observeElements, stopObserving, handleVisibilityChange } = SeqAnimate(divRefs);

const setRefs = (el: Element | ComponentPublicInstance | null) => {
  if (el instanceof HTMLElement && !divRefs.value.includes(el)) {
    divRefs.value.push(el);
  }
};

onMounted(() => {
  observeElements();
  document.addEventListener("visibilitychange", handleVisibilityChange);
  setFloat();
});

onBeforeUnmount(() => {
  stopObserving();
  document.removeEventListener("visibilitychange", handleVisibilityChange);
});
</script>

<style scoped>
.my-stack {
  align-items: center;
  background-color: var(--bg-color-1);
  background-image:
    radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.06) 0%, transparent 55%),
    linear-gradient(rgba(148, 163, 184, 0.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.025) 1px, transparent 1px);
  background-size: 100% 100%, 40px 40px, 40px 40px;
  padding: 4rem 1.5rem 5rem;
  border-top: 1px solid var(--border-subtle);
}
.my-stack-head {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
@media (min-width: 620px) {
  .my-stack-head {
    width: 100%;
    display: flex;
    flex-direction: row;
    gap: 20px;
  }
}
.my-stack > .my-stack-head,
.my-stack > .row {
  max-width: 840px;
  width: 100%;
}
h2 {
  font-family: var(--font-mono);
  color: var(--primary);
  font-size: 2.6rem;
  font-weight: 700;
  text-shadow: 0 0 20px rgba(34, 211, 238, 0.25);
}
h3 {
  color: var(--gray-text);
  font-size: 2.8rem;
  letter-spacing: -0.02em;
  margin-bottom: 0.75rem;
}
h4 {
  font-family: var(--font-mono);
  color: var(--primary);
  font-size: 1.35rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
}
p {
  color: var(--content-color);
  font-size: 0.96rem;
}
.row {
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 20px;
}
.column {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.border {
  background: var(--bg-surface);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  padding: 20px 26px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.38);
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  /* for animation */
  opacity: 0;
  transform: translateY(20px);
}
.border:hover {
  border-color: rgba(34, 211, 238, 0.35);
  box-shadow: 0 14px 36px rgba(0, 0, 0, 0.45), 0 0 24px rgba(34, 211, 238, 0.08);
}
.person {
  flex: 1;
}
.services {
  flex: 1;
}
.person p {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 8px;
  color: #cbd5e1;
}
.person p svg {
  color: var(--primary);
  flex-shrink: 0;
}
.person h3 {
  font-weight: 800;
}
.exp-level h2 {
  text-align: center;
  margin-top: 0.25rem;
}
.exp-level p {
  font-family: var(--font-mono);
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--content-color);
}
.exp-level {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
}
.services {
  flex-grow: 1;
}
.services p {
  padding: 3px 0;
  color: #cbd5e1;
}
.services .text-accent {
  font-family: var(--font-mono);
  color: var(--secondary);
  font-weight: 700;
}
.tech-stack-list {
  width: 100%;
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 18px;
  padding: 1.5rem;
  place-items: center;
}
@media (max-width: 760px) {
  .tech-stack-list {
    grid-template-columns: repeat(6, 1fr);
  }
}
@media (max-width: 520px) {
  .tech-stack-list {
    grid-template-columns: repeat(4, 1fr);
    gap: 14px;
    padding: 1.1rem;
  }
}
.tech-stack-box {
  width: min(64px, 100%);
  aspect-ratio: 1 / 1;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border-subtle);
  border-radius: 12px;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.35);
  transition: transform 0.6s ease-in-out, border-color 0.35s ease, box-shadow 0.35s ease, background-color 0.35s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}
.tech-stack-box img {
  max-width: 38px;
  max-height: 38px;
  object-fit: contain;
}
.tech-stack-box:hover,
.floatUp {
  transform: translateY(-8px);
  background: rgba(34, 211, 238, 0.08);
  border-color: rgba(34, 211, 238, 0.55);
  box-shadow: 0 8px 22px rgba(34, 211, 238, 0.2);
}
</style>
