<template>
  <div class="modal-overlay">
    <div class="modal card" :style="{ borderColor: theme?.color }">
      <div class="modal-header" :style="{ background: `linear-gradient(135deg, ${theme?.color}22, transparent)` }">
        <span class="event-icon">⭐</span>
        <div>
          <h3>{{ event?.name }}</h3>
          <p class="theme-name">{{ theme?.name }}</p>
        </div>
      </div>

      <p class="desc">{{ event?.description }}</p>

      <div class="bonus-info">
        <p class="bonus-title">🎁 活动奖励</p>
        <div class="bonus-stats">
          <span v-for="stat in theme?.focusStats" :key="stat" class="bonus-item">
            {{ statLabels[stat] }} +{{ Math.round(2 * (event?.bonusMultiplier || 1)) }}
          </span>
        </div>
      </div>

      <div class="actions">
        <button class="btn primary" @click="$emit('confirm')">
          太棒了！
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { GAME_CONFIG } from '../config/gameConfig'

defineProps({
  theme: Object,
  event: Object,
})

defineEmits(['confirm'])

const statLabels = GAME_CONFIG.statLabels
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
  max-width: 400px;
  width: 100%;
  padding: 0;
  overflow: hidden;
  border-width: 2px;
  border-style: solid;
}

.modal-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
}

.event-icon {
  font-size: 2rem;
}

.modal-header h3 {
  margin: 0;
  font-size: 1.1rem;
}

.theme-name {
  margin: 0.2rem 0 0;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.desc {
  padding: 1rem 1.25rem 0;
  margin: 0;
  color: var(--text-secondary);
  line-height: 1.5;
}

.bonus-info {
  margin: 1rem 1.25rem;
  padding: 0.75rem;
  background: var(--bg-secondary);
  border-radius: 8px;
}

.bonus-title {
  margin: 0 0 0.5rem;
  font-weight: 600;
  font-size: 0.9rem;
}

.bonus-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.bonus-item {
  background: var(--accent-soft);
  color: var(--accent);
  padding: 0.25rem 0.6rem;
  border-radius: 8px;
  font-size: 0.8rem;
  font-weight: 600;
}

.actions {
  padding: 0 1.25rem 1.25rem;
  display: flex;
  justify-content: flex-end;
}
</style>
