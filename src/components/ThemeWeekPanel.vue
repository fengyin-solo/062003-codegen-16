<template>
  <div class="theme-week-panel card" :style="{ borderColor: theme?.color }">
    <div v-if="theme" class="active-week">
      <div class="week-header" :style="{ background: `linear-gradient(135deg, ${theme.color}22, transparent)` }">
        <span class="week-icon">{{ theme.icon }}</span>
        <div class="week-info">
          <h3>{{ theme.name }}</h3>
          <p class="week-desc">{{ theme.description }}</p>
        </div>
      </div>

      <div class="week-progress">
        <div class="progress-bar">
          <div
            class="progress-fill"
            :style="{
              width: `${(themeWeekState.dayInWeek - 1) / 7 * 100}%`,
              background: theme.color,
            }"
          ></div>
        </div>
        <span class="day-count">第 {{ themeWeekState.dayInWeek }} / 7 天</span>
      </div>

      <div v-if="todayTask" class="today-task">
        <div class="task-header">
          <span class="task-label">📋 今日任务</span>
          <span class="task-status" :class="{ done: taskCompleted }">
            {{ taskCompleted ? '✓ 已完成' : '进行中' }}
          </span>
        </div>
        <p class="task-desc">{{ todayTask.description }}</p>
        <div class="task-reward">
          <span class="reward-label">奖励：</span>
          <span v-if="todayTask.reward?.fans" class="reward-item">👥 +{{ todayTask.reward.fans }}</span>
          <span v-if="todayTask.reward?.statBoost" class="reward-item">
            <span v-for="(val, stat) in todayTask.reward.statBoost" :key="stat">
              {{ statLabels[stat] }} +{{ val }}
            </span>
          </span>
          <span v-if="todayTask.reward?.stressRelief" class="reward-item">
            😌 压力 -{{ todayTask.reward.stressRelief }}
          </span>
        </div>
      </div>

      <div class="tasks-list">
        <div class="tasks-title">全部任务</div>
        <div
          v-for="task in theme.dailyTasks"
          :key="task.day"
          class="task-item"
          :class="{
            completed: themeWeekState.tasksCompleted.includes(task.day),
            current: task.day === themeWeekState.dayInWeek,
          }"
        >
          <span class="task-day">D{{ task.day }}</span>
          <span class="task-name">{{ task.description }}</span>
          <span class="task-check">{{ themeWeekState.tasksCompleted.includes(task.day) ? '✓' : '' }}</span>
        </div>
      </div>

      <div v-if="themeWeekState.titles?.length > 0" class="titles-section">
        <div class="titles-title">🏆 获得称号</div>
        <div class="titles-list">
          <span v-for="(title, idx) in themeWeekState.titles" :key="idx" class="title-tag">
            {{ title }}
          </span>
        </div>
      </div>
    </div>

    <div v-else class="no-active-week">
      <div class="no-week-icon">
        <span v-if="hasPendingInvitation">🎉</span>
        <span v-else>📅</span>
      </div>
      <p v-if="hasPendingInvitation" class="invitation-pending">
        新一期企划周已开启！<br/>请在弹窗中选择主题
      </p>
      <template v-else>
        <p class="no-week-text">当前没有进行中的企划周</p>
        <p v-if="nextDay" class="next-week">
          下次企划周：第 {{ nextDay }} 天
        </p>
      </template>
      <p class="hint">
        参与企划周可获得额外奖励和专属称号！
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { GAME_CONFIG } from '../config/gameConfig'

const props = defineProps({
  theme: Object,
  themeWeekState: Object,
  todayTask: Object,
  taskCompleted: Boolean,
  nextDay: Number,
  hasPendingInvitation: Boolean,
})

const statLabels = GAME_CONFIG.statLabels
</script>

<style scoped>
.theme-week-panel {
  border-width: 2px;
  border-style: solid;
  border-color: var(--border);
  border-radius: 12px;
  overflow: hidden;
}

.week-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  margin: -1px -1px 0;
  border-radius: 10px 10px 0 0;
}

.week-icon {
  font-size: 2rem;
}

.week-info h3 {
  margin: 0;
  font-size: 1.1rem;
}

.week-desc {
  margin: 0.25rem 0 0;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.week-progress {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--border);
}

.progress-bar {
  height: 6px;
  background: var(--bg-secondary);
  border-radius: 3px;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.progress-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.3s ease;
}

.day-count {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.today-task {
  padding: 0.75rem 1rem;
  background: var(--bg-secondary);
  margin: 0.75rem;
  border-radius: 8px;
}

.task-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.task-label {
  font-weight: 600;
  font-size: 0.9rem;
}

.task-status {
  font-size: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  background: var(--warning);
  color: white;
}

.task-status.done {
  background: var(--success, #27ae60);
}

.task-desc {
  font-size: 0.85rem;
  margin: 0 0 0.5rem;
  color: var(--text-secondary);
}

.task-reward {
  font-size: 0.75rem;
  color: var(--accent);
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.reward-item {
  background: var(--accent-soft);
  padding: 0.2rem 0.5rem;
  border-radius: 6px;
}

.tasks-list {
  padding: 0 1rem 1rem;
}

.tasks-title {
  font-weight: 600;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
  color: var(--text-secondary);
}

.task-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.6rem;
  border-radius: 6px;
  font-size: 0.8rem;
  transition: all 0.2s;
}

.task-item.current {
  background: var(--accent-soft);
  border: 1px solid var(--accent);
}

.task-item.completed {
  opacity: 0.6;
  text-decoration: line-through;
}

.task-day {
  font-weight: 700;
  color: var(--accent);
  width: 32px;
}

.task-name {
  flex: 1;
}

.task-check {
  color: var(--success, #27ae60);
  font-weight: 700;
  width: 20px;
  text-align: center;
}

.titles-section {
  padding: 0.75rem 1rem;
  border-top: 1px solid var(--border);
}

.titles-title {
  font-weight: 600;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
}

.titles-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.title-tag {
  background: linear-gradient(135deg, #f1c40f33, #e67e2233);
  border: 1px solid #f1c40f;
  color: #f39c12;
  padding: 0.25rem 0.6rem;
  border-radius: 12px;
  font-size: 0.75rem;
  font-weight: 600;
}

.no-active-week {
  text-align: center;
  padding: 2rem 1rem;
}

.no-week-icon {
  font-size: 2.5rem;
  margin-bottom: 0.75rem;
}

.no-week-text {
  margin: 0 0 0.5rem;
  font-weight: 600;
}

.invitation-pending {
  margin: 0 0 0.5rem;
  font-weight: 600;
  color: var(--accent);
  line-height: 1.5;
}

.next-week {
  font-size: 0.85rem;
  color: var(--accent);
  margin: 0 0 0.5rem;
}

.hint {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin: 0;
}
</style>
