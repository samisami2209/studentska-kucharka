<script setup>
defineProps({
  categories: {
    type: Array,
    required: true,
  },
  modelValue: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['update:modelValue'])

function updateCategory(category) {
  emit('update:modelValue', category)
}
</script>

<template>
  <div class="category-filter" aria-label="Filter podľa kategórie">
    <button
      v-for="category in categories"
      :key="category"
      type="button"
      :class="{ active: modelValue === category }"
      :aria-pressed="modelValue === category"
      @click="updateCategory(category)"
    >
      {{ category }}
    </button>
  </div>
</template>
