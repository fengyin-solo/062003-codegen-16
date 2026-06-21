<template>
  <div class="modal-overlay">
    <div class="modal card">
      <div class="modal-header">
        <span class="header-icon">🎉</span>
        <h3>主题企划周来袭！</h3>
      </div>

      <p class="intro">新一轮主题企划周即将开始，选择一个主题参与，完成任务赢取丰厚奖励和专属称号！</p>

      <div class="theme-list">
        <div
          v-for="theme in themes"
          :key="theme.id"
          class="theme-card"
          :class="{ selected: selectedTheme === theme.id }"
          :style="{ borderColor: selectedTheme === theme.id ? theme.color : 'var(--border)' }"
          @click="selectedTheme = theme.id"
        >
          <div class="theme-icon">{{ theme.icon }}</div>
          <div class="theme-info">
            <h4 :style="{ color: theme.color }">{{ theme.name }}</h4>
            <p class="theme-desc">{{ theme.description }}</p>
            <div class="focus-stats">
              <span class="stat-tag" v-for="stat in theme.focusStats" :key="stat">
                {{ statLabels[stat] }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="cost-info">
        <span>参与费用：</span>
        <span class="cost">¥{{ participationCost.toLocaleString() }}</span>
      </div>

      <div class="actions">
        <button class="btn ghost" @click="$emit('skip')">跳过本次</button>
        <button class="btn primary" :disabled="!selectedTheme" @click="onConfirm">
          开始企划周 →
        </button>
      </div>

      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { GAME_CONFIG } from '../config/gameConfig'

const props = defineProps({
  themes: Array,
  participationCost: Number,
})

const emit = defineEmits(['confirm', 'skip'])

const statLabels = GAME_CONFIG.statLabels
const selectedTheme = ref(props.themes?.[0]?.id || null)
const error = ref('')

function onConfirm() {
  if (!selectedTheme.value) return
  emit('confirm', selectedTheme.value)
}
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 130;
  padding: 1rem;
}

.modal {
  max-width: 500px;
  width: 100%;
  padding: 1.5rem;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.header-icon {
  font-size: 1.75rem;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.25rem;
}

.intro {
  color: var(--text-secondary);
  margin: 0 0 1rem;
  line-height: 1.5;
  font-size: 0.9rem;
}

.theme-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-bottom: 1rem;
}

.theme-card {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border: 2px solid var(--border);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s;
  background: var(--bg-secondary);
}

.theme-card:hover {
  border-color: var(--accent);
  transform: translateX(4px);
}

.theme-card.selected {
  background: var(--accent-soft);
}

.theme-icon {
  font-size: 2rem;
  width: 48px;
  text-align: center;
}

.theme-info {
  flex: 1;
}

.theme-info h4 {
  margin: 0 0 0.25rem;
  font-size: 1rem;
}

.theme-desc {
  margin: 0 0 0.4rem;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.focus-stats {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
}

.stat-tag {
  font-size: 0.7rem;
  padding: 0.15rem 0.5rem;
  background: var(--bg-card);
  border-radius: 10px;
  color: var(--text-secondary);
}

.cost-info {
  text-align: center;
  padding: 0.75rem;
  background: var(--bg-secondary);
  border-radius: 8px;
  margin-bottom: 1rem;
  font-size: 0.9rem;
}

.cost {
  font-weight: 700;
  color: var(--warning);
  font-size: 1.1rem;
}

.actions {
  display: flex;
  gap: 0.75rem;
  justify-content: flex-end;
}

.error {
  color: var(--danger, #e74c3c);
  font-size: 0.8rem;
  text-align: center;
  margin-top: 0.75rem;
}
</style>
