<template>
  <div class="modal-overlay">
    <div class="modal card" :style="{ borderColor: theme?.color }">
      <div class="modal-header" :style="{ background: `linear-gradient(135deg, ${theme?.color}33, transparent)` }">
        <span class="trophy-icon">🏆</span>
        <div>
          <h3>企划周结算</h3>
          <p class="theme-name">{{ theme?.name }}</p>
        </div>
      </div>

      <div class="result-section">
        <div class="score-row">
          <span class="score-label">任务完成</span>
          <span class="score-value">{{ completedCount }} / {{ totalTasks }}</span>
        </div>
        <div class="score-bar">
          <div
            class="score-fill"
            :style="{
              width: `${(completedCount / totalTasks) * 100}%`,
              background: theme?.color,
            }"
          ></div>
        </div>
      </div>

      <div class="tier-badge" :class="tier">
        <span class="tier-icon">{{ tierIcon }}</span>
        <span class="tier-title">{{ reward?.title }}</span>
      </div>

      <div class="rewards-section">
        <p class="rewards-title">🎁 获得奖励</p>
        <div class="rewards-list">
          <div v-if="reward?.fans" class="reward-item">
            <span class="reward-icon">👥</span>
            <span>粉丝 +{{ reward.fans.toLocaleString() }}</span>
          </div>
          <div v-if="reward?.money" class="reward-item">
            <span class="reward-icon">💰</span>
            <span>奖金 ¥{{ reward.money.toLocaleString() }}</span>
          </div>
          <div v-if="reward?.statBoost" class="reward-item">
            <span class="reward-icon">📈</span>
            <span>
              <span v-for="(val, stat) in reward.statBoost" :key="stat">
                {{ statLabels[stat] }} +{{ val }}
              </span>
            </span>
          </div>
        </div>
      </div>

      <div class="actions">
        <button class="btn primary" @click="$emit('confirm')">
          领取奖励
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { GAME_CONFIG } from '../config/gameConfig'

const props = defineProps({
  theme: Object,
  completedCount: Number,
  totalTasks: Number,
  reward: Object,
  tier: String,
})

defineEmits(['confirm'])

const statLabels = GAME_CONFIG.statLabels

const tierIcon = computed(() => {
  switch (props.tier) {
    case 'perfect': return '👑'
    case 'good': return '⭐'
    default: return '🎖️'
  }
})
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 140;
  padding: 1rem;
}

.modal {
  max-width: 420px;
  width: 100%;
  padding: 0;
  overflow: hidden;
  border-width: 3px;
  border-style: solid;
  animation: popIn 0.4s ease-out;
}

@keyframes popIn {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

.modal-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1.25rem 1.5rem;
}

.trophy-icon {
  font-size: 2.5rem;
  animation: bounce 1s ease infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.modal-header h3 {
  margin: 0;
  font-size: 1.25rem;
}

.theme-name {
  margin: 0.2rem 0 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.result-section {
  padding: 1rem 1.5rem;
}

.score-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.score-label {
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.score-value {
  font-weight: 700;
  font-size: 1rem;
}

.score-bar {
  height: 10px;
  background: var(--bg-secondary);
  border-radius: 5px;
  overflow: hidden;
}

.score-fill {
  height: 100%;
  border-radius: 5px;
  transition: width 0.5s ease;
}

.tier-badge {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.75rem;
  margin: 0 1.5rem;
  border-radius: 10px;
  font-weight: 700;
  font-size: 1.1rem;
}

.tier-badge.perfect {
  background: linear-gradient(135deg, #f1c40f33, #e67e2233);
  border: 2px solid #f1c40f;
  color: #f39c12;
}

.tier-badge.good {
  background: linear-gradient(135deg, #3498db33, #2980b933);
  border: 2px solid #3498db;
  color: #3498db;
}

.tier-badge.participation {
  background: linear-gradient(135deg, #95a5a633, #7f8c8d33);
  border: 2px solid #95a5a6;
  color: #7f8c8d;
}

.tier-icon {
  font-size: 1.5rem;
}

.rewards-section {
  padding: 1rem 1.5rem;
}

.rewards-title {
  margin: 0 0 0.75rem;
  font-weight: 600;
  font-size: 0.9rem;
}

.rewards-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.reward-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.75rem;
  background: var(--bg-secondary);
  border-radius: 8px;
  font-size: 0.9rem;
}

.reward-icon {
  font-size: 1.1rem;
}

.actions {
  padding: 0 1.5rem 1.5rem;
  display: flex;
  justify-content: flex-end;
}
</style>
