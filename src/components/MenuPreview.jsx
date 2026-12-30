import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { MENU_CATEGORIES, TOAST_MENU_URL } from '../data/toastMenu.js'

export default function MenuPreview({ reducedMotion }) {
  const [activeId, setActiveId] = useState('featured')
  const [showAll, setShowAll] = useState(false)

  const current = MENU_CATEGORIES.find((t) => t.id === activeId) || MENU_CATEGORIES[0]
  const visibleItems = showAll ? current.items : current.items.slice(0, 10)
  const hasMore = current.items.length > 10

  return (
    <section
      id="menu-preview"
      className="relative z-10 w-full border-t border-[#2D2A24] bg-[#181714] px-6 py-24 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[0.98] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
              Menu
            </h2>
            <p className="mt-3 max-w-[520px] text-[15px] leading-[1.65] text-[#C8C2B8]">
              Prices and descriptions pulled directly from De Rice&apos;s live online menu.
              Order carryout straight through Toast.
            </p>
          </div>

          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 w-fit shrink-0 items-center gap-2 rounded-sm bg-[#1B75BC] px-6 font-display text-[14px] font-medium uppercase tracking-[0.09em] text-white transition-colors hover:bg-[#15629E]"
          >
            <span>Order Online</span>
            <ArrowUpRight size={15} strokeWidth={2} />
          </a>
        </div>

        {/* Scrollable Category Tabs with Sliding Gold Underline */}
        <div
          className="no-scrollbar mt-10 flex gap-6 overflow-x-auto border-b border-[#2D2A24]"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((tab) => {
            const active = tab.id === activeId
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveId(tab.id)
                  setShowAll(false)
                }}
                className={`relative shrink-0 pb-3.5 text-[14px] font-medium transition-colors cursor-pointer ${
                  active ? 'text-[#EAA422]' : 'text-[#9A948B] hover:text-[#F5F3EF]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="ml-1.5 text-[12px] text-[#7D776E] tabular-nums">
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

        {/* Printed Ledger Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${current.id}-${showAll}`}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-2 grid grid-cols-1 gap-x-16 md:grid-cols-2"
          >
            {visibleItems.map((item, i) => (
              <div
                key={`${item.name}-${i}`}
                className="flex flex-col gap-1.5 border-b border-[#2A2722] py-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[20px] font-medium uppercase tracking-[0.025em] text-[#F5F3EF]">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-display text-[17px] font-semibold text-[#EAA422] tabular-nums">
                    {item.price}
                  </span>
                </div>
                {item.detail && (
                  <p className="max-w-[54ch] text-[14px] leading-[1.58] text-[#B5AEA3]">
                    {item.detail}
                  </p>
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {hasMore && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((p) => !p)}
              className="inline-flex h-11 items-center justify-center rounded-sm border border-[#3A352E] bg-[#121210] px-7 text-[14px] font-medium text-[#F5F3EF] transition-colors hover:border-[#EAA422] hover:text-[#EAA422] cursor-pointer"
            >
              {showAll ? 'Show fewer dishes' : `Show all ${current.items.length} dishes`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
