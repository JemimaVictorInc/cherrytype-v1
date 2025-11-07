import { useStore } from '@/state/store'
import { useEffect, useRef } from 'react'

export function CenterPreview() {
  const book = useStore((s) => s.book)
  const meta = book.meta
  const contentRef = useRef<HTMLDivElement>(null)

  const trimSizes = {
    '5x8': { width: '5in', height: '8in' },
    '5.5x8.5': { width: '5.5in', height: '8.5in' },
    '6x9': { width: '6in', height: '9in' }
  }

  const marginSizes = {
    narrow: '0.625in 0.5in',
    standard: '0.875in 0.75in',
    wide: '1.125in 1in'
  }

  const trim = trimSizes[meta.trim]
  const margins = marginSizes[meta.margins]

  const getFontFamily = () => {
    switch (meta.template) {
      case 'fiction':
        return "'Libre Baskerville', 'Georgia', serif"
      case 'nonfiction':
        return "'Source Serif Pro', 'Georgia', serif"
      case 'specialty':
        return "'Source Serif Pro', 'Georgia', serif"
      default:
        return "serif"
    }
  }

  return (
    <div className="p-8">
      <div 
        ref={contentRef}
        className="mx-auto bg-white shadow-lg rounded-lg p-12 prose prose-sm max-w-none"
        style={{ 
          width: trim.width,
          minHeight: trim.height,
          fontFamily: getFontFamily(),
          fontSize: '11pt',
          lineHeight: '1.6'
        }}
      >
        {book.title && (
          <div className="text-center mb-12 no-print">
            <h1 className="text-3xl mb-2">{book.title}</h1>
            {book.author && <div className="text-gray-600">{book.author}</div>}
          </div>
        )}
        
        {book.chapters.map((ch, chIndex) => (
          <section key={ch.id} className={`chapter mb-16 ${chIndex > 0 ? 'break-before-page' : ''}`}>
            <h2 className="text-2xl mb-6 text-center">{ch.title}</h2>
            
            {ch.blocks.map((b, i) => {
              if (b.type === 'paragraph') {
                return (
                  <p 
                    key={i} 
                    className="mb-3"
                    style={{
                      textIndent: meta.paragraphStyle === 'firstLineIndent' && i > 0 ? '1.5em' : '0',
                      marginBottom: meta.paragraphStyle === 'block' ? '1em' : '0'
                    }}
                  >
                    {b.text}
                  </p>
                )
              }
              
              if (b.type === 'sceneBreak') {
                return (
                  <div key={i} className="scene-break text-center my-8 text-xl">
                    {meta.sceneGlyph}
                  </div>
                )
              }
              
              if (b.type === 'heading') {
                return <h3 key={i} className="text-xl mt-6 mb-3 font-semibold">{b.text}</h3>
              }
              
              if (b.type === 'quote') {
                return (
                  <blockquote key={i} className="italic border-l-4 border-gray-300 pl-4 my-4">
                    {b.text}
                  </blockquote>
                )
              }
              
              return null
            })}
          </section>
        ))}
      </div>
    </div>
  )
}
