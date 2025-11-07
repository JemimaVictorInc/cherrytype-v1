import { useCallback, useState } from 'react'
import { useStore } from '@/state/store'
import { parseMarkdownToBook } from '@/lib/parser/markdown'

export function FileDrop() {
  const setBook = useStore((s) => s.setBook)
  const [text, setText] = useState('')

  const handleText = useCallback((txt: string) => {
    const book = parseMarkdownToBook(txt)
    setBook(book)
  }, [setBook])

  const onFileUpload = async (file: File) => {
    const content = await file.text()
    if (file.name.endsWith('.md')) {
      setText(content)
      handleText(content)
    } else {
      alert('Please upload a .md file. DOCX support coming soon!')
    }
  }

  return (
    <div className="space-y-3">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={`# Chapter 1 - The Beginning

Your story starts here...

***

After the scene break...

# Chapter 2 - The Journey

And continues...`}
        className="w-full h-64 border border-gray-300 rounded-lg p-3 text-sm font-mono resize-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
      />
      
      <button
        onClick={() => handleText(text)}
        className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium text-sm"
      >
        Parse & Preview
      </button>

      <div className="relative">
        <input
          type="file"
          accept=".md"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) onFileUpload(f)
          }}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        <button className="w-full px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-indigo-400 transition-colors text-sm text-gray-600">
          Or upload .md file
        </button>
      </div>
    </div>
  )
}
