<template>
    <div class="tag-container">{{name}}
    </div>
  </template>
  
  <script lang="ts">
  export default {
    props: {
      name: {
        type: String,
        required: true,
      },
    },
  };
  </script>
  
  <style scoped>
  .tag-container {
    font-family: var(--font-mono);
    border-radius: 6px;
    padding: 2px 10px;
    background: rgba(34, 211, 238, 0.1);
    border: 1px solid rgba(34, 211, 238, 0.28);
    font-weight: 600;
    font-size: 0.76rem;
    letter-spacing: 0.02em;
    color: var(--primary);
    transition: background-color 0.2s ease, border-color 0.2s ease;
  }
  .tag-container:hover {
    background: rgba(34, 211, 238, 0.18);
    border-color: rgba(34, 211, 238, 0.55);
  }
  </style>
  