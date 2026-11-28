<script setup lang="ts">
import { ref } from 'vue';

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};
</script>

<template>
  <nav :class="['navbar', { hidden: isHidden }]">
    <div class="container">
      <RouterLink to="/"><div class="logo">Beck049.</div></RouterLink>
      <ul class="nav-links">
        <li><RouterLink to="/">Home</RouterLink></li>
        <li><RouterLink to="/portfolio">Portfolio</RouterLink></li>
        <li><RouterLink to="/project">Projects</RouterLink></li>
      </ul>
      <button class="contact-button">Contact Me</button>
      <button class="menu-button" @click="toggleMenu"></button>
    </div>
    <ul class="nav-links-mobile" v-show="isMenuOpen">
      <li><RouterLink to="/" @click="toggleMenu">Home</RouterLink></li>
      <li><RouterLink to="/portfolio" @click="toggleMenu">Portfolio</RouterLink></li>
      <li><RouterLink to="/project" @click="toggleMenu">Projects</RouterLink></li>
    </ul>
  </nav>
</template>
  
<script lang=ts>
  export default {
    name: "NavBar",
    data() {
      return {
        isHidden: false,
        lastScrollPosition: 0,
      };
    },
    methods: {
      handleScroll() {
        const currentScrollPosition = window.scrollY;
        this.isHidden =
          currentScrollPosition > this.lastScrollPosition && currentScrollPosition > 50;
        this.lastScrollPosition = currentScrollPosition;
      },
    },
    mounted() {
      window.addEventListener("scroll", this.handleScroll);
    },
    beforeUnmount() {
      window.removeEventListener("scroll", this.handleScroll);
    },
  };
</script>
  
<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: rgba(9, 12, 18, 0.78);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-subtle);
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.35);
  transition: transform 0.3s ease-in-out, background-color 0.3s ease;
  z-index: 1000;
}

.navbar.hidden {
  transform: translateY(-100%);
}

.container {
  max-width: 1600px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 28px;
}

.logo {
  font-family: var(--font-mono);
  font-weight: 700;
  font-size: 1.35rem;
  letter-spacing: -0.02em;
  color: var(--gray-text);
  text-align: left;
  transition: color 0.25s ease, text-shadow 0.25s ease;
}

.logo::before {
  content: '~/';
  color: var(--primary);
  margin-right: 2px;
}

.logo:hover {
  cursor: pointer;
  color: #ffffff;
  text-shadow: 0 0 14px rgba(34, 211, 238, 0.45);
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 28px;
  margin: 0;
  padding-right: 24px;
  justify-content: flex-end;
  flex-grow: 1;
}

.nav-links li a {
  position: relative;
  text-decoration: none;
  font-family: var(--font-mono);
  color: var(--content-color);
  font-size: 0.95rem;
  font-weight: 500;
  padding: 6px 4px;
  transition: color 0.25s ease;
}

.nav-links li a::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--primary), var(--secondary));
  transition: width 0.25s ease;
  border-radius: 2px;
}

.nav-links li a:hover,
.nav-links li a.router-link-active {
  color: var(--gray-text);
}

.nav-links li a:hover::after,
.nav-links li a.router-link-active::after {
  width: 100%;
}

.nav-links-mobile {
  list-style: none;
  display: flex;
  gap: 0px;
  margin: 0;
  padding: 8px 20px 14px;
  justify-content: flex-end;
  flex-direction: column;
  background: rgba(9, 12, 18, 0.95);
  border-top: 1px solid var(--border-subtle);
}

.nav-links-mobile li {
  text-align: center;
  width: 100%;
  height: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-bottom: 1px solid rgba(148, 163, 184, 0.08);
}

.nav-links-mobile li:last-child {
  border-bottom: none;
}

.nav-links-mobile li a {
  text-decoration: none;
  font-family: var(--font-mono);
  color: var(--gray-text);
  font-size: 1.05rem;
}

.nav-links-mobile li a.router-link-active {
  color: var(--primary);
}

.menu-button {
  display: none;
}

@media (max-width: 760px) {
  .menu-button {
    width: 30px;
    height: 30px;
    background: url('/icons/menu.png') no-repeat center center;
    background-size: contain;
    border: none;
    cursor: pointer;
    outline: none;
    opacity: 0.85;
    display: flex;
    justify-content: flex-end;
    transition: opacity 0.2s ease;
  }
  .menu-button:hover {
    opacity: 1;
  }
  .nav-links {
    display: none;
  }
  .contact-button {
    display: none;
  }
}

.contact-button {
  font-family: var(--font-mono);
  background: rgba(34, 211, 238, 0.1);
  border: 1px solid rgba(34, 211, 238, 0.42);
  padding: 7px 16px;
  color: var(--primary);
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  margin-left: 10px;
  transition: all 0.25s ease;
}

.contact-button:hover {
  background: rgba(34, 211, 238, 0.18);
  border-color: var(--primary);
  color: #ffffff;
  box-shadow: 0 0 18px rgba(34, 211, 238, 0.28);
  transform: translateY(-1px);
}
</style>
  