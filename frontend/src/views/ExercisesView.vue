<template>
  <div class="exercises-view">
    <header class="exercises-view__header">
      <button class="exercises-view__back" @click="router.push('/')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Volver al chat
      </button>
      <div class="exercises-view__brand">
        <img :src="socratiCodeLogo" alt="SocratiCode" class="exercises-view__logo" />
        <span class="exercises-view__brand-name">SocratiCode</span>
      </div>
    </header>

    <main class="exercises-view__main">
      <div class="exercises-view__hero">
        <h1 class="exercises-view__title">Ejercicios</h1>
        <p class="exercises-view__subtitle">
          Elige un ejercicio para practicar. SocratiCode estará aquí para guiarte con pistas sin darte la solución directamente.
        </p>
      </div>

      <div class="exercises-view__grid">
        <article
          v-for="ex in EXERCISES"
          :key="ex.id"
          class="exercise-card"
          @click="go(ex.id)"
        >
          <div class="exercise-card__top">
            <span class="exercise-card__badge" :class="badgeClass(ex.difficulty)">
              {{ ex.difficulty }}
            </span>
            <span class="exercise-card__lang">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="16 18 22 12 16 6"/>
                <polyline points="8 6 2 12 8 18"/>
              </svg>
              Python
            </span>
          </div>

          <h3 class="exercise-card__title">{{ ex.title }}</h3>
          <p class="exercise-card__summary">{{ ex.summary }}</p>

          <div class="exercise-card__tags">
            <span v-for="tag in ex.tags" :key="tag" class="exercise-card__tag">
              {{ tag }}
            </span>
          </div>

          <button class="exercise-card__btn">
            Empezar
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </article>
      </div>
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import socratiCodeLogo from '../../../marca/logos_vec/logo-circular(Traced).svg'
import { EXERCISES } from '../data/exercises.js'

const router = useRouter()

function go(id) {
  router.push(`/ejercicios/${id}`)
}

function badgeClass(difficulty) {
  return {
    'Fácil': 'exercise-card__badge--easy',
    'Medio': 'exercise-card__badge--medium',
    'Difícil': 'exercise-card__badge--hard',
  }[difficulty] || ''
}
</script>

<style scoped>
.exercises-view {
  min-height: 100vh;
  background-color: var(--color-surface-chat);
  display: flex;
  flex-direction: column;
}

.exercises-view__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
  border-bottom: 1px solid var(--color-border);
  background-color: var(--color-surface-sidebar);
  flex-shrink: 0;
}

.exercises-view__back {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--color-text-muted);
  font-size: 13px;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: var(--radius-md);
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.exercises-view__back:hover {
  color: var(--color-text-body);
  background-color: var(--color-surface-input);
}

.exercises-view__brand {
  display: flex;
  align-items: center;
  gap: 8px;
}

.exercises-view__logo {
  width: 28px;
  height: 28px;
}

.exercises-view__brand-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--color-text-heading);
  letter-spacing: -0.01em;
}

.exercises-view__main {
  flex: 1;
  max-width: 1100px;
  width: 100%;
  margin: 0 auto;
  padding: 48px 24px 64px;
}

.exercises-view__hero {
  margin-bottom: 40px;
}

.exercises-view__title {
  font-size: 32px;
  font-weight: 800;
  color: var(--color-text-heading);
  margin: 0 0 12px;
  letter-spacing: -0.02em;
}

.exercises-view__subtitle {
  font-size: 15px;
  color: var(--color-text-muted);
  line-height: 1.6;
  max-width: 560px;
  margin: 0;
}

.exercises-view__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

@media (max-width: 1024px) {
  .exercises-view__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .exercises-view__grid {
    grid-template-columns: 1fr;
  }
}

/* Card */
.exercise-card {
  background-color: var(--color-surface-sidebar);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  cursor: pointer;
  transition: transform var(--transition-normal), box-shadow var(--transition-normal), border-color var(--transition-normal);
}

.exercise-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  border-color: var(--color-primary);
}

.exercise-card__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.exercise-card__badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  border: 1px solid transparent;
}

.exercise-card__badge--easy {
  background: rgba(45, 90, 39, 0.3);
  color: #5aad54;
  border-color: rgba(45, 90, 39, 0.6);
}

.exercise-card__badge--medium {
  background: rgba(180, 120, 0, 0.2);
  color: #e0a020;
  border-color: rgba(180, 120, 0, 0.5);
}

.exercise-card__badge--hard {
  background: rgba(180, 40, 40, 0.2);
  color: #e05c5c;
  border-color: rgba(180, 40, 40, 0.5);
}

.exercise-card__lang {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--color-text-muted);
}

.exercise-card__title {
  font-size: 17px;
  font-weight: 700;
  color: var(--color-text-heading);
  margin: 0;
  line-height: 1.3;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.exercise-card__summary {
  font-size: 13px;
  color: var(--color-text-muted);
  line-height: 1.55;
  margin: 0;
  flex: 1;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.exercise-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.exercise-card__tag {
  padding: 2px 8px;
  background-color: var(--color-surface-input);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 11px;
  color: var(--color-text-muted);
}

.exercise-card__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  padding: 9px 16px;
  background-color: var(--color-primary);
  color: var(--color-text-on-primary);
  border-radius: var(--radius-md);
  font-size: 13px;
  font-weight: 600;
  margin-top: 4px;
  transition: opacity var(--transition-fast);
}

.exercise-card:hover .exercise-card__btn {
  opacity: 0.9;
}
</style>
