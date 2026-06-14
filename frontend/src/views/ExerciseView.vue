<template>
  <div class="exercise-view" :class="{ 'exercise-view--sidebar-collapsed': uiStore.sidebarCollapsed }">
    <AppSidebar />
    <div class="exercise-view__content" ref="contentRef">
      <div
        class="exercise-view__panel"
        :style="{ width: panelWidth + 'px' }"
      >
        <ExercisePanel
          v-if="exercise"
          :exercise="exercise"
          :collapsed="panelCollapsed"
          @toggle="panelCollapsed = !panelCollapsed"
        />
      </div>

      <div
        v-if="editorStore.editorVisible"
        class="exercise-view__editor"
        :style="{ flexBasis: editorWidth + '%' }"
      >
        <CodeEditor />
      </div>

      <div
        v-if="editorStore.editorVisible"
        class="exercise-view__resize-handle"
        @mousedown="startResize"
      >
        <div class="exercise-view__resize-handle-line"></div>
      </div>

      <div
        class="exercise-view__chat"
        :style="{ flexBasis: editorStore.editorVisible ? (100 - editorWidth) + '%' : '100%' }"
      >
        <ChatPanel />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useChatStore } from '../stores/chat'
import { useEditorStore } from '../stores/editor'
import { useUIStore } from '../stores/ui'
import { findExercise } from '../data/exercises.js'
import AppSidebar from '../components/layout/AppSidebar.vue'
import ChatPanel from '../components/chat/ChatPanel.vue'
import CodeEditor from '../components/editor/CodeEditor.vue'
import ExercisePanel from '../components/exercise/ExercisePanel.vue'

const route = useRoute()
const router = useRouter()
const chatStore = useChatStore()
const editorStore = useEditorStore()
const uiStore = useUIStore()

const exercise = ref(null)
const panelCollapsed = ref(false)
const editorWidth = ref(50)
const contentRef = ref(null)

const PANEL_WIDTH_EXPANDED = 300
const PANEL_WIDTH_COLLAPSED = 40

const panelWidth = computed(() =>
  panelCollapsed.value ? PANEL_WIDTH_COLLAPSED : PANEL_WIDTH_EXPANDED
)

onMounted(async () => {
  const found = findExercise(route.params.id)
  if (!found) {
    router.replace('/ejercicios')
    return
  }
  exercise.value = found
  uiStore.setSidebarCollapsed(true)
  editorStore.setLanguage(found.language)
  editorStore.setSourceCode(found.starterCode)
  editorStore.editorVisible = true
  await chatStore.fetchSessions()
})

let isResizing = false

function startResize() {
  isResizing = true
  document.body.style.cursor = 'col-resize'
  document.body.style.userSelect = 'none'
  document.addEventListener('mousemove', onResize)
  document.addEventListener('mouseup', stopResize)
}

function onResize(e) {
  if (!isResizing || !contentRef.value) return
  const rect = contentRef.value.getBoundingClientRect()
  const panelAndHandle = panelWidth.value + 6
  const availableLeft = rect.left + panelAndHandle
  const availableWidth = rect.width - panelAndHandle - 6
  const pct = ((e.clientX - availableLeft) / availableWidth) * 100
  editorWidth.value = Math.max(25, Math.min(75, pct))
}

function stopResize() {
  isResizing = false
  document.body.style.cursor = ''
  document.body.style.userSelect = ''
  document.removeEventListener('mousemove', onResize)
  document.removeEventListener('mouseup', stopResize)
}

onUnmounted(() => {
  document.removeEventListener('mousemove', onResize)
  document.removeEventListener('mouseup', stopResize)
})
</script>

<style scoped>
.exercise-view {
  display: flex;
  height: 100vh;
  width: 100vw;
  overflow: hidden;
  background-color: var(--color-surface-chat);
}

.exercise-view__content {
  flex: 1;
  display: flex;
  min-width: 0;
  overflow: hidden;
}

.exercise-view__panel {
  flex-shrink: 0;
  overflow: hidden;
  transition: width var(--transition-normal);
}

.exercise-view__editor {
  display: flex;
  flex-direction: column;
  min-width: 200px;
  overflow: hidden;
  background-color: var(--color-surface-editor);
}

.exercise-view__resize-handle {
  width: 6px;
  cursor: col-resize;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--color-surface-sidebar);
  transition: background-color var(--transition-fast);
  flex-shrink: 0;
}

.exercise-view__resize-handle:hover {
  background-color: var(--color-primary);
}

.exercise-view__resize-handle-line {
  width: 2px;
  height: 32px;
  border-radius: 1px;
  background-color: var(--color-border);
  transition: background-color var(--transition-fast);
}

.exercise-view__resize-handle:hover .exercise-view__resize-handle-line {
  background-color: var(--color-text-on-primary);
}

.exercise-view__chat {
  display: flex;
  flex-direction: column;
  min-width: 300px;
  overflow: hidden;
  background-color: var(--color-surface-chat);
}
</style>
