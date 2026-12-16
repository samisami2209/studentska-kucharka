<script setup>
import { RouterLink } from 'vue-router'
import StarRating from './StarRating.vue'

defineProps({
  recipe: {
    type: Object,
    required: true,
  },
  isFavorite: {
    type: Boolean,
    default: false,
  },
  isCustom: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['toggle-favorite', 'delete-recipe'])
</script>

<template>
  <article class="recipe-card">
    <div class="recipe-card-art" aria-hidden="true">
      <span>{{ recipe.image }}</span>
      <span class="recipe-time">{{ recipe.time }} min</span>
    </div>

    <div class="recipe-card-body">
      <div class="recipe-card-meta">
        <span>{{ recipe.category }}</span>
        <StarRating :rating="recipe.rating" />
      </div>

      <h2>
        <RouterLink :to="{ name: 'recipe-detail', params: { id: recipe.id } }">
          {{ recipe.title }}
        </RouterLink>
      </h2>

      <p>{{ recipe.description }}</p>

      <div class="recipe-card-footer">
        <RouterLink
          class="recipe-detail-link"
          :to="{ name: 'recipe-detail', params: { id: recipe.id } }"
        >
          Zobraziť recept
          <span aria-hidden="true">→</span>
        </RouterLink>

        <button
          type="button"
          class="favorite-button"
          :class="{ active: isFavorite }"
          :aria-label="isFavorite ? 'Odobrať z obľúbených' : 'Pridať medzi obľúbené'"
          :aria-pressed="isFavorite"
          @click="emit('toggle-favorite', recipe.id)"
        >
          {{ isFavorite ? '♥' : '♡' }}
        </button>
        <button
          v-if="isCustom"
          type="button"
          class="delete-recipe-button"
          :aria-label="`Odstrániť recept ${recipe.title}`"
          @click="emit('delete-recipe', recipe.id)"
        >
          Odstrániť
        </button>
      </div>
    </div>
  </article>
</template>
