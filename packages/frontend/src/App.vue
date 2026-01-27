<script setup lang="ts">
import { ref, onMounted } from 'vue';
import TreeNode from './components/TreeNode.vue';
import ToastNotification from './components/ToastNotification.vue';
import { api } from './utils/api';

interface Folder {
  id: string;
  name: string;
  children?: Folder[];
  parentId?: string | null;
}

const folders = ref<Folder[]>([]);
const currentFolder = ref<Folder | null>(null);
const currentSubFolders = ref<Folder[]>([]);
const selectedId = ref<string | null>(null);

// Search State
const searchQuery = ref('');
const searchResults = ref<Folder[]>([]);
const isSearching = ref(false);

async function fetchTree() {
  try {
    const response = await api.get<{ data: Folder[] }>('/folders');
    folders.value = response.data;
  } catch (e) {
    console.error("Failed to fetch tree", e);
  }
}

async function fetchDetails(id: string) {
  try {
    const response = await api.get<{ data: Folder }>('/folders/' + id);
    if (response.data) {
      currentFolder.value = response.data;
      currentSubFolders.value = response.data.children || [];
      selectedId.value = id; // Update selectedId when details are fetched
    }
  } catch (e) {
    // Optional: clear selection if not found?
    currentFolder.value = null;
  }
}

async function performSearch() {
  if (!searchQuery.value.trim()) {
    isSearching.value = false;
    // If we have a selected folder, restore its view, otherwise clear
    if (selectedId.value) {
      fetchDetails(selectedId.value);
    } else {
      currentFolder.value = null;
    }
    return;
  }

  isSearching.value = true;
  selectedId.value = null; // Deselect tree node when searching
  currentFolder.value = { id: 'search', name: `Search Results: "${searchQuery.value}"`, children: [] }; // Virtual folder
  
  try {
    const response = await api.get<{ data: Folder[] }>(`/folders/search?q=${encodeURIComponent(searchQuery.value)}`);
    searchResults.value = response.data;
    currentSubFolders.value = searchResults.value;
  } catch (e) {
     searchResults.value = [];
     currentSubFolders.value = [];
  }
}

// Debounce search slightly or just use enter
let debounceTimeout: any;
function handleSearchInput() {
  clearTimeout(debounceTimeout);
  debounceTimeout = setTimeout(() => {
    performSearch();
  }, 300);
}

onMounted(() => {
  fetchTree();
});

function handleSelect(id: string) {
  // Clear search when selecting a folder from tree
  searchQuery.value = '';
  isSearching.value = false;
  selectedId.value = id; // Immediate UI update
  fetchDetails(id);
}
</script>

<template>
  <ToastNotification />
  <div class="explorer-container">
    <div class="split-pane">
      <div class="left-panel">
        <div class="sidebar-header">Folders</div>
        <div class="tree-view">
          <TreeNode 
            v-for="root in folders" 
            :key="root.id" 
            :folder="root" 
            :selectedId="selectedId" 
            :level="0"
            @select="handleSelect"
          />
        </div>
      </div>
      
      <div class="right-panel">
        <div class="content-header">
          <div class="breadcrumb" v-if="currentFolder">
            <span class="crumb-icon">{{ isSearching ? '🔍' : '📁' }}</span>
            <span class="crumb-text">{{ currentFolder.name }}</span>
          </div>
          <div class="breadcrumb placeholder" v-else>
            <span class="crumb-text">Select a folder to view contents</span>
          </div>
          
          <div class="search-box">
            <input 
              type="text" 
              v-model="searchQuery" 
              @input="handleSearchInput" 
              placeholder="Search folders..." 
            />
          </div>
        </div>
        
        <div class="content-body">
          <div class="content-grid" v-if="currentFolder">
            <!-- Subfolders / Search Results -->
            <div 
              v-for="sub in currentSubFolders" 
              :key="sub.id" 
              class="grid-item folder"
              @click="handleSelect(sub.id)"
              title="Double click to open"
              @dblclick="handleSelect(sub.id)"
            >
              <span class="grid-icon">📁</span>
              <span class="grid-label">{{ sub.name }}</span>
            </div>
            
            <div v-if="currentSubFolders.length === 0" class="empty-state">
              <div class="empty-icon">{{ isSearching ? '🔍' : '📂' }}</div>
              <div class="empty-text">{{ isSearching ? 'No results found.' : 'This folder is empty.' }}</div>
            </div>
          </div>
          <div v-else class="welcome-state">
            <div class="welcome-icon">💻</div>
            <div class="welcome-text">Select a folder from the sidebar</div>
          </div>
        </div>
        
        <div class="status-bar" v-if="currentFolder">
          <span class="status-item">{{ currentSubFolders.length }} item(s)</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Previous styles remain... adding search styles */
.search-box {
  margin-left: auto; /* Push to right */
  margin-right: 8px;
}

.search-box input {
  background-color: var(--hover-bg);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 6px 12px;
  border-radius: 4px;
  outline: none;
  font-size: 13px;
  width: 200px;
  transition: all 0.2s;
}

.search-box input:focus {
  border-color: var(--accent-color);
  width: 240px;
  background-color: var(--bg-color);
}

.explorer-container {
  height: 100vh;
  width: 100vw;
  background-color: var(--bg-color);
  color: var(--text-primary);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.split-pane {
  display: flex;
  flex: 1;
  overflow: hidden;
}

.left-panel {
  width: 300px;
  background-color: var(--sidebar-bg);
  border-right: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  user-select: none;
}

.sidebar-header {
  padding: 12px 16px;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 11px;
  color: var(--text-secondary);
  letter-spacing: 0.5px;
}

.tree-view {
  padding-bottom: 20px;
}

.right-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  background-color: var(--bg-color);
  overflow: hidden;
}

.content-header {
  padding: 0 16px;
  height: 48px;
  border-bottom: 1px solid var(--border-color);
  display: flex;
  align-items: center;
  background-color: var(--bg-color);
}

.breadcrumb {
  display: flex;
  align-items: center;
  font-size: 14px;
  color: var(--text-primary);
}

.placeholder {
  color: var(--text-secondary);
  font-style: italic;
}

.crumb-icon {
  margin-right: 8px;
  font-size: 16px;
}

.crumb-text {
  font-weight: 500;
}

.content-body {
  flex: 1;
  overflow-y: auto;
  padding: 10px;
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 8px;
  padding: 10px;
}

.grid-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 8px;
  border: 1px solid transparent;
  border-radius: 4px;
  cursor: default;
  transition: all 0.1s;
}

.grid-item:hover {
  background-color: var(--hover-bg);
  border-color: rgba(255, 255, 255, 0.05);
}

.grid-item:active {
  background-color: rgba(255, 255, 255, 0.1);
}

.grid-icon {
  font-size: 42px;
  margin-bottom: 6px;
  color: #dcb67a; /* Folder color */
}

.grid-label {
  font-size: 12px;
  text-align: center;
  word-break: break-word;
  line-height: 1.4;
  color: var(--text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.status-bar {
  height: 28px;
  background-color: var(--accent-color);
  color: white;
  display: flex;
  align-items: center;
  padding: 0 16px;
  font-size: 12px;
}

.empty-state, .welcome-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-secondary);
  padding-bottom: 60px;
}

.empty-icon, .welcome-icon {
  font-size: 64px;
  margin-bottom: 16px;
  opacity: 0.5;
}

.empty-text, .welcome-text {
  font-size: 14px;
}
</style>
