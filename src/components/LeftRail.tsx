import { useStore } from '@/state/store'
import { TemplatePicker } from './TemplatePicker'
import { LayoutControls } from './LayoutControls'

export function LeftRail() {
  const meta = useStore((s) => s.book.meta)
  return (
    <div className="p-4 space-y-6">
      <section>
        <h2 className="text-sm font-semibold text-gray-700 mb-3">Template</h2>
        <TemplatePicker />
      </section>
      <section>
        <h2 className="text-sm font-semibold text-gray-700 mb-3">Layout</h2>
        <LayoutControls />
      </section>
      <section className="pt-4 border-t">
        <div className="text-xs text-gray-500 space-y-1">
          <div>Trim: <span className="font-medium">{meta.trim}</span></div>
          <div>Margins: <span className="font-medium capitalize">{meta.margins}</span></div>
          <div>Template: <span className="font-medium capitalize">{meta.template}</span></div>
        </div>
      </section>
    </div>
  )
}
