<script setup lang="ts">
import { useToast } from '../composables/useToast';

const { toasts, removeToast } = useToast();
</script>

<template>
  <div class="toast-container">
    <TransitionGroup name="toast">
      <div 
        v-for="toast in toasts" 
        :key="toast.id" 
        class="toast" 
        :class="toast.type"
        @click="removeToast(toast.id)"
      >
        <span class="message">{{ toast.message }}</span>
        <button class="close-btn">&times;</button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
  pointer-events: none; /* Let clicks pass through container but not toasts */
}

.toast {
  pointer-events: auto;
  min-width: 250px;
  padding: 12px 16px;
  border-radius: 6px;
  color: white;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
}

.toast.success {
  background-color: #10b981; /* Emerald 500 */
}

.toast.error {
  background-color: #ef4444; /* Red 500 */
}

.toast.warning {
  background-color: #f59e0b; /* Amber 500 */
}

.toast.info {
  background-color: #3b82f6; /* Blue 500 */
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  margin-left: 12px;
  cursor: pointer;
  opacity: 0.7;
}

.close-btn:hover {
  opacity: 1;
}

/* Transitions */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(30px);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(30px);
}
</style>
