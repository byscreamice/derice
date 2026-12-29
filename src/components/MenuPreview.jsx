import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const TOAST_MENU_URL = 'https://www.toasttab.com/derice-iowa'

const MENU_TABS = [
  {
    id: 'curries',
    label: 'Thai Curries',
    items: [
      {
        name: 'Thai Red Curry',
        detail: 'Bamboo shoots, bell peppers, Thai basil, and coconut milk simmered in aromatic red chili paste.',
      },
      {
        name: 'Thai Green Curry',
        detail: 'Green beans, eggplant, fresh chilies, and sweet basil in a bright herbaceous coconut broth.',
      },
      {
        name: 'Panang Curry',
        detail: 'Rich, mildly sweet curry finished with kaffir lime leaves and tender braised protein.',
      },
      {
        name: 'Massaman Curry',
        detail: 'Warm roasted spices, potatoes, carrots, onions, and toasted peanuts in creamy coconut sauce.',
      },
    ],
  },
  {
    id: 'sushi',
    label: 'Sushi Rolls',
    items: [
      {
        name: 'Assorted Nigiri Platter',
        detail: 'Hand-pressed salmon, tuna, shrimp, and chef-selected seasonal cuts over warm seasoned rice.',
      },
      {
        name: 'Dragon Roll',
        detail: 'Eel and crisp cucumber draped with fresh avocado slices and brushed with savory glaze.',
      },
      {
        name: 'Salmon Sashimi',
        detail: 'Chilled, thick-cut Atlantic salmon served cleanly over shredded daikon with fresh wasabi.',
      },
      {
        name: 'Salmon & Cream Cheese Roll',
        detail: 'Silky salmon, cool cream cheese, and avocado rolled inside roasted nori and sesame rice.',
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    items: [
      {
        name: 'Iced Thai Tea',
        detail: 'Slow-brewed spiced black tea poured over clear ice and finished with swirling condensed milk.',
      },
      {
        name: 'Strong Thai Coffee',
        detail: 'Bold dark-roast Thai coffee balanced with rich sweetened cream, served hot or iced.',
      },
      {
        name: 'Hot Jasmine Green Tea',
        detail: 'Fragrant steeped whole-leaf tea served warm to cleanse the palate between courses.',
      },
      {
        name: 'Specialty Iced Refreshers',
        detail: 'Rotating fruit teas and exotic chilled beverages crafted fresh to order.',
      },
    ],
  },
]

export default function MenuPreview({ reducedMotion }) {
  const [activeId, setActiveId] = useState('curries')
  const current = MENU_TABS.find((t) => t.id === activeId) || MENU_TABS[0]

  return (
    <section
      id="menu-preview"
      className="relative z-10 w-full bg-[#121210] px-6 py-24 lg:px-12"
    >
      <div className="mx-auto max-w-[1160px]">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <h2 className="font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1] font-semibold uppercase tracking-[0.04em] text-[#F5F5F7]">
              Signature Selections
            </h2>
            <p className="mt-3 max-w-[460px] text-[15px] leading-[24px] text-[#B5ADA0]">
              Sample favorites from our kitchen before ordering fresh through Toast Tab.
            </p>
          </div>

          {/* Sliding Underline Tabs */}
          <div className="flex flex-wrap gap-6" role="tablist" aria-label="Menu categories">
            {MENU_TABS.map((tab) => {
              const active = tab.id === activeId
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(tab.id)}
                  className={`relative pb-2.5 font-display text-[16px] font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                    active ? 'text-[#D4A24C]' : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <motion.span
                      layoutId="menu-tab-underline"
                      transition={{ duration: reducedMotion ? 0 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#D4A24C]"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Staggered Dish Rows */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            className="grid grid-cols-1 gap-x-14 md:grid-cols-2"
          >
            {current.items.map((item, i) => (
              <motion.div
                key={item.name}
                initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reducedMotion ? 0 : 0.32,
                  delay: reducedMotion ? 0 : i * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-1.5 border-b border-white/10 py-6"
              >
                <h3 className="font-display text-[22px] font-medium uppercase tracking-[0.04em] text-[#F5F5F7]">
                  {item.name}
                </h3>
                <p className="text-[14px] leading-[22px] text-[#9CA3AF]">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex justify-end">
          <a
            href={TOAST_MENU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#D4A24C] px-7 font-display text-[14px] font-semibold uppercase tracking-[0.12em] text-[#121210] transition-colors hover:bg-[#e0b260]"
          >
            <span>Order Online</span>
            <ArrowUpRight size={16} strokeWidth={2} />
          </a>
        </div>
      </div>
    </section>
  )
}
