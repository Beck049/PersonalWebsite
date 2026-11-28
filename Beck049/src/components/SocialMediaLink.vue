<template>
    <a :href="url" target="_blank" rel="noopener noreferrer" class="icon-link">
      <div class="icon-container">
        <img :src="`/icons/${fileName}`" :alt="`${fileName} icon`" class="icon" />
      </div>
    </a>
  </template>
  
  <script>
  export default {
    props: {
      fileName: {
        type: String,
        required: true,
      },
      url: {
        type: String,
        required: true,
      },
    },
  };
  </script>
  
  <style scoped>
  .icon-link {
    display: flex;
    flex-wrap: wrap;
    text-decoration: none;
  }
  
  .icon-container {
    display: flex;
    justify-content: center;
    align-items: center;
    width: 46px;
    height: 46px;
    background: rgba(15, 22, 36, 0.85);
    border: 1px solid var(--border-subtle);
    border-radius: 12px;
    transition: all 0.25s ease;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
  }
  
  .icon-container:hover {
    transform: translateY(-3px);
    border-color: var(--primary);
    background: rgba(34, 211, 238, 0.12);
    box-shadow: 0 0 18px rgba(34, 211, 238, 0.25);
  }
  
  .icon {
    width: 22px;
    height: 22px;
    object-fit: contain;
    filter: hue-rotate(-75deg) brightness(1.25);
    transition: filter 0.25s ease;
  }

  .icon-container:hover .icon {
    filter: hue-rotate(-75deg) brightness(1.55);
  }
  </style>
  