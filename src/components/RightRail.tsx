import { FileDrop } from './FileDrop'

export function RightRail() {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-sm font-semibold text-gray-700">Manuscript Input</h2>
      <FileDrop />
      <div className="pt-4 border-t">
        <p className="text-xs text-gray-500 leading-relaxed">
          Paste Markdown or upload a .md file. Use <code className="bg-gray-100 px-1 rounded"># Heading</code> for chapters 
          and <code className="bg-gray-100 px-1 rounded">***</code> for scene breaks.
        </p>
      </div>
    </div>
  )
}
