<script setup lang="ts">
import type { PropType } from 'vue'
import Tag from '../components/Tag.vue'

</script>
<template>
  <div class="project-section">
    <div class="project-head">
      <div class="project-period">{{period}}</div>
      <a class="project-title" :href="link" target="_blank" rel="noopener noreferrer">{{title}}</a>
      <div class="project-content">{{content}}</div>
      <div class="tag-group">
        <Tag :name="tags" v-for="(tags, index2) in tags" :key="index2" />
      </div>
    </div>
    
    <div class="project-frame" :style="{ backgroundImage: `url(${image})` }"></div>
  </div>
</template>

<script lang="ts">
  export default {
    props: {
      title: {
        type: String,
        required: true,
      },
      period: {
        type: String,
        required: true,
      },
      content: {
        type: String,
        required: true,
      },
      image: {
        type: String,
        required: true,
      },
      tags: {
        type: Array as PropType<string[]>,
      },
      link: {
        type: String,
      }
    },
  };
</script>

<style scoped>
.project-section {
  width: 100%;
  padding: 46px 150px;
  display: flex;
  flex-direction: row;
  align-content: center;
  justify-content: space-between;
  position: relative;
}

.project-period {
  font-family: var(--font-mono);
  font-size: 0.85rem;
  color: var(--secondary);
  margin-bottom: 4px;
}
.project-head {
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 60%;
  min-height: 300px;
  margin-right: -80px;
  position: relative;
  z-index: 2;
  bottom: 5px;
}
.project-content {
  background: rgba(12, 17, 29, 0.88);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(34, 211, 238, 0.22);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.55);
  padding: 1.25rem 1.4rem;
  border-radius: 12px;
  color: #cbd5e1;
  font-weight: 400;
  line-height: 1.75;
  margin-top: 8px;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
}
.project-section:hover .project-content {
  border-color: rgba(34, 211, 238, 0.45);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.65), 0 0 24px rgba(34, 211, 238, 0.08);
}
.project-title {
  font-size: 1.85rem;
  color: var(--gray-text);
  font-weight: 800;
  letter-spacing: -0.01em;
  transition: color 0.25s ease, text-shadow 0.25s ease;
}
.project-title:hover {
  color: var(--primary);
  text-shadow: 0 0 16px rgba(34, 211, 238, 0.35);
}

.project-frame {
  width: 500px;
  height: 300px;
  border-radius: 18px;
  border: 1px solid var(--border-subtle);
  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55);
  background-image: v-bind("`url(${image})`");
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  filter: brightness(0.84) contrast(1.06);
  position: absolute;
  right: 150px;
  z-index: 1;
  transform: scale(1);
  transform-origin: center;
  transition: transform 0.35s ease, filter 0.35s ease, border-color 0.35s ease;
}

.project-section:hover .project-frame {
  filter: brightness(0.96) contrast(1.06);
  border-color: rgba(34, 211, 238, 0.35);
}

.tag-group {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  align-items: center;
  gap: 8px;
  padding: 12px 2px;
}

@media (max-width: 1024px) {
  .project-section {
    padding: 36px 40px;
  }
  .project-frame {
    right: 40px;
    width: 420px;
  }
}

@media (max-width: 750px) {
  .project-section {
    gap: 10px;
    width: 100%;
    padding: 16px 0px;
    display: flex;
    flex-direction: column;
    align-content: center;
    justify-content: space-between;
    position: relative;
  }
  .project-head {
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 82%;
    min-height: 0px;
    margin-right: 0px;
    align-self: center;
    position: relative;
    z-index: 2;
    bottom: 0;
  }

  .project-frame {
    width: 500px;
    height: 300px;
    border-radius: 16px;
    background-image: v-bind("`url(${image})`");
    background-position: center;
    background-repeat: no-repeat;
    background-size: cover;
    position: relative;
    right: 0px;
    z-index: 1;
    transform: scale(1);
    transform-origin: center;
    align-self: center;
  }
  .project-title {
    font-size: 1.3rem;
  }
  .project-content {
    display: none;
  }
  .tag-group {
    display: none;
  }
}
</style>
