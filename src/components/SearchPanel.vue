<script setup>
defineProps({
  modelValue: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['update:modelValue'])

function updateValue(event) {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <label class="search-panel">
    <span aria-hidden="true">⌕</span>
    <span class="sr-only">Vyhľadať recept</span>
    <input
      :value="modelValue"
      type="search"
      placeholder="Vyhľadať podľa názvu alebo ingrediencie..."
      @input="updateValue"
    />
  </label>
</template>
