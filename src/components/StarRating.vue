<script setup>
import { computed } from 'vue'

const props = defineProps({
  rating: {
    type: Number,
    required: true,
  },
})

const stars = [1, 2, 3, 4, 5]
const formattedRating = computed(() =>
  new Intl.NumberFormat('sk-SK', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(props.rating),
)
</script>

<template>
  <span class="star-rating" role="img" :aria-label="`Hodnotenie ${formattedRating} z 5`">
    <span class="star-rating-stars" aria-hidden="true">
      <span
        v-for="star in stars"
        :key="star"
        :class="{ 'is-filled': star <= Math.round(rating) }"
      >
        ★
      </span>
    </span>
    <span class="star-rating-value">{{ formattedRating }}</span>
  </span>
</template>
