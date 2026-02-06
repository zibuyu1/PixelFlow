'use client'

import { useEditorStore } from '@/store/editor'

export default function Toolbar() {
  const toggleCompare = useEditorStore((state) => state.toggleCompare)
  const isComparing = useEditorStore((state) => state.isComparing)
  const undo = useEditorStore((state) => state.undo)
  const redo = useEditorStore((state) => state.redo)
  const historyIndex = useEditorStore((state) => state.historyIndex)
  const history = useEditorStore((state) => state.history)
  const resetFilters = useEditorStore((state) => state.resetFilters)

  return (
    <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
      <button
        onClick={undo}
        disabled={historyIndex <= 0}
        className="p-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-850 disabled:text-gray-500 text-white rounded-lg transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-cyan-500/10 border border-gray-700"
        title="Undo"
      >
        <svg
          className="w-4 sm:w-5 h-4 sm:h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
          />
        </svg>
      </button>
      <button
        onClick={redo}
        disabled={historyIndex >= history.length - 1}
        className="p-2 bg-gray-800 hover:bg-gray-700 disabled:bg-gray-850 disabled:text-gray-500 text-white rounded-lg transition-all duration-200 shadow-md hover:shadow-lg hover:shadow-cyan-500/10 border border-gray-700"
        title="Redo"
      >
        <svg
          className="w-4 sm:w-5 h-4 sm:h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 10h-10a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6"
          />
        </svg>
      </button>
      <div className="hidden sm:block w-px h-6 bg-gray-700" />
      <button
        onClick={toggleCompare}
        className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg border text-sm sm:text-base ${isComparing
          ? 'bg-gradient-to-r from-green-600 to-emerald-700 text-white border-green-500 shadow-green-500/20'
          : 'bg-gray-800 hover:bg-gray-700 text-white border-gray-700 hover:shadow-cyan-500/10'
        }`}
      >
        {isComparing ? 'Show Effect' : 'Compare Original'}
      </button>
      <button
        onClick={resetFilters}
        className="px-3 sm:px-4 py-2 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-700 hover:to-rose-800 text-white rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg border border-red-500 shadow-red-500/20 text-sm sm:text-base"
      >
        Reset
      </button>
    </div>
  )
}
