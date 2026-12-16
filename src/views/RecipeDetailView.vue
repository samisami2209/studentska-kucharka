<script setup>
import { computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useRoute } from 'vue-router'
import { RouterLink } from 'vue-router'
import IngredientsList from '../components/IngredientsList.vue'
import StarRating from '../components/StarRating.vue'
import { useRecipesStore } from '../stores/recipes'

const route = useRoute()
const recipesStore = useRecipesStore()
const { recipes, loading, error } = storeToRefs(recipesStore)

const recipe = computed(() =>
  recipes.value.find((item) => String(item.id) === String(route.params.id)),
)

onMounted(recipesStore.loadRecipes)
</script>

<template>
  <section class="recipe-detail-page" aria-labelledby="recipe-detail-title">
    <RouterLink class="back-link" to="/recepty">← Späť na recepty</RouterLink>

    <p v-if="loading" class="recipe-status" role="status">Načítavam recept...</p>
    <p v-else-if="error" class="recipe-status recipe-error" role="alert">{{ error }}</p>
    <div v-else-if="!recipe" class="recipe-empty-state">
      <h1 id="recipe-detail-title">Recept sa nenašiel</h1>
      <p>Tento recept už nie je dostupný.</p>
    </div>

    <template v-else>
      <header class="recipe-detail-header">
        <div class="recipe-detail-copy">
          <p class="eyebrow">{{ recipe.category }}</p>
          <h1 id="recipe-detail-title">{{ recipe.title }}</h1>
          <p class="recipe-detail-description">{{ recipe.description }}</p>
          <div class="recipe-detail-meta">
            <span>⏱ {{ recipe.time }} minút</span>
            <span>{{ recipe.difficulty }}</span>
            <StarRating :rating="recipe.rating" />
          </div>
        </div>
        <div
          class="recipe-detail-art"
          role="img"
          :aria-label="`Ilustrácia jedla: ${recipe.title}`"
        >
          {{ recipe.image }}
        </div>
      </header>

      <div class="recipe-detail-content">
        <section class="recipe-detail-section" aria-labelledby="ingredients-title">
          <p class="eyebrow">Čo budeš potrebovať</p>
          <h2 id="ingredients-title">Ingrediencie</h2>
          <IngredientsList :ingredients="recipe.ingredients" />
        </section>

        <section class="recipe-detail-section" aria-labelledby="steps-title">
          <p class="eyebrow">Jednoduchý postup</p>
          <h2 id="steps-title">Ako na to</h2>
          <ol class="recipe-steps">
            <li v-for="(step, index) in recipe.steps" :key="`${index}-${step}`">
              <span class="recipe-step-number" aria-hidden="true">{{ index + 1 }}</span>
              <span>{{ step }}</span>
            </li>
          </ol>
        </section>
      </div>
    </template>
  </section>
</template>