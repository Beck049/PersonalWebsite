<script setup lang="ts">
const props = defineProps<{
  rnafoldingUrl?: string
  quizVaultUrl?: string
  omniKitUrl?: string
}>()

const tools = [
  {
    id: 'rnafolding',
    Display: true,
    title: 'RNAfolding',
    subtitle: 'CDS Folding',
    description: '查看線性與環狀 RNA 的二級結構。',
    urlProp: 'rnafoldingUrl',
    icon: {
      type: 'fill',
      content: `<g transform="rotate(27 12 12)"><rect x="4.5" y="7.5" width="2" height="9" rx="1" /><rect x="8.8" y="3" width="2" height="18" rx="1" /><rect x="13.2" y="3" width="2" height="18" rx="1" /><rect x="17.5" y="7.5" width="2" height="9" rx="1" /></g>
      `,
    },
  },
  {
    id: 'quiz-vault',
    Display: false,
    title: 'Quiz Vault',
    subtitle: '歷屆考卷',
    description: '搜尋歷屆考卷、瀏覽題目並展開解答。',
    urlProp: 'quizVaultUrl',
    icon: {
      type: 'stroke',
      content:
        '<path d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3a6 6 0 0 1 6 6 6 6 0 0 1 6-6h3a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4a5 5 0 0 0-5 3 5 5 0 0 0-5-3z" />',
    },
  },
  {
    id: 'omnikit',
    Display: true,
    title: 'OmniKit',
    subtitle: '線上工具箱',
    description: '在瀏覽器中格式化 JSON、轉換圖片格式或預覽 3D 模型。',
    urlProp: 'omniKitUrl',
    icon: {
      type: 'stroke',
      content: '<path d="m12 2 10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5" />',
    },
  },
] as const

const visibleTools = tools.filter((tool) => tool.Display)
</script>

<template>
  <div class="what-i-do">
    <ul class="what-i-do-list" aria-label="Web 工具" role="list">
      <li v-for="tool in visibleTools" :key="tool.id">
        <component
          :is="props[tool.urlProp] ? 'a' : 'article'"
          :href="props[tool.urlProp] || undefined"
          class="what-i-do-card"
          :class="'what-i-do-card--' + tool.id"
        >
          <header class="what-i-do-card-header">
            <span class="what-i-do-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                :fill="tool.icon.type === 'fill' ? 'currentColor' : 'none'"
                :stroke="tool.icon.type === 'stroke' ? 'currentColor' : 'none'"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                v-html="tool.icon.content"
              />
            </span>
            <h2 class="what-i-do-title">
              {{ tool.title }} <span>– {{ tool.subtitle }}</span>
            </h2>
          </header>
          <p class="what-i-do-description">{{ tool.description }}</p>
        </component>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.what-i-do {
  box-sizing: border-box;
  width: 100%;
  padding: clamp(2rem, 7vw, 6rem) clamp(1rem, 4vw, 2.5rem);
  color-scheme: light dark;
  background-color: var(--bg-color-1, light-dark(#f4f7f8, #141414));
}

[data-theme='light'] .what-i-do {
  color-scheme: light;
}

[data-theme='dark'] .what-i-do {
  color-scheme: dark;
}

.what-i-do-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 21rem), 1fr));
  gap: clamp(1.25rem, 3vw, 2rem);
  max-width: 78rem;
  margin: 0 auto;
  padding: 0;
  list-style: none;
}

.what-i-do-list > li {
  display: flex;
  min-width: 0;
}

.what-i-do-card {
  box-sizing: border-box;
  display: grid;
  flex: 1;
  min-width: 0;
  min-height: clamp(13.75rem, 25vw, 16rem);
  grid-template-rows: auto 1fr;
  gap: 1rem;
  padding: clamp(1.125rem, 3vw, 1.75rem);
  border: 1px solid var(--tool-border);
  border-radius: 1.875rem;
  background: var(--tool-surface);
  color: var(--tool-ink);
  text-decoration: none;
}

