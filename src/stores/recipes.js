import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

const CUSTOM_RECIPES_KEY = 'studentska-kucharka:custom-recipes'
const FAVORITE_IDS_KEY = 'studentska-kucharka:favorite-ids'

export const useRecipesStore = defineStore('recipes', () => {
  const baseRecipes = ref([])
  const persistenceIssues = ref({})
  const persistenceError = computed(() => Object.values(persistenceIssues.value).join(' '))
  const customRecipes = ref(readStoredArray(CUSTOM_RECIPES_KEY, isRecipe))
  const searchQuery = ref('')
  const selectedCategory = ref('Všetko')
  const favoriteIds = ref(readStoredArray(FAVORITE_IDS_KEY, (id) =>
    typeof id === 'string' || typeof id === 'number',
  ))
  const loading = ref(false)
  const error = ref('')

  const recipes = computed(() => [...baseRecipes.value, ...customRecipes.value])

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
    if (baseRecipes.value.length > 0) return

    loading.value = true
    error.value = ''

    try {
      const response = await fetch(`${import.meta.env.BASE_URL}data/recipes.json`)
      if (!response.ok) {
        throw new Error(`Recepty sa nepodarilo načítať (${response.status})`)
      }

      baseRecipes.value = await response.json()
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
    } else {
      favoriteIds.value = [...favoriteIds.value, recipeId]
    }

    persistArray(FAVORITE_IDS_KEY, favoriteIds.value)
  }

  function isFavorite(recipeId) {
    return favoriteIds.value.includes(recipeId)
  }

  function isCustomRecipe(recipeId) {
    return customRecipes.value.some((recipe) => recipe.id === recipeId)
  }

  function addCustomRecipe(recipeData) {
    const recipe = {
      ...recipeData,
      id: createRecipeId(),
      rating: 0,
    }

    customRecipes.value = [...customRecipes.value, recipe]
    persistArray(CUSTOM_RECIPES_KEY, customRecipes.value)
    return recipe
  }

  function removeCustomRecipe(recipeId) {
    if (!isCustomRecipe(recipeId)) return

    customRecipes.value = customRecipes.value.filter((recipe) => recipe.id !== recipeId)
    favoriteIds.value = favoriteIds.value.filter((id) => id !== recipeId)
    persistArray(CUSTOM_RECIPES_KEY, customRecipes.value)
    persistArray(FAVORITE_IDS_KEY, favoriteIds.value)
  }

  return {
    recipes,
    customRecipes,
    searchQuery,
    selectedCategory,
    favoriteIds,
    loading,
    error,
    persistenceError,
    categories,
    filteredRecipes,
    favoriteRecipes,
    loadRecipes,
    setSearchQuery,
    setCategory,
    toggleFavorite,
    isFavorite,
    isCustomRecipe,
    addCustomRecipe,
    removeCustomRecipe,
  }

  function readStoredArray(key, isValidItem) {
    try {
      const storedValue = localStorage.getItem(key)
      if (storedValue === null) return []

      const parsedValue = JSON.parse(storedValue)
      if (!Array.isArray(parsedValue) || !parsedValue.every(isValidItem)) {
        throw new Error('Uložené údaje majú nesprávny formát.')
      }

      return parsedValue
    } catch (storageError) {
      const message = storageError instanceof Error
        ? `Uložené údaje sa nepodarilo načítať: ${storageError.message}`
        : 'Uložené údaje sa nepodarilo načítať.'
      persistenceIssues.value = { ...persistenceIssues.value, [key]: message }
      return []
    }
  }

  function persistArray(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      const remainingIssues = { ...persistenceIssues.value }
      delete remainingIssues[key]
      persistenceIssues.value = remainingIssues
    } catch (storageError) {
      const message = storageError instanceof Error
        ? `Zmeny sa nepodarilo uložiť: ${storageError.message}`
        : 'Zmeny sa nepodarilo uložiť.'
      persistenceIssues.value = { ...persistenceIssues.value, [key]: message }
    }
  }

  function isRecipe(value) {
    return (
      value !== null &&
      typeof value === 'object' &&
      (typeof value.id === 'string' || typeof value.id === 'number') &&
      typeof value.title === 'string' &&
      typeof value.category === 'string' &&
      typeof value.description === 'string' &&
      typeof value.time === 'number' &&
      typeof value.difficulty === 'string' &&
      typeof value.image === 'string' &&
      typeof value.rating === 'number' &&
      Array.isArray(value.ingredients) &&
      value.ingredients.every((ingredient) => typeof ingredient === 'string') &&
      Array.isArray(value.steps) &&
      value.steps.every((step) => typeof step === 'string')
    )
  }

  function createRecipeId() {
    const uniqueId = globalThis.crypto?.randomUUID?.()
    return uniqueId ? `custom-${uniqueId}` : `custom-${Date.now()}-${Math.random().toString(36).slice(2)}`
  }
})
