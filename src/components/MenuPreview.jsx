import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { MENU_CATEGORIES, TOAST_MENU_URL } from '../data/toastMenu.js'

export default function MenuPreview({ reducedMotion }) {
  const [activeId, setActiveId] = useState('featured')
  const [showAll, setShowAll] = useState(false)

  const current = MENU_CATEGORIES.find((t) => t.id === activeId) || MENU_CATEGORIES[0]
  const visibleItems = showAll ? current.items : current.items.slice(0, 8)
  const hasMore = current.items.length > 8

  return (
    <section
      id="menu-preview"
      className="relative z-10 w-full border-t border-[#24231F] bg-[#121210] px-6 py-24 lg:px-12"
    >
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-[#2C2A25] pb-6">
          <div className="flex w-full flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.4rem)] leading-[1] font-semibold uppercase tracking-[0.04em] text-white">
                Menu
              </h2>
              <p className="mt-2.5 text-[15px] leading-[24px] text-[#B5ADA0]">
                Live dishes and pricing from De Rice Thai &amp; Japanese Cuisine.
              </p>
            </div>
            <a
              href={TOAST_MENU_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#1B75BC] px-6 font-display text-[14px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#15629E]"
            >
              <span>Order Online</span>
              <ArrowUpRight size={15} strokeWidth={2} />
            </a>
          </div>

          {/* Sliding Gold Underline Tabs */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2" role="tablist" aria-label="Menu categories">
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
                  className={`relative pb-2.5 font-display text-[15px] font-medium uppercase tracking-[0.09em] transition-colors cursor-pointer ${
                    active ? 'text-[#EAA422]' : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {tab.label}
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
        </div>

        {/* Staggered Dish Rows with Real ToastTab Prices */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${current.id}-${showAll}`}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 gap-x-14 md:grid-cols-2"
          >
            {visibleItems.map((item, i) => (
              <motion.div
                key={`${item.name}-${i}`}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.28,
                  delay: reducedMotion ? 0 : Math.min(i, 10) * 0.03,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-1.5 border-b border-[#262520] py-5"
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-[20px] font-medium uppercase tracking-[0.03em] text-white">
                    {item.name}
                  </h3>
                  <span className="shrink-0 font-display text-[17px] font-semibold text-[#EAA422]">
                    {item.price}
                  </span>
                </div>
                {item.detail && (
                  <p className="text-[14px] leading-[22px] text-[#9CA3AF]">
                    {item.detail}
                  </p>
                )}
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((p) => !p)}
              className="flex h-11 items-center justify-center rounded-full border border-[#3A3832] bg-[#181815] px-7 font-display text-[14px] font-medium uppercase tracking-[0.12em] text-white transition-colors hover:border-[#1B75BC] hover:text-[#92BADC] cursor-pointer"
            >
              {showAll ? 'Show Less' : `View All ${current.label} (${current.items.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
