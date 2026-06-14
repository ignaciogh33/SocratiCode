<template>
  <div class="exercise-panel" :class="{ 'exercise-panel--collapsed': collapsed }">
    <button class="exercise-panel__toggle" @click="emit('toggle')" :title="collapsed ? 'Mostrar ejercicio' : 'Ocultar ejercicio'">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline v-if="collapsed" points="9 18 15 12 9 6" />
        <polyline v-else points="15 18 9 12 15 6" />
      </svg>
      <span v-if="!collapsed" class="exercise-panel__toggle-label">Ejercicio</span>
    </button>

    <div v-show="!collapsed" class="exercise-panel__body">
      <div class="exercise-panel__header">
        <span class="exercise-panel__badge" :class="badgeClass">
          {{ exercise.difficulty }}
        </span>
        <h2 class="exercise-panel__title">{{ exercise.title }}</h2>
        <div class="exercise-panel__tags">
          <span v-for="tag in exercise.tags" :key="tag" class="exercise-panel__tag">
            {{ tag }}
          </span>
        </div>
      </div>

      <div class="exercise-panel__description" v-html="renderedDescription" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { Marked } from 'marked'

const props = defineProps({
  exercise: { type: Object, required: true },
  collapsed: { type: Boolean, default: false },
})

const emit = defineEmits(['toggle'])

const marked = new Marked()

const renderedDescription = computed(() =>
  props.exercise ? marked.parse(props.exercise.description) : ''
)

const badgeClass = computed(() => ({
  'Fácil': 'exercise-panel__badge--easy',
  'Medio': 'exercise-panel__badge--medium',
  'Difícil': 'exercise-panel__badge--hard',
}[props.exercise?.difficulty] || ''))
</script>

<style scoped>
.exercise-panel {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  background-color: var(--color-surface-sidebar);
  border-right: 1px solid var(--color-border);
  flex-shrink: 0;
  transition: width var(--transition-fast);
}

.exercise-panel__toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  color: var(--color-text-muted);
  font-size: 12px;
  font-weight: 500;
  border-bottom: 1px solid var(--color-border);
  white-space: nowrap;
  flex-shrink: 0;
  transition: color var(--transition-fast), background-color var(--transition-fast);
}

.exercise-panel__toggle:hover {
  color: var(--color-text-body);
  background-color: var(--color-surface-input);
}

.exercise-panel__toggle-label {
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-size: 11px;
}

.exercise-panel__body {
  flex: 1;
  overflow-y: auto;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.exercise-panel__body::-webkit-scrollbar {
  width: 4px;
}

.exercise-panel__body::-webkit-scrollbar-track {
  background: transparent;
}

.exercise-panel__body::-webkit-scrollbar-thumb {
  background-color: var(--color-border);
  border-radius: 2px;
}

.exercise-panel__header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.exercise-panel__badge {
  display: inline-flex;
  align-items: center;
  padding: 2px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  border: 1px solid transparent;
  align-self: flex-start;
}

.exercise-panel__badge--easy {
  background: rgba(45, 90, 39, 0.3);
  color: #5aad54;
  border-color: rgba(45, 90, 39, 0.6);
}

.exercise-panel__badge--medium {
  background: rgba(180, 120, 0, 0.2);
  color: #e0a020;
  border-color: rgba(180, 120, 0, 0.5);
}

.exercise-panel__badge--hard {
  background: rgba(180, 40, 40, 0.2);
  color: #e05c5c;
  border-color: rgba(180, 40, 40, 0.5);
}

.exercise-panel__title {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-heading);
  line-height: 1.3;
  margin: 0;
}

.exercise-panel__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.exercise-panel__tag {
  padding: 2px 8px;
  background-color: var(--color-surface-input);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  font-size: 11px;
  color: var(--color-text-muted);
}

.exercise-panel__description {
  color: var(--color-text-body);
  font-size: 13.5px;
  line-height: 1.7;
  overflow-wrap: anywhere;
  word-break: break-word;
}

.exercise-panel__description :deep(h2),
.exercise-panel__description :deep(h3),
.exercise-panel__description :deep(p),
.exercise-panel__description :deep(li),
.exercise-panel__description :deep(code) {
  overflow-wrap: anywhere;
  word-break: break-word;
}

.exercise-panel__description :deep(h2) {
  font-size: 15px;
  font-weight: 600;
  color: var(--color-text-heading);
  margin: 0 0 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--color-border);
}

.exercise-panel__description :deep(h3) {
  font-size: 13px;
  font-weight: 600;
  color: var(--color-text-heading);
  margin: 16px 0 6px;
}

.exercise-panel__description :deep(p) {
  margin: 0 0 12px;
}

.exercise-panel__description :deep(ul),
.exercise-panel__description :deep(ol) {
  margin: 0 0 12px;
  padding-left: 20px;
}

.exercise-panel__description :deep(li) {
  margin-bottom: 4px;
}

.exercise-panel__description :deep(code) {
  background-color: var(--color-surface-input);
  border: 1px solid var(--color-border);
  border-radius: 3px;
  padding: 1px 5px;
  font-family: 'Fira Code', monospace;
  font-size: 12px;
  color: var(--color-primary-light, #b48fc4);
  text-decoration: none;
  text-decoration-skip-ink: none;
}

.exercise-panel__description :deep(pre) {
  background-color: var(--color-surface-editor);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 12px 14px;
  overflow-x: auto;
  margin: 0 0 12px;
}

.exercise-panel__description :deep(pre code) {
  background: none;
  border: none;
  padding: 0;
  font-size: 12px;
  color: var(--color-text-body);
}

.exercise-panel__description :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 0 0 12px;
  font-size: 12.5px;
}

.exercise-panel__description :deep(th),
.exercise-panel__description :deep(td) {
  padding: 6px 10px;
  border: 1px solid var(--color-border);
  text-align: left;
}

.exercise-panel__description :deep(th) {
  background-color: var(--color-surface-input);
  color: var(--color-text-heading);
  font-weight: 600;
}

.exercise-panel__description :deep(strong) {
  color: var(--color-text-heading);
  font-weight: 600;
}
</style>
