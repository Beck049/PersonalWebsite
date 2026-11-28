<template>
    <div class="card" ref="card" :class="{flipped: isFlipped}" @click="toggleFlip">
        <div class="card-front">
            <div class="bg-img"></div>
            <div class="head-group">
                <div class="head-group__img"></div>
                <div class="head-group__name">Beck Xiao</div>
                <div class="social-icons">
                    <i> <SocialMediaLink fileName="Github.png" url="https://github.com/Beck049" /> </i>
                    <i> <SocialMediaLink fileName="Linkedin.png" url="https://www.linkedin.com/in/%E6%96%87%E6%94%BF-beck-hsiao-%E8%95%AD-045318207/" /> </i>
                    <i> <SocialMediaLink fileName="Youtube.png" url="https://youtube.com" /> </i>
                </div>
            </div>
            <div v-if="lang==0">
                <ul class="data-group__title">
                    <li>叡揚資訊股份有限公司｜助理程式設計師</li>
                    <li>國立清華大學｜資訊工程學系 碩士</li>
                </ul>
                <div class="data-group__descript">
                    我是一名對資訊技術充滿熱情的學生，專注於軟體開發、機器學習與資安研究。擁有豐富的專案經驗，如「師大資工線上申請系統」、醫療影像分析與遊戲開發，並具備專案管理與團隊協作能力，樂於迎接技術挑戰並持續精進。
                </div>
            </div>
            <div v-if="lang==1">
                <ul class="data-group__title">
                    <li>GSS Corp.｜Assistant Software Engineer</li>
                    <li>NTHU｜M.S. in Computer Science</li>
                </ul>
                <div class="data-group__descript">
                    Computer science student passionate about software development, machine learning, and cybersecurity. Experienced in web systems, medical image analysis, and game development. Always eager to tackle new challenges and grow through hands-on projects.
                </div>
            </div>
            <div class="tag-group">
                <Tag name="Python"/>
                <Tag name="Vue.js"/>
                <Tag name="MySQL"/>
            </div>
        </div>
        <div class="card-back">
            <img src="/icons/qrcode.png" width="300"/>
        </div>
    </div>
</template>

<script setup lang="ts">
import SocialMediaLink from '../components/SocialMediaLink.vue'
import Tag from '../components/Tag.vue'
import { ref, onMounted, onUnmounted } from "vue"
</script>

<script lang="ts">
export default {
    props: {
        lang: {
            type: Number,
            required: true,
        }
    }
}

// Card Animation
const card = ref<HTMLElement | null>(null);
const isFlipped = ref(false);

const toggleFlip = () => {
    isFlipped.value = !isFlipped.value;
    if(card.value){
        card.value.style.transform="";
    }
}

const handleMouseMove = (event: MouseEvent) => {
    if (!card.value || isFlipped.value) return;

    const { left, top, width, height } = card.value.getBoundingClientRect();
    const x = event.clientX - left;
    const y = event.clientY - top;

    const rotateX = ((y / height) * 45 - 20).toFixed(2);
    const rotateY = ((x / width) * 45 - 15).toFixed(2);

    card.value.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
};

const resetCard = () => {
    if (card.value && !isFlipped.value) {
        card.value.style.transform = `rotateX(0deg) rotateY(0deg)`;
    }
};

onMounted(() => {
    if (card.value) {
        card.value.addEventListener("mousemove", handleMouseMove);
        card.value.addEventListener("mouseleave", resetCard);
        console.log(card.value);
    }
});

onUnmounted(() => {
    if (card.value) {
        card.value.removeEventListener("mousemove", handleMouseMove);
        card.value.removeEventListener("mouseleave", resetCard);
    }
});

</script>

<style scoped>
/* Card Animation */
.card {
    width: 340px;
    height: 600px;
    border: 1px solid rgba(34, 211, 238, 0.28);
    border-radius: 20px;
    background: linear-gradient(155deg, rgba(16, 23, 38, 0.94), rgba(9, 12, 18, 0.98));
    box-shadow:
        0 20px 50px rgba(0, 0, 0, 0.6),
        0 0 30px rgba(34, 211, 238, 0.08);
    transition: transform 0.1s linear, box-shadow 0.3s ease, border-color 0.3s ease;
    transform-style: preserve-3d;
    cursor: pointer;
}
.card:hover {
    border-color: rgba(34, 211, 238, 0.5);
    box-shadow:
        0 24px 60px rgba(0, 0, 0, 0.7),
        0 0 36px rgba(34, 211, 238, 0.15);
}
@media (max-width: 320px){
    .card {
        width: 340px;
    }
}
.card.flipped {
    transform: rotateY(180deg);
}

.card-front, .card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 20px;
    padding: 22px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-end;
    backface-visibility: hidden;
}

.card-back {
    display: flex;
    justify-content: center;
    align-items: center;
    background: linear-gradient(155deg, #0f172a, #090c12);
    border: 1px solid rgba(34, 211, 238, 0.3);
    transform: rotateY(180deg);
}

.card-back img {
    background: #ffffff;
    padding: 12px;
    border-radius: 14px;
    box-shadow: 0 0 24px rgba(34, 211, 238, 0.2);
}

/* Head Group */
.head-group {
    display: grid;
    place-items: center;
    gap: 10px;
    padding: 12px;
}

.head-group__img {
    width: 150px;
    height: 150px;
    background:
      radial-gradient(circle at 35% 30%, rgba(34, 211, 238, 0.25), rgba(15, 23, 42, 0.95) 70%);
    border: 2px solid rgba(34, 211, 238, 0.45);
    box-shadow: 0 0 28px rgba(34, 211, 238, 0.18), inset 0 0 24px rgba(34, 211, 238, 0.1);
    border-radius: 100px;
}

.head-group__name {
    font-size: 24px;
    font-weight: 800;
    letter-spacing: -0.02em;
    color: var(--gray-text);
}

/* Data Group */
.data-group {
    height: 30%;
    display: grid;
    place-items: center;
    align-items: start;
}
.data-group__title {
    font-family: var(--font-mono);
    font-size: 0.82rem;
    font-weight: 600;
    color: var(--primary);
    padding: 0px;
    line-height: 1.6;
}

.data-group__descript {
    color: var(--content-color);
    font-size: 0.88rem;
    line-height: 1.65;
    padding: 12px 0px;
}

ul {
    list-style-type: none;
    padding: 0px;
}

/* Social Icons */
.social-icons {
    display: flex;
    gap: 10px;
}

.social-icons i {
    font-size: 1.5rem;
    cursor: pointer;
}

.tag-group {
    width: 100%;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    gap: 8px;
    padding: 8px 0;
}
</style>
