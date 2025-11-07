import type { Book, Chapter } from '@/state/store'
import { marked } from 'marked'

export function parseMarkdownToBook(md: string): Book {
  const tokens = marked.lexer(md)
  const chapters: Chapter[] = []
  let current: Chapter | null = null

  for (const t of tokens) {
    if (t.type === 'heading' && t.depth === 1) {
      if (current) chapters.push(current)
      current = { 
        id: Math.random().toString(36).slice(2), 
        title: t.text, 
        blocks: [] 
      }
    } else if (t.type === 'paragraph') {
      if (!current) {
        current = { 
          id: Math.random().toString(36).slice(2), 
          title: 'Untitled Chapter', 
          blocks: [] 
        }
      }
      
      const trimmed = t.text.trim()
      if (trimmed === '***' || trimmed === '— — —' || trimmed === '♦') {
        current.blocks.push({ type: 'sceneBreak', glyph: '***' })
      } else {
        current.blocks.push({ type: 'paragraph', text: t.text })
      }
    } else if (t.type === 'heading' && t.depth >= 2) {
      if (!current) {
        current = { 
          id: Math.random().toString(36).slice(2), 
          title: 'Untitled Chapter', 
          blocks: [] 
        }
      }
      current.blocks.push({ 
        type: 'heading', 
        level: Math.min(t.depth, 3) as 1 | 2 | 3, 
        text: t.text 
      })
    } else if (t.type === 'blockquote') {
      if (!current) {
        current = { 
          id: Math.random().toString(36).slice(2), 
          title: 'Untitled Chapter', 
          blocks: [] 
        }
      }
      current.blocks.push({ type: 'quote', text: t.text })
    }
  }
  
  if (current) chapters.push(current)

  return {
    title: 'Imported Manuscript',
    author: '',
    chapters: chapters.length ? chapters : [{
      id: 'ch1',
      title: 'Untitled Chapter',
      blocks: [{ type: 'paragraph', text: md }]
    }],
    meta: {
      trim: '6x9',
      margins: 'standard',
      header: true,
      footer: true,
      paragraphStyle: 'firstLineIndent',
      sceneGlyph: '***',
      template: 'fiction',
      includeTOC: false
    }
  }
}
