<script setup>
import { reactive, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useRecipesStore } from '../stores/recipes'

const recipesStore = useRecipesStore()
const form = reactive(createEmptyForm())
const formError = ref('')
const successMessage = ref('')

function createEmptyForm() {
  return {
    title: '',
    category: '',
    description: '',
    time: 15,
    difficulty: 'Ľahké',
    image: '🍽️',
    ingredients: '',
    steps: '',
  }
}

function submitRecipe() {
  formError.value = ''
  successMessage.value = ''

  const ingredients = splitLines(form.ingredients)
  const steps = splitLines(form.steps)
  if (
    !form.title.trim() ||
    !form.category.trim() ||
    !form.description.trim() ||
    !Number.isInteger(Number(form.time)) ||
    Number(form.time) < 1 ||
    !ingredients.length ||
    !steps.length
  ) {
    formError.value = 'Vyplň všetky povinné údaje a zadaj platný čas prípravy.'
    return
  }

  recipesStore.addCustomRecipe({
    title: form.title.trim(),
    category: form.category.trim(),
    description: form.description.trim(),
    time: Number(form.time),
    difficulty: form.difficulty,
    image: form.image.trim() || '🍽️',
    ingredients,
    steps,
  })

  Object.assign(form, createEmptyForm())
  successMessage.value = 'Recept bol pridaný.'
}

function splitLines(value) {
  return value
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
}
</script>

<template>
  <section class="add-recipe-page" aria-labelledby="add-recipe-title">
    <p class="eyebrow">Podeľ sa s ostatnými</p>
    <h1 id="add-recipe-title">Pridať vlastný recept</h1>
    <p>Vyplň základné informácie a ulož si recept do svojej kuchárky.</p>

    <form class="recipe-form" @submit.prevent="submitRecipe">
      <div class="recipe-form-grid">
        <label>
          Názov receptu
          <input v-model="form.title" type="text" name="title" required maxlength="80" />
        </label>

        <label>
          Kategória
          <input
            v-model="form.category"
            type="text"
            name="category"
            required
            maxlength="40"
            placeholder="Napríklad Raňajky"
          />
        </label>

        <label class="recipe-form-wide">
          Krátky opis
          <textarea
            v-model="form.description"
            name="description"
            rows="3"
            required
            maxlength="240"
          ></textarea>
        </label>

        <label>
          Čas prípravy (minúty)
          <input v-model.number="form.time" type="number" name="time" min="1" step="1" required />
        </label>

        <label>
          Náročnosť
          <select v-model="form.difficulty" name="difficulty" required>
            <option>Ľahké</option>
            <option>Stredné</option>
            <option>Náročné</option>
          </select>
        </label>

        <label>
          Ikona jedla
          <select v-model="form.image" name="image" required>
            <option value="🍽️">🍽️ Tanier jedla</option>
            <option value="🍝">🍝 Cestoviny</option>
            <option value="🥗">🥗 Šalát</option>
            <option value="🥪">🥪 Sendvič</option>
            <option value="🥣">🥣 Polievka</option>
            <option value="🍜">🍜 Rezance</option>
            <option value="🌯">🌯 Wrap</option>
            <option value="🍕">🍕 Pizza</option>
            <option value="🍔">🍔 Burger</option>
            <option value="🍳">🍳 Vajcia</option>
            <option value="🥞">🥞 Palacinky</option>
            <option value="🥑">🥑 Avokádo</option>
            <option value="🍓">🍓 Jahody</option>
            <option value="🍰">🍰 Dezert</option>
            <option value="🍛">🍛 Kari</option>
            <option value="🥘">🥘 Jedlo z panvice</option>
          </select>
        </label>

        <label class="recipe-form-wide">
          Ingrediencie (každú napíš na nový riadok)
          <textarea
            v-model="form.ingredients"
            name="ingredients"
            rows="5"
            required
            placeholder="200 g cestovín&#10;1 paradajka"
          ></textarea>
        </label>

        <label class="recipe-form-wide">
          Postup (každý krok napíš na nový riadok)
          <textarea
            v-model="form.steps"
            name="steps"
            rows="5"
            required
            placeholder="Uvar cestoviny.&#10;Priprav omáčku."
          ></textarea>
        </label>
      </div>

      <p v-if="formError" class="recipe-form-message recipe-error" role="alert">
        {{ formError }}
      </p>
      <p v-if="successMessage" class="recipe-form-message" role="status">
        {{ successMessage }}
        <RouterLink to="/recepty">Pozrieť recepty</RouterLink>
      </p>

      <div class="recipe-form-actions">
        <button class="button-primary" type="submit">Uložiť recept</button>
        <RouterLink class="button-secondary" to="/recepty">Späť na recepty</RouterLink>
      </div>
    </form>
  </section>
</template>