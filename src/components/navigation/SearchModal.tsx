import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { Search, X, ArrowRight, FileText, Cpu, BarChart2, BookOpen, Layers, Building2, Users } from 'lucide-react'

interface SearchModalProps {
  open: boolean
  onClose: () => void
}

interface SearchEntry {
  title: string
  description: string
  category: string
  to: string
  icon: typeof Search
}

const SEARCH_DATA: SearchEntry[] = [
  {
    title: 'Technology & Architecture',
    description: 'Inference runtime and memory optimization engine for long context',
    category: 'Technology',
    to: '/technology',
    icon: Cpu,
  },
  {
    title: 'Qwen3-1.7B x AVIKRAT',
    description: 'Research demonstration of persistent-state inference with Qwen3-1.7B — validation in progress.',
    category: 'Models',
    to: '/models/qwen3-1.7b',
    icon: Cpu,
  },
  {
    title: 'All Models',
    description: 'Explore our catalog of supported foundation models and architectures',
    category: 'Models',
    to: '/models',
    icon: Layers,
  },
  {
    title: 'WhisperType — Products',
    description: 'Download offline AI voice typing app for Windows & Linux (Powered by AVIKRAT)',
    category: 'Products',
    to: '/products',
    icon: Cpu,
  },
  {
    title: 'Benchmarks Framework',
    description: 'Evaluation dimensions and methodology — results pending validation.',
    category: 'Benchmarks',
    to: '/benchmarks',
    icon: BarChart2,
  },
  {
    title: 'Solutions & Applications',
    description: 'Workload areas where efficient inference may matter — areas of investigation, not shipped products.',
    category: 'Solutions',
    to: '/solutions',
    icon: Layers,
  },
  {
    title: 'Research & Publications',
    description: 'Foundational investigations and deep-tech architecture specifications',
    category: 'Research',
    to: '/research',
    icon: BookOpen,
  },
  {
    title: 'Solutions & Applications',
    description: 'Workload areas where efficient inference may matter — areas of investigation, not shipped products.',
    category: 'Solutions',
    to: '/solutions',
    icon: Layers,
  },
  {
    title: 'About AVIKRAT',
    description: 'Our mission, deep-tech engineering principles, and leadership',
    category: 'Company',
    to: '/company',
    icon: Building2,
  },
  {
    title: 'Interns',
    description: 'Students interning with AVIKRAT as AI Model Developers',
    category: 'Company',
    to: '/interns',
    icon: Users,
  },
  {
    title: 'Resources & Press',
    description: 'Documentation, media kit, and architectural whitepapers',
    category: 'Company',
    to: '/resources',
    icon: FileText,
  },
  {
    title: 'Contact Engineering',
    description: 'Direct inquiry channel to discuss deployment or research partnerships',
    category: 'Contact',
    to: '/contact',
    icon: ArrowRight,
  },
]

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const filtered = SEARCH_DATA.filter((item) => {
    const q = query.toLowerCase().trim()
    if (!q) return true
    return (
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    )
  })

  useEffect(() => {
    if (open) {
      setQuery('')
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 50)
      const origOverflow = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = origOverflow
      }
    }
  }, [open])

  useEffect(() => {
    setSelectedIndex(0)
  }, [query])

  useEffect(() => {
    if (!open) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev + 1) % (filtered.length || 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % (filtered.length || 1))
      } else if (e.key === 'Enter') {
        if (filtered[selectedIndex]) {
          e.preventDefault()
          navigate(filtered[selectedIndex].to)
          onClose()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, filtered, selectedIndex, navigate, onClose])

  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-sm transition-all"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search AVIKRAT"
      data-theme="dark"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl bg-navy-900 shadow-2xl shadow-black/50 border border-white/10 transition-all animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search className="h-5 w-5 text-white/40 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search technology, models, benchmarks, research..."
            className="w-full bg-transparent text-sm text-white placeholder-white/40 outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded p-1 text-white/40 hover:text-white"
              aria-label="Clear query"
            >
              <X className="h-4 w-4" />
            </button>
          ) : (
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-[11px] font-medium text-white/40 bg-white/5 rounded border border-white/10">
              ESC
            </kbd>
          )}
        </div>

        {/* Results List */}
        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-400">
              No results found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map((item, idx) => {
                const IconComponent = item.icon
                const isSelected = idx === selectedIndex
                return (
                  <button
                    key={item.title + item.to}
                    type="button"
                    onClick={() => {
                      navigate(item.to)
                      onClose()
                    }}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition-colors ${
                      isSelected
                        ? 'bg-white/[0.07] text-white'
                        : 'text-slate-300 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                          isSelected ? 'bg-blue-500 text-white' : 'bg-white/[0.06] text-white/60'
                        }`}
                      >
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="truncate">
                        <div className="font-medium text-white truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-400 truncate">
                          {item.description}
                        </div>
                      </div>
                    </div>
                    <span className="ml-3 shrink-0 text-[11px] font-medium tracking-wide uppercase text-white/40">
                      {item.category}
                    </span>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/40">
          <span>Navigate with arrows and Enter</span>
          <span className="font-mono text-[11px]">AVIKRAT</span>
        </div>
      </div>
    </div>,
    document.body,
  )
}
