<script setup lang="ts">
import { ref, computed } from 'vue';

interface Folder {
  id: string;
  name: string;
  children?: Folder[];
}

const props = defineProps<{
  folder: Folder;
  selectedId: string | null;
  level: number;
}>();

const emit = defineEmits<{
  (e: 'select', id: string): void;
}>();

const isOpen = ref(false);

const hasChildren = computed(() => props.folder.children && props.folder.children.length > 0);

function toggle() {
  if (hasChildren.value) {
    isOpen.value = !isOpen.value;
  }
  emit('select', props.folder.id);
}

function onSelect(id: string) {
  emit('select', id);
}
</script>

<template>
  <div class="tree-node">
    <div 
      class="node-content" 
      :class="{ 'selected': selectedId === folder.id }"
      :style="{ paddingLeft: (level * 20) + 'px' }"
      @click.stop="toggle"
    >
      <span v-if="hasChildren" class="toggle-icon">{{ isOpen ? '▼' : '▶' }}</span>
      <span v-else class="spacer"></span>
      <span class="icon">📁</span>
      <span class="label">{{ folder.name }}</span>
    </div>
    
    <div v-if="isOpen && hasChildren" class="children">
      <TreeNode 
        v-for="child in folder.children" 
        :key="child.id" 
        :folder="child" 
        :selectedId="selectedId" 
        :level="level + 1"
        @select="onSelect"
      />
    </div>
  </div>
</template>

<style scoped>
.node-content {
  display: flex;
  align-items: center;
  padding: 4px 8px;
  cursor: pointer;
  user-select: none;
  transition: background-color 0.2s;
  color: #e0e0e0;
}

.node-content:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.node-content.selected {
  background-color: rgba(50, 150, 255, 0.2);
  border-left: 2px solid #3296ff;
}

.toggle-icon {
  width: 20px;
  text-align: center;
  font-size: 10px;
  color: #888;
}

.spacer {
  width: 20px;
}

.icon {
  margin-right: 8px;
  font-size: 16px;
}

.label {
  font-size: 14px;
}
</style>
