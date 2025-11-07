import { useStore } from '@/state/store'

export function LayoutControls() {
  const meta = useStore((s) => s.book.meta)
  const setMeta = useStore((s) => s.setMeta)

  return (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Trim Size</label>
        <div className="flex gap-2">
          {(['5x8', '5.5x8.5', '6x9'] as const).map((t) => (
            <button
              key={t}
              className={`flex-1 px-3 py-2 text-sm border rounded transition-all ${
                meta.trim === t
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMeta({ trim: t })}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Margins</label>
        <div className="flex gap-2">
          {(['narrow', 'standard', 'wide'] as const).map((m) => (
            <button
              key={m}
              className={`flex-1 px-3 py-2 text-sm border rounded capitalize transition-all ${
                meta.margins === m
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMeta({ margins: m })}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Paragraph Style</label>
        <div className="flex gap-2">
          {([
            { value: 'firstLineIndent', label: 'Indent' },
            { value: 'block', label: 'Block' }
          ] as const).map(({ value, label }) => (
            <button
              key={value}
              className={`flex-1 px-3 py-2 text-sm border rounded transition-all ${
                meta.paragraphStyle === value
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMeta({ paragraphStyle: value })}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-gray-600 block mb-2">Scene Break</label>
        <div className="flex gap-2">
          {(['***', '♦'] as const).map((g) => (
            <button
              key={g}
              className={`flex-1 px-3 py-2 text-sm border rounded transition-all ${
                meta.sceneGlyph === g
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setMeta({ sceneGlyph: g })}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-3 border-t space-y-2">
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={meta.header}
            onChange={(e) => setMeta({ header: e.target.checked })}
            className="rounded"
          />
          <span>Running headers</span>
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={meta.footer}
            onChange={(e) => setMeta({ footer: e.target.checked })}
            className="rounded"
          />
          <span>Page numbers (footers)</span>
        </label>
      </div>
    </div>
  )
}
