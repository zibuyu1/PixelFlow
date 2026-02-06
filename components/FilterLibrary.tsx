'use client'

import { useEditorStore } from '@/store/editor'
import { filterDefinitions, categoryNames, filterCategories } from '@/lib/filters'

export default function FilterLibrary() {
  const addFilter = useEditorStore((state) => state.addFilter)
  const removeFilter = useEditorStore((state) => state.removeFilter)
  const filters = useEditorStore((state) => state.filters)

  const handleFilterClick = (type: string) => {
    const definition = filterDefinitions.find((f) => f.type === type)
    if (definition) {
      // 检查滤镜是否已经存在
      const existingFilter = filters.find((f) => f.type === type)
      if (existingFilter) {
        // 如果存在，移除它（取消选中）
        removeFilter(existingFilter.id)
      } else {
        // 如果不存在，添加它（选中）
        addFilter({
          type: definition.type,
          name: definition.name,
          category: definition.category,
          params: { ...definition.defaultParams },
          enabled: true,
        })
      }
    }
  }

  return (
    <div className="space-y-4 md:space-y-4">
      <div className="space-y-6 md:space-y-6">
        {filterCategories.map((category) => (
          <div key={category}>
            <h4 className="text-gray-400 text-xs md:text-sm font-medium mb-1.5 md:mb-2">
              {categoryNames[category as keyof typeof categoryNames]}
            </h4>
            <div className="grid grid-cols-2 gap-1.5 md:gap-2">
              {filterDefinitions
                .filter((f) => f.category === category)
                .map((filter) => {
                  // 检查滤镜是否已添加
                  const isSelected = filters.some((f) => f.type === filter.type)
                  
                  return (
                    <button
                      key={filter.type}
                      onClick={() => handleFilterClick(filter.type)}
                      className={`px-3 py-1.5 md:px-4 md:py-2 text-xs md:text-sm rounded-lg transition-all duration-200 relative overflow-hidden ${isSelected 
                        ? 'bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-700 hover:to-cyan-700 text-white shadow-lg shadow-cyan-500/20' 
                        : 'bg-gray-700 hover:bg-gray-600 text-white'}`}
                    >
                      <div className="flex items-center relative z-10">
                        <span className="font-medium">{filter.name}</span>
                      </div>
                      {isSelected && (
                        <div className="absolute -right-12 -top-12 w-24 h-24 bg-white/10 rounded-full blur-2xl"></div>
                      )}
                    </button>
                  )
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
