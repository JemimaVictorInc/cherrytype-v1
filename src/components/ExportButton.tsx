import { useStore } from '@/state/store'

export function ExportButton() {
  const book = useStore((s) => s.book)
  
  const handleExport = () => {
    window.print()
  }

  return (
    <button
      onClick={handleExport}
      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm shadow-sm"
    >
      Export PDF
    </button>
  )
}
