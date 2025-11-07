import { useStore } from '@/state/store'

export function TemplatePicker() {
  const meta = useStore((s) => s.book.meta)
  const setMeta = useStore((s) => s.setMeta)

  const templates = [
    {
      id: 'fiction' as const,
      name: 'Fiction Classic',
      desc: 'Serif body with elegant chapter titles'
    },
    {
      id: 'nonfiction' as const,
      name: 'Non-Fiction Clean',
      desc: 'Sans headings with serif body text'
    },
    {
      id: 'specialty' as const,
      name: 'Specialty Reference',
      desc: 'Compact layout for reference works'
    }
  ]

  return (
    <div className="space-y-2">
      {templates.map((tpl) => (
        <button
          key={tpl.id}
          className={`w-full border rounded-lg px-3 py-3 text-left transition-all hover:border-indigo-400 ${
            meta.template === tpl.id 
              ? 'border-indigo-500 bg-indigo-50 ring-2 ring-indigo-200' 
              : 'border-gray-200'
          }`}
          onClick={() => setMeta({ template: tpl.id })}
        >
          <div className="text-sm font-medium">{tpl.name}</div>
          <div className="text-xs text-gray-500 mt-1">{tpl.desc}</div>
        </button>
      ))}
    </div>
  )
}
