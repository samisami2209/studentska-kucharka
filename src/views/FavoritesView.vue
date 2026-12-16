<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import RecipeCard from '../components/RecipeCard.vue'
import { useRecipesStore } from '../stores/recipes'

const recipesStore = useRecipesStore()
const { favoriteRecipes, loading, error } = storeToRefs(recipesStore)

onMounted(recipesStore.loadRecipes)
</script>

<template>
  <section class="recipes-page" aria-labelledby="favorites-title">
    <header class="page-heading">
      <p class="eyebrow">Tvoje uložené tipy</p>
      <h1 id="favorites-title">Obľúbené recepty</h1>
    </header>

    <p v-if="loading" class="recipe-status" role="status">Načítavam recepty...</p>
    <p v-else-if="error" class="recipe-status recipe-error" role="alert">{{ error }}</p>
    <div v-else-if="favoriteRecipes.length" class="recipe-grid">
      <RecipeCard
        v-for="recipe in favoriteRecipes"
        :key="recipe.id"
        :recipe="recipe"
        :is-favorite="recipesStore.isFavorite(recipe.id)"
        :is-custom="recipesStore.isCustomRecipe(recipe.id)"
        @toggle-favorite="recipesStore.toggleFavorite"
        @delete-recipe="recipesStore.removeCustomRecipe"
      />
    </div>
    <div v-else class="recipe-empty-state">
      <p class="empty-state-icon" aria-hidden="true">♡</p>
      <h2>Zatiaľ tu nič nemáš</h2>
      <p>Ťukni na srdiečko pri recepte a nájdeš ho tu.</p>
      <RouterLink class="button-primary" to="/recepty">Pozrieť recepty</RouterLink>
    </div>
  </section>
</template>