.what-i-do-card--rnafolding {
  --tool-surface: light-dark(#fff, #192622);
  --tool-border: light-dark(#c3d6ce, #526c61);
  --tool-ink: light-dark(#182e29, #e7f1ec);
  --tool-muted: light-dark(#526962, #a5bdb3);
  --tool-accent: light-dark(#146253, #8adac5);
  --tool-icon-surface: light-dark(#e7f3ec, #202f2a);
  font-family: 'Avenir Next', Avenir, system-ui, sans-serif;
}

.what-i-do-card--quiz-vault {
  --tool-surface: light-dark(#fff, #151e2e);
  --tool-border: light-dark(#bfdbfe, #46566e);
  --tool-ink: light-dark(#0f172a, #edf3fc);
  --tool-muted: light-dark(#475569, #b8c7dd);
  --tool-accent: light-dark(#1d4ed8, #9abfff);
  --tool-icon-surface: light-dark(#eff6ff, #1b2b48);
  font-family: system-ui, sans-serif;
}

.what-i-do-card--omnikit {
  --tool-surface: light-dark(#fff, #1c1e1e);
  --tool-border: light-dark(#dedfdc, #363b38);
  --tool-ink: light-dark(#1a1c1e, #efefeb);
  --tool-muted: light-dark(#535957, #bac0bb);
  --tool-accent: light-dark(#2949ba, #9bb1ff);
  --tool-icon-surface: light-dark(#eef1ff, #252c42);
  font-family: system-ui, sans-serif;
}

.what-i-do-card-header {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: center;
  gap: clamp(0.75rem, 3vw, 1.75rem);
}

.what-i-do-icon {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  width: clamp(4rem, 15vw, 6rem);
  aspect-ratio: 1;
  border: 1px solid var(--tool-border);
  border-radius: 50%;
  background: var(--tool-icon-surface);
  color: var(--tool-accent);
}

.what-i-do-icon svg {
  width: 40%;
}

.rna-mark {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  rotate: 27deg;
}

.rna-mark i {
  width: 0.2rem;
  height: 1.5rem;
  border-radius: 1rem;
  background: currentColor;
}

.rna-mark i:first-child,
.rna-mark i:last-child {
  height: 0.75rem;
}

.what-i-do-title {
  margin: 0;
  font-size: clamp(1.25rem, 3.5vw, 1.625rem);
  font-weight: 750;
  line-height: 1.25;
  overflow-wrap: anywhere;
}

.what-i-do-title span {
  color: var(--tool-accent);
  font-weight: 650;
}

.what-i-do-description {
  align-self: center;
  margin: 0;
  color: var(--tool-muted);
  font-size: clamp(0.875rem, 2.5vw, 1rem);
  line-height: 1.55;
  text-align: center;
}

.what-i-do-card:is(:hover, :focus-visible) {
  border-color: var(--tool-accent);
  background-image: linear-gradient(
    135deg,
    color-mix(in srgb, var(--tool-accent) 13%, var(--tool-surface)),
    var(--tool-surface) 75%
  );
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--tool-accent) 22%, transparent),
    0 12px 28px color-mix(in srgb, var(--tool-accent) 17%, transparent);
}

.what-i-do-card:is(:hover, :focus-visible) .what-i-do-icon {
  border-color: var(--tool-accent);
  background: var(--tool-accent);
  color: var(--tool-surface);
  box-shadow: 0 0 0 5px color-mix(in srgb, var(--tool-accent) 16%, transparent);
}

.what-i-do-card:is(:hover, :focus-visible) .what-i-do-title {
  color: var(--tool-accent);
}

a.what-i-do-card:is(:hover, :focus-visible) .what-i-do-title {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

a.what-i-do-card:focus-visible {
  outline: 2px solid var(--tool-accent);
  outline-offset: 3px;
}
</style>
