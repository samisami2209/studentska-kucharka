<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import CategoryFilter from '../components/CategoryFilter.vue'
import RecipeCard from '../components/RecipeCard.vue'
import SearchPanel from '../components/SearchPanel.vue'
import { useRecipesStore } from '../stores/recipes'

const recipesStore = useRecipesStore()
const {
  searchQuery,
  selectedCategory,
  categories,
  filteredRecipes,
  loading,
  error,
} = storeToRefs(recipesStore)

onMounted(recipesStore.loadRecipes)
</script>

<template>
  <section class="recipes-page" aria-labelledby="recipes-title">
    <header class="page-heading">
      <p class="eyebrow">Jednoduché nápady</p>
      <h1 id="recipes-title">Všetky recepty</h1>
    </header>

    <div class="recipe-controls">
      <SearchPanel
        :model-value="searchQuery"
        @update:model-value="recipesStore.setSearchQuery"
      />
      <CategoryFilter
        :categories="categories"
        :model-value="selectedCategory"
        @update:model-value="recipesStore.setCategory"
      />
    </div>

    <p v-if="loading" class="recipe-status" role="status">Načítavam recepty...</p>
    <p v-else-if="error" class="recipe-status recipe-error" role="alert">{{ error }}</p>
    <p v-else-if="filteredRecipes.length === 0" class="recipe-status">
      Pre zadané vyhľadávanie sme nič nenašli.
    </p>

    <div v-else class="recipe-grid">
      <RecipeCard
        v-for="recipe in filteredRecipes"
        :key="recipe.id"
        :recipe="recipe"
        :is-favorite="recipesStore.isFavorite(recipe.id)"
        :is-custom="recipesStore.isCustomRecipe(recipe.id)"
        @toggle-favorite="recipesStore.toggleFavorite"
        @delete-recipe="recipesStore.removeCustomRecipe"
      />
    </div>
  </section>
</template>