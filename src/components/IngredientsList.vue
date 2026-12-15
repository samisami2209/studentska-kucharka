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
    <li v-for="ingredient in ingredients" :key="ingredient">
      {{ ingredient }}
    </li>
  </ul>
</template>
