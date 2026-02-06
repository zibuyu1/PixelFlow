'use client'

import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { useEditorStore } from '@/store/editor'
import { filterDefinitions } from '@/lib/filters'

function SortableFilter({ filter, index }: { filter: any; index: number }) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: filter.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const removeFilter = useEditorStore((state) => state.removeFilter)
  const updateFilter = useEditorStore((state) => state.updateFilter)
  const toggleFilter = useEditorStore((state) => state.toggleFilter)

  const definition = filterDefinitions.find((f) => f.type === filter.type)

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-gray-800 rounded-lg p-3.5 md:p-4 ${!filter.enabled ? 'opacity-50' : ''}`}
    >
      <div className="flex items-center justify-between mb-2.5 md:mb-3">
        <div className="flex items-center gap-1.5 md:gap-2">
          <button
            {...attributes}
            {...listeners}
            className="text-gray-400 hover:text-white cursor-grab"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 8h16M4 16h16"
              />
            </svg>
          </button>
          <span className="text-white text-sm md:text-base font-medium">{filter.name}</span>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2">
          <button
            onClick={() => toggleFilter(filter.id)}
            className={`px-2.5 py-0.75 md:px-3 md:py-1 text-xs rounded font-medium transition-all duration-200 shadow-md hover:shadow-lg border ${
              filter.enabled
                ? 'bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 text-white border-green-500 shadow-green-500/20'
                : 'bg-gray-700 hover:bg-gray-600 text-gray-300 border-gray-600'
            }`}
          >
            {filter.enabled ? 'Enabled' : 'Disabled'}
          </button>
          <button
            onClick={() => removeFilter(filter.id)}
            className="text-red-400 hover:text-red-300"
          >
            <svg
              className="w-4 h-4 md:w-5 md:h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
      {definition && (
        <div className="space-y-2.5 md:space-y-3">
          <div>
            <div className="flex justify-between items-center">
              <label className="text-gray-300 text-xs md:text-sm font-medium">Intensity</label>
              <span className="text-cyan-400 text-xs md:text-sm font-mono">
                {filter.params.intensity % 1 === 0 
                  ? filter.params.intensity.toFixed(0) 
                  : (filter.params.intensity * 10 % 1 === 0 
                      ? filter.params.intensity.toFixed(1) 
                      : filter.params.intensity.toFixed(2)
                    )
                }
              </span>
            </div>
            <div className="mt-1.5 md:mt-2 relative h-5 md:h-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
                    style={{ width: `${(filter.params.intensity / definition.maxIntensity) * 100}%` }}
                  ></div>
                </div>
              </div>
              <input
                type="range"
                min={definition.minIntensity}
                max={definition.maxIntensity}
                step={0.01}
                value={filter.params.intensity}
                onChange={(e) =>
                  updateFilter(filter.id, { intensity: parseFloat(e.target.value) })
                }
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
              />
              <div 
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 bg-white rounded-full shadow-md border-2 border-cyan-500 z-20 flex items-center justify-center"
                style={{ left: `${(filter.params.intensity / definition.maxIntensity) * 100}%`, transform: 'translate(-50%, -50%)' }}
              >
                <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
              </div>
            </div>
          </div>
          
          {/* 基础调整滤镜的特殊参数控制 */}
          {filter.type === 'basicAdjustment' && (
            <div className="space-y-2.5 md:space-y-3 pt-2.5 md:pt-3 border-t border-gray-700">
              {[
                { name: 'Saturation', key: 'saturation', min: -50, max: 50 },
                { name: 'Contrast', key: 'contrast', min: -50, max: 50 },
                { name: 'Shadows', key: 'shadows', min: -50, max: 50 },
                { name: 'Highlights', key: 'highlights', min: -50, max: 50 },
                { name: 'Temperature', key: 'temperature', min: -50, max: 50 },
                { name: 'Tint', key: 'tint', min: -50, max: 50 },
              ].map((param) => (
                <div key={param.key}>
                  <div className="flex justify-between items-center">
                    <label className="text-gray-300 text-xs md:text-sm font-medium">{param.name}</label>
                    <span className="text-cyan-400 text-xs md:text-sm font-mono">
                      {typeof filter.params[param.key] === 'number' 
                        ? (filter.params[param.key] % 1 === 0 
                            ? filter.params[param.key].toFixed(0) 
                            : (filter.params[param.key] * 10 % 1 === 0 
                                ? filter.params[param.key].toFixed(1) 
                                : filter.params[param.key].toFixed(2)
                              )
                          ) 
                        : 0
                      }
                    </span>
                  </div>
                  <div className="mt-1.5 md:mt-2 relative h-5 md:h-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full"
                          style={{ 
                            width: `${((filter.params[param.key] || 0) - param.min) / (param.max - param.min) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={param.min}
                      max={param.max}
                      step={1}
                      value={filter.params[param.key] || 0}
                      onChange={(e) =>
                        updateFilter(filter.id, { [param.key]: parseFloat(e.target.value) })
                      }
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-30"
                    />
                    <div 
                      className="absolute top-1/2 -translate-y-1/2 w-4 h-4 md:w-5 md:h-5 bg-white rounded-full shadow-md border-2 border-cyan-500 z-20 flex items-center justify-center"
                      style={{ left: `${((filter.params[param.key] || 0) - param.min) / (param.max - param.min) * 100}%`, transform: 'translate(-50%, -50%)' }}
                    >
                      <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function FilterList() {
  const filters = useEditorStore((state) => state.filters)
  const reorderFilters = useEditorStore((state) => state.reorderFilters)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = filters.findIndex((f) => f.id === active.id)
      const newIndex = filters.findIndex((f) => f.id === over.id)
      reorderFilters(oldIndex, newIndex)
    }
  }

  if (filters.length === 0) {
    return null
  }

  return (
    <div className="space-y-3 md:space-y-4">
      <div className="p-2.5 md:p-3 bg-gray-700/50 rounded-lg">
        <p className="text-gray-300 text-xs md:text-sm">
          ✏️ Click filter cards to expand detailed controls, drag to reorder
        </p>
      </div>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={filters.map((f) => f.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2.5 md:space-y-3">
            {filters.map((filter, index) => (
              <SortableFilter key={filter.id} filter={filter} index={index} />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  )
}
