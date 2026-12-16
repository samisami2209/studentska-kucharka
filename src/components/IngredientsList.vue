<script setup>
defineProps({
  ingredients: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <ul class="ingredients-list">
    <li v-for="(ingredient, index) in ingredients" :key="`${index}-${ingredient}`">
      {{ ingredient }}
    </li>
  </ul>
</template>
