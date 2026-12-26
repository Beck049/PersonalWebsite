<script setup lang="ts">
import { ref, onMounted } from "vue"
import DownloadCV from '../components/DownloadCV.vue'
import SocialMediaLink from '../components/SocialMediaLink.vue'
import WhatIDo from '../components/WhatIDo.vue'
import MyStack from '../components/MyStack.vue'

const titles = ["Software Engineer", "Fullstack Developer", "Cybersecurity Analyst"];
const displayText = ref("");
let i = 0, j = 0, isDeleting = false;

const typeEffect = () => {
  const curTitle = titles[i];
  if(isDeleting) {
    displayText.value = curTitle.substring(0, j--);
  } else {
    displayText.value = curTitle.substring(0, j++);
  }

  let speed = isDeleting? 100: 150;
  if(!isDeleting && j === curTitle.length+1){
    speed = 1000;
    isDeleting = true;
  } else if (isDeleting && j === 0){
    isDeleting = false;
    i = (i+1) % titles.length;
  }

  setTimeout(typeEffect, speed);
};

onMounted(() => {
  typeEffect();
});

</script>
<template>
  <div class="portfolio-container">
    <!-- Left Block -->
    <div class="left-block">
      <h1>Hi, I'm Beck Xiao</h1>
      <h2 id="titles">{{ displayText }}<span class="cursor">|</span></h2>
      <p>
        我是一名對資訊技術充滿熱情的學生，專注於軟體開發、機器學習與資安研究。擁有豐富的專案經驗，如「師大資工線上申請系統」、醫療影像分析與遊戲開發，並具備專案管理與團隊協作能力，樂於迎接技術挑戰並持續精進。
      </p>
      <div class="buttons">
        <DownloadCV />
        <div class="social-icons">
          <i> <SocialMediaLink fileName="Github.png" url="https://github.com/Beck049" /> </i>
          <i> <SocialMediaLink fileName="Linkedin.png" url="https://www.linkedin.com/in/%E6%96%87%E6%94%BF-beck-hsiao-%E8%95%AD-045318207/" /> </i>
          <!-- <i> <SocialMediaLink fileName="Youtube.png" url="https://youtube.com" /> </i> -->
        </div>
      </div>
    </div>

    <!-- Right Block -->
    <div class="right-block">
      <!-- Add content here if needed, or leave it as a styled empty block -->
    </div>
  </div>

  <WhatIDo rnafolding-url="/project/cdsfolding/" omni-kit-url="/project/omnikit/" />

  <MyStack/>

</template>

<style scoped>
.portfolio-container {
  display: flex;
  min-height: calc(100vh - 64px);
  width: 100%;
  background-color: var(--bg-color-1);
  background-image:
    radial-gradient(circle at 18% 30%, rgba(34, 211, 238, 0.09) 0%, transparent 45%),
    radial-gradient(circle at 82% 70%, rgba(129, 140, 248, 0.08) 0%, transparent 45%),
    linear-gradient(rgba(148, 163, 184, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.035) 1px, transparent 1px);
  background-size: 100% 100%, 100% 100%, 40px 40px, 40px 40px;
}

.left-block, .right-block {
  padding: 3rem 4rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.right-block {
  position: relative;
  overflow: hidden;
  align-items: center;
  border-left: 1px solid rgba(148, 163, 184, 0.1);
  background:
    radial-gradient(circle at 50% 50%, rgba(34, 211, 238, 0.12) 0%, rgba(52, 211, 153, 0.04) 40%, transparent 70%);
}

.right-block::before {
  content: '';
  position: absolute;
  width: min(460px, 84%);
  height: 310px;
  border-radius: 14px;
  background:
    radial-gradient(circle at 24px 20px, #ef4444 4.5px, transparent 5px),
    radial-gradient(circle at 42px 20px, #f59e0b 4.5px, transparent 5px),
    radial-gradient(circle at 60px 20px, #10b981 4.5px, transparent 5px),
    linear-gradient(180deg, rgba(30, 41, 59, 0.85) 0px, rgba(30, 41, 59, 0.85) 38px, rgba(10, 14, 23, 0.92) 39px, rgba(9, 12, 18, 0.96) 100%);
  border: 1px solid rgba(34, 211, 238, 0.28);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.65),
    0 0 40px rgba(34, 211, 238, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(12px);
}

.right-block::after {
  content: "beck049@cyber-node:~\A\A$ whoami\A  > Beck Xiao // CS M.S. @ NTHU\A\A$ cat /etc/focus.conf\A  [01] Full-Stack & Cloud Architecture\A  [02] Cybersecurity & Binary Analysis\A  [03] AI / Biomedical Algorithms\A\A$ status --live\A  ● READY_FOR_CHALLENGE";
  position: relative;
  z-index: 1;
  width: min(460px, 84%);
  padding: 54px 26px 24px;
  white-space: pre-wrap;
  font-family: var(--font-mono);
  font-size: 0.88rem;
  line-height: 1.55;
  color: #cbd5e1;
  text-shadow: 0 0 12px rgba(34, 211, 238, 0.15);
  box-sizing: border-box;
}

@media (max-width: 1200px) {
  .right-block {
    display: none;
  }

  .left-block {
    flex: none;
    width: 100%;
    min-height: calc(100vh - 64px);
    padding: 2rem 1.75rem;
  }
}

h1 {
  font-size: 3.8rem;
  line-height: 1.15;
  letter-spacing: -0.03em;
  font-weight: 800;
  background: linear-gradient(135deg, #f8fafc 25%, #94a3b8 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 0.5rem;
}

h2 {
  font-family: var(--font-mono);
  font-size: 1.75rem;
  color: var(--secondary);
  font-weight: 700;
  min-height: 2.5rem;
}

h2::before {
  content: '$ ';
  color: var(--primary);
  opacity: 0.85;
}

@media (max-width: 450px) {
  h1 {
    font-size: 2.8rem;
  }
  h2 {
    font-size: 1.3rem;
  }
}

.cursor {
  font-weight: 800;
  color: var(--primary);
  text-shadow: 0 0 10px rgba(34, 211, 238, 0.8);
  animation: blink 0.8s steps(2, start) infinite;
}
@keyframes blink {
  50% { opacity: 0; }
}

p {
  color: var(--content-color);
  font-size: 1.02rem;
  line-height: 1.8;
  margin: 1.25rem 0;
  max-width: 36rem;
}

.buttons {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin: 1.75rem 0rem;
}

.social-icons {
  display: flex;
  gap: 12px;
}

.social-icons i {
  font-size: 1.5rem;
  cursor: pointer;
}
</style>
