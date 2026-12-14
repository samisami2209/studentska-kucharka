import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

export const useRecipesStore = defineStore('recipes', () => {
  const recipes = ref([])
  const searchQuery = ref('')
  const selectedCategory = ref('Všetko')
  const favoriteIds = ref([])
  const loading = ref(false)
  const error = ref('')

  const categories = computed(() => [
    'Všetko',
    ...new Set(recipes.value.map((recipe) => recipe.category)),
  ])

  const filteredRecipes = computed(() => {
    const query = searchQuery.value.trim().toLocaleLowerCase('sk')

    return recipes.value.filter((recipe) => {
      const matchesCategory =
        selectedCategory.value === 'Všetko' ||
        recipe.category === selectedCategory.value
      const matchesSearch =
        !query ||
        recipe.title.toLocaleLowerCase('sk').includes(query) ||
        recipe.ingredients.some((ingredient) =>
          ingredient.toLocaleLowerCase('sk').includes(query),
        )

      return matchesCategory && matchesSearch
    })
  })

  const favoriteRecipes = computed(() =>
    recipes.value.filter((recipe) => favoriteIds.value.includes(recipe.id)),
  )

  async function loadRecipes() {
    if (recipes.value.length > 0) return

    loading.value = true
    error.value = ''

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}data/recipes.json`)
      if (!response.ok) {
        throw new Error(`Recepty sa nepodarilo načítať (${response.status})`)
      }

      recipes.value = await response.json()
    } catch (loadError) {
      error.value =
        loadError instanceof Error
          ? loadError.message
          : 'Pri načítaní receptov nastala neočakávaná chyba.'
    } finally {
      loading.value = false
    }
  }

  function setSearchQuery(query) {
    searchQuery.value = query
  }

  function setCategory(category) {
    selectedCategory.value = category
  }

  function toggleFavorite(recipeId) {
    if (favoriteIds.value.includes(recipeId)) {
      favoriteIds.value = favoriteIds.value.filter((id) => id !== recipeId)
      return
    }

    favoriteIds.value = [...favoriteIds.value, recipeId]
  }

  function isFavorite(recipeId) {
    return favoriteIds.value.includes(recipeId)
  }

  return {
    recipes,
    searchQuery,
    selectedCategory,
    favoriteIds,
    loading,
    error,
    categories,
    filteredRecipes,
    favoriteRecipes,
    loadRecipes,
    setSearchQuery,
    setCategory,
    toggleFavorite,
    isFavorite,
  }
})
