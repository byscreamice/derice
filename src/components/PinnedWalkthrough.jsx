import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export default function PinnedWalkthrough({ reducedMotion }) {
  return (
    <section
      id="story"
      className="relative z-10 w-full border-t border-[#2C2923] bg-[#181714] py-20 lg:py-28"
    >
      <div className="site-container grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: Editorial Copy */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="lg:sticky lg:top-24 lg:col-span-5"
        >
          <h2 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-[0.98] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
            Our Story
          </h2>

          <div className="mt-6 max-w-[50ch] space-y-5 text-[16px] leading-[1.7] text-[#C8C2B8]">
            <p>
              De Rice brings together two kitchens under one roof in Johnston: the bold,
              aromatic curries and wok-fired noodles of Thailand alongside a quiet,
              focused sushi bar.
            </p>
            <p>
              Every dish is prepared to order with fresh ingredients by experienced chefs
              who care as much about balance as warmth. Whether you stop in for a quick
              weekday lunch or linger over dinner with friends, the dining room is lively,
              relaxed, and welcoming.
            </p>
            <p>
              Pair your meal with something crisp or comforting from our drink list —
              from refreshing iced Thai tea with sweet cream to strong, traditional Thai
              coffee brewed fresh.
            </p>
          </div>

          {/* Grounded Kitchen Highlights — hairline rules */}
          <dl className="mt-9 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#2C2923] pt-7">
            <div>
              <dt className="text-[12px] text-[#9E988E]">Thai Kitchen</dt>
              <dd className="mt-1 font-display text-[19px] font-medium uppercase tracking-[0.04em] text-[#F5F3EF]">
                Curries &amp; Wok
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#9E988E]">Japanese Bar</dt>
              <dd className="mt-1 font-display text-[19px] font-medium uppercase tracking-[0.04em] text-[#F5F3EF]">
                Nigiri &amp; Rolls
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#9E988E]">Beverages</dt>
              <dd className="mt-1 font-display text-[19px] font-medium uppercase tracking-[0.04em] text-[#F5F3EF]">
                Thai Tea &amp; Coffee
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#9E988E]">Service</dt>
              <dd className="mt-1 font-display text-[19px] font-medium uppercase tracking-[0.04em] text-[#F5F3EF]">
                Dine-In &amp; Carryout
              </dd>
            </div>
          </dl>

          <a
            href="#menu-preview"
            className="mt-9 inline-flex h-11 items-center rounded-[4px] border border-[#3E3A32] bg-[#121210] px-6 text-[14px] font-medium text-[#F5F3EF] transition-colors hover:border-[#EAA422] hover:text-[#EAA422]"
          >
            Browse the Menu
          </a>
        </motion.div>

        {/* Right: Asymmetric Real Photography Composition */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
          <motion.figure
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="sm:col-span-2"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#2C2923] bg-[#121210]">
              <img
                src="./images/derice/hero-curry.jpg"
                alt="Assorted nigiri sushi platter arranged on a wooden board"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[#9E988E]">
              Assorted nigiri platter prepared at the sushi bar
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE }}
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#2C2923] bg-[#121210]">
              <img
                src="./images/derice/card-pad-thai.jpg"
                alt="Shrimp Pad Thai garnished with lime wedges and bean sprouts"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[#9E988E]">
              House Shrimp Pad Thai
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE }}
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#2C2923] bg-[#121210]">
              <img
                src="./images/derice/interior-sushi-mural.jpg"
                alt="De Rice sushi bar counter beneath the mural"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[#9E988E]">
              Inside the Johnston dining room
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
