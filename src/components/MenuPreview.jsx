import { useState, useRef, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Search, X } from 'lucide-react'
import { MENU_CATEGORIES, TOAST_MENU_URL } from '../data/toastMenu.js'

export default function MenuPreview({ reducedMotion }) {
  const [activeId, setActiveId] = useState('featured')
  const [showAll, setShowAll] = useState(false)
  const [query, setQuery] = useState('')
  const tabRefs = useRef({})

  const current = MENU_CATEGORIES.find((t) => t.id === activeId) || MENU_CATEGORIES[0]
  const trimmedQuery = query.trim().toLowerCase()
  const isSearching = trimmedQuery.length > 0

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return []
    const seen = new Set()
    const hits = []
    for (const cat of MENU_CATEGORIES) {
      for (const item of cat.items) {
        const key = `${item.name}|${item.price}`
        if (seen.has(key)) continue
        const matchesName = item.name.toLowerCase().includes(trimmedQuery)
        const matchesDetail = item.detail?.toLowerCase().includes(trimmedQuery)
        if (matchesName || matchesDetail) {
          seen.add(key)
          hits.push({ ...item, categoryLabel: cat.label })
        }
      }
    }
    return hits
  }, [trimmedQuery])

  const visibleItems = isSearching
    ? searchResults
    : showAll
      ? current.items
      : current.items.slice(0, 10)
  const hasMore = !isSearching && current.items.length > 10

  const handleTabKeyDown = (e, index) => {
    const lastIndex = MENU_CATEGORIES.length - 1
    let nextIndex = null
    if (e.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1
    else if (e.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1
    else if (e.key === 'Home') nextIndex = 0
    else if (e.key === 'End') nextIndex = lastIndex

    if (nextIndex !== null) {
      e.preventDefault()
      const nextTab = MENU_CATEGORIES[nextIndex]
      setActiveId(nextTab.id)
      setShowAll(false)
      tabRefs.current[nextTab.id]?.focus()
    }
  }

  return (
    <section
      id="menu-preview"
      className="relative z-10 w-full border-t border-[#2C2923] bg-[#121210] py-20 lg:py-28"
    >
      <div className="site-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-[0.98] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
              Menu
            </h2>
            <p className="mt-3 max-w-[52ch] text-[15px] leading-[1.65] text-[#C8C2B8]">
              Prices and descriptions pulled directly from De Rice&apos;s live online menu.
              Order carryout straight through Toast.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative w-full sm:w-64">
              <label htmlFor="menu-search" className="sr-only">
                Search menu dishes
              </label>
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[#9E988E]"
              />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes or ingredients"
                className="h-11 w-full rounded-[4px] border border-[#3E3A32] bg-[#181714] pr-9 pl-9 text-[14px] text-[#F5F3EF] placeholder:text-[#9E988E] transition-colors focus:border-[#EAA422]"
              />
              {isSearching && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear menu search"
                  className="absolute top-1/2 right-2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-[4px] text-[#C8C2B8] hover:text-[#F5F3EF] cursor-pointer"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            <a
              href={TOAST_MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-[4px] bg-[#1B75BC] px-6 font-display text-[14px] font-medium uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#15629E]"
            >
              <span>Order Online</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Scrollable Category Tabs with Sliding Gold Underline */}
        {!isSearching && (
          <div
            className="no-scrollbar mt-10 flex gap-6 overflow-x-auto border-b border-[#2C2923]"
            role="tablist"
            aria-label="Menu categories"
          >
            {MENU_CATEGORIES.map((tab, index) => {
              const active = tab.id === activeId
              return (
                <button
                  key={tab.id}
                  id={`menu-tab-${tab.id}`}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el
                  }}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  aria-controls="menu-panel"
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  onClick={() => {
                    setActiveId(tab.id)
                    setShowAll(false)
                  }}
                  className={`relative shrink-0 pb-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#EAA422]' : 'text-[#C8C2B8] hover:text-[#F5F3EF]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="ml-1.5 text-[12px] text-[#9E988E] tabular-nums">
                    {tab.items.length}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="menu-tab-underline"
                      transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#EAA422]"
                    />
                  )}
                </button>
              )
            })}
          </div>
        )}

        {isSearching && (
          <div className="mt-10 flex items-center justify-between border-b border-[#2C2923] pb-3.5 text-[14px] text-[#C8C2B8]">
            <p aria-live="polite">
              {searchResults.length} {searchResults.length === 1 ? 'dish' : 'dishes'} matching{' '}
              <span className="font-medium text-[#F5F3EF]">&ldquo;{query.trim()}&rdquo;</span>
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[13px] font-medium text-[#92BADC] hover:text-[#F5F3EF] cursor-pointer"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Printed Ledger Menu Grid */}
        <div
          id="menu-panel"
          role={isSearching ? undefined : 'tabpanel'}
          aria-labelledby={isSearching ? undefined : `menu-tab-${current.id}`}
        >
          <AnimatePresence mode="wait">
            {visibleItems.length > 0 ? (
              <motion.div
                key={isSearching ? `search-${trimmedQuery}` : `${current.id}-${showAll}`}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="mt-2 grid grid-cols-1 gap-x-14 md:grid-cols-2"
              >
                {visibleItems.map((item, i) => (
                  <div
                    key={`${item.name}-${i}`}
                    className="-mx-3 flex flex-col gap-1.5 rounded-[4px] border-b border-[#2C2923] px-3 py-5 transition-colors hover:bg-[#181714]"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-[20px] font-medium uppercase tracking-[0.025em] text-[#F5F3EF]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-display text-[17px] font-semibold text-[#EAA422] tabular-nums">
                        {item.price}
                      </span>
                    </div>
                    {isSearching && item.categoryLabel && (
                      <span className="text-[12px] text-[#9E988E]">{item.categoryLabel}</span>
                    )}
                    {item.detail && (
                      <p className="max-w-[54ch] text-[14px] leading-[1.58] text-[#C8C2B8]">
                        {item.detail}
                      </p>
                    )}
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-8 rounded-[4px] border border-[#2C2923] bg-[#181714] px-6 py-12 text-center"
              >
                <p className="text-[16px] font-medium text-[#F5F3EF]">
                  No dishes found matching &ldquo;{query.trim()}&rdquo;.
                </p>
                <p className="mt-1.5 text-[14px] text-[#C8C2B8]">
                  Try another dish name, ingredient like &ldquo;salmon&rdquo; or &ldquo;curry&rdquo;, or browse by category.
                </p>
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="mt-5 inline-flex h-11 items-center rounded-[4px] border border-[#3E3A32] bg-[#121210] px-6 text-[14px] font-medium text-[#F5F3EF] transition-colors hover:border-[#EAA422] hover:text-[#EAA422] cursor-pointer"
                >
                  Clear search
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((p) => !p)}
              className="inline-flex h-11 items-center justify-center rounded-[4px] border border-[#3E3A32] bg-[#181714] px-7 text-[14px] font-medium text-[#F5F3EF] transition-colors hover:border-[#EAA422] hover:text-[#EAA422] cursor-pointer"
            >
              {showAll ? 'Show fewer dishes' : `Show all ${current.items.length} dishes`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
