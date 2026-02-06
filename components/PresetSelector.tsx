'use client'

import { useEditorStore } from '@/store/editor'
import { presets } from '@/lib/presets'
import { Preset } from '@/types'

export default function PresetSelector() {
  const applyPreset = useEditorStore((state) => state.applyPreset)
  const resetFilters = useEditorStore((state) => state.resetFilters)
  const currentPresetId = useEditorStore((state) => state.currentPresetId)

  const handleApplyPreset = (preset: Preset) => {
    if (currentPresetId === preset.id) {
      // 如果点击的是当前选中的预设，则重置滤镜（取消选中）
      resetFilters()
    } else {
      // 如果点击的是不同的预设，则应用该预设
      applyPreset(preset.filters, preset.id)
    }
  }

  return (
    <div className="space-y-3 md:space-y-4">
      <div className="grid grid-cols-2 gap-1.5 md:gap-2">
        {presets.map((preset) => (
          <button
            key={preset.id}
            onClick={() => handleApplyPreset(preset)}
            className={`border-0 px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm text-white rounded-lg font-medium transition-all duration-200 text-left relative overflow-hidden ${currentPresetId === preset.id 
              ? 'bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 shadow-lg shadow-cyan-500/20' 
              : 'bg-gray-700 hover:bg-gray-600'}`}
          >
            <div className="flex items-center relative z-10">
              <span>{preset.name}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
