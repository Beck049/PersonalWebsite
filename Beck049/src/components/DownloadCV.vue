<template>
    <button class="download-btn" @click="downloadCV">
      <p>Download CV</p>
      <img src="/icons/Download.png" alt="Download Icon" class="icon" />
    </button>
  </template>
  
  <script lang="ts">
  export default {
    methods: {
      downloadCV() {
        // Replace this URL with the actual path to the CV file you want to download
        const fileUrl = "/Resume.pdf";
        const link = document.createElement("a");
        link.href = fileUrl;
        link.download = "Resume.pdf"; // Specify the default download filename
        link.click();
      },
    },
  };
  </script>
  
  <style scoped>
  .download-btn {
    display: flex;
    align-items: center;
    padding: 12px 22px;
    font-size: 1rem;
    font-family: var(--font-mono);
    color: var(--primary);
    background: rgba(34, 211, 238, 0.08);
    border: 1px solid rgba(34, 211, 238, 0.45);
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  }

  .download-btn:hover {
    background-color: rgba(34, 211, 238, 0.16);
    border-color: var(--primary);
    color: #ffffff;
    box-shadow: 0 0 24px rgba(34, 211, 238, 0.28);
    transform: translateY(-2px);
  }

  .download-btn p {
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  .icon {
    width: 18px;
    height: 18px;
    margin-left: 10px;
    filter: hue-rotate(-75deg) brightness(1.25);
    transition: transform 0.25s ease, filter 0.25s ease;
  }

  .download-btn:hover .icon {
    filter: hue-rotate(-75deg) brightness(1.6);
    transform: translateY(1px);
  }
  </style>
  