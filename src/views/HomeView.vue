<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { RouterLink } from 'vue-router'
import RecipeCard from '../components/RecipeCard.vue'
import { useRecipesStore } from '../stores/recipes'

const recipesStore = useRecipesStore()
const { recipes, loading, error } = storeToRefs(recipesStore)

onMounted(recipesStore.loadRecipes)
</script>

<template>
  <div class="home-page">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow">Vitaj v študentskej kuchárke</p>
        <h1 id="hero-title">Dobre sa naješ.<br />Lacno a <span>rýchlo.</span></h1>
        <p class="hero-description">
          Jednoduché recepty, dostupné suroviny a menej času pri sporáku. Presne tak, ako to
          študent potrebuje.
        </p>
        <div class="hero-actions">
          <RouterLink class="button-primary" to="/recepty">
            Objaviť recepty
            <span aria-hidden="true">→</span>
          </RouterLink>
          <RouterLink class="button-secondary" to="/pridat">Pridať vlastný recept</RouterLink>
        </div>
      </div>

      <div class="hero-art" role="img" aria-label="Ilustrácia chutného jedla na tanieri">
        <div class="art-note" aria-hidden="true">
          <strong>15</strong>
          <span>minút</span>
        </div>
        <span class="art-spark art-spark-one" aria-hidden="true">✳</span>
        <div class="plate" aria-hidden="true">
          <div class="plate-inner">
            <span class="plate-food">🍝</span>
          </div>
        </div>
        <span class="art-spark art-spark-two" aria-hidden="true">✳</span>
      </div>
    </section>

    <section class="intro-strip" aria-label="Čo tu nájdeš">
      <article class="intro-item">
        <span class="intro-icon" aria-hidden="true">⏱</span>
        <div>
          <h2>Hotové do 15 minút</h2>
          <p>Viac času na všetko ostatné.</p>
        </div>
      </article>
      <article class="intro-item">
        <span class="intro-icon" aria-hidden="true">€</span>
        <div>
          <h2>Šetrné k rozpočtu</h2>
          <p>Bežné suroviny, žiadne zbytočnosti.</p>
        </div>
      </article>
      <article class="intro-item">
        <span class="intro-icon" aria-hidden="true">♡</span>
        <div>
          <h2>Podľa tvojej chuti</h2>
          <p>Ulož si obľúbené a pridaj vlastné.</p>
        </div>
      </article>
    </section>

    <section class="featured-recipes" aria-labelledby="featured-title">
      <div class="featured-heading">
        <div>
          <p class="eyebrow">Najchutnejšie tipy</p>
          <h2 id="featured-title">Recepty na dnešný deň</h2>
        </div>
        <RouterLink class="button-secondary" to="/recepty">Pozrieť všetko</RouterLink>
      </div>

      <p v-if="loading" class="recipe-status" role="status">Načítavam recepty...</p>
      <p v-else-if="error" class="recipe-status recipe-error" role="alert">{{ error }}</p>
      <div v-else class="recipe-grid">
        <RecipeCard
          v-for="recipe in recipes.slice(0, 3)"
          :key="recipe.id"
          :recipe="recipe"
          :is-favorite="recipesStore.isFavorite(recipe.id)"
          @toggle-favorite="recipesStore.toggleFavorite"
        />
      </div>
    </section>
  </div>
</template>
