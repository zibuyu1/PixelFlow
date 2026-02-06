import { create } from 'zustand'
import { Filter, EditorState, HistoryState } from '@/types'
import { generateId } from '@/lib/utils'

interface EditorStore extends EditorState {
  setOriginalImage: (image: HTMLImageElement) => void
  setCurrentImage: (image: HTMLImageElement) => void
  addFilter: (filter: Omit<Filter, 'id'>) => void
  removeFilter: (filterId: string) => void
  updateFilter: (filterId: string, params: Partial<Filter['params']>) => void
  toggleFilter: (filterId: string) => void
  reorderFilters: (fromIndex: number, toIndex: number) => void
  undo: () => void
  redo: () => void
  saveToHistory: () => void
  toggleCompare: () => void
  resetFilters: () => void
  applyPreset: (presetFilters: Filter[], presetId?: string) => void
  setCurrentPresetId: (presetId: string | null) => void
  currentPresetId: string | null
}

const MAX_HISTORY = 10

export const useEditorStore = create<EditorStore>((set, get) => ({
  originalImage: null,
  currentImage: null,
  filters: [],
  history: [],
  historyIndex: -1,
  isComparing: false,
  currentPresetId: null,

  setOriginalImage: (image) => {
    set({ originalImage: image, currentImage: image })
    get().saveToHistory()
  },

  setCurrentImage: (image) => set({ currentImage: image }),

  addFilter: (filter) => {
    const newFilter: Filter = {
      ...filter,
      id: generateId(),
      enabled: true,
    }
    set((state) => ({ filters: [...state.filters, newFilter] }))
    get().saveToHistory()
  },

  removeFilter: (filterId) => {
    set((state) => ({
      filters: state.filters.filter((f) => f.id !== filterId),
    }))
    get().saveToHistory()
  },

  updateFilter: (filterId, params) => {
    set((state) => ({
      filters: state.filters.map((f) =>
        f.id === filterId ? { ...f, params: { ...f.params, ...params } } : f
      ),
    }))
    get().saveToHistory()
  },

  toggleFilter: (filterId) => {
    set((state) => ({
      filters: state.filters.map((f) =>
        f.id === filterId ? { ...f, enabled: !f.enabled } : f
      ),
    }))
    get().saveToHistory()
  },

  reorderFilters: (fromIndex, toIndex) => {
    set((state) => {
      const newFilters = [...state.filters]
      const [removed] = newFilters.splice(fromIndex, 1)
      newFilters.splice(toIndex, 0, removed)
      return { filters: newFilters }
    })
    get().saveToHistory()
  },

  undo: () => {
    const { history, historyIndex } = get()
    if (historyIndex > 0) {
      const newState = history[historyIndex - 1]
      set({
        filters: newState.filters,
        historyIndex: historyIndex - 1,
      })
    }
  },

  redo: () => {
    const { history, historyIndex } = get()
    if (historyIndex < history.length - 1) {
      const newState = history[historyIndex + 1]
      set({
        filters: newState.filters,
        historyIndex: historyIndex + 1,
      })
    }
  },

  saveToHistory: () => {
    const { filters, history, historyIndex } = get()
    const newHistoryState: HistoryState = {
      filters: JSON.parse(JSON.stringify(filters)),
      timestamp: Date.now(),
    }

    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(newHistoryState)

    if (newHistory.length > MAX_HISTORY) {
      newHistory.shift()
    }

    set({
      history: newHistory,
      historyIndex: newHistory.length - 1,
    })
  },

  toggleCompare: () => set((state) => ({ isComparing: !state.isComparing })),

  resetFilters: () => {
    set({ filters: [], currentPresetId: null })
    get().saveToHistory()
  },

  setCurrentPresetId: (presetId: string | null) => {
    set({ currentPresetId: presetId })
  },

  applyPreset: (presetFilters: Filter[], presetId?: string) => {
    // 为预设滤镜生成新的 ID，确保与现有滤镜不冲突
    const newFilters = presetFilters.map(filter => ({
      ...filter,
      id: generateId()
    }))
    
    set({ 
      filters: newFilters,
      currentPresetId: presetId || null
    })
    get().saveToHistory()
  },
}))
