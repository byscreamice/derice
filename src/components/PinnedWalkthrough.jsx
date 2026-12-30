import { motion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export default function PinnedWalkthrough({ reducedMotion }) {
  return (
    <section
      id="story"
      className="relative z-10 w-full border-t border-[#2D2A24] bg-[#121210] px-6 py-24 lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Left: Calm Editorial Copy */}
        <motion.div
          initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="lg:sticky lg:top-28 lg:col-span-5"
        >
          <h2 className="font-display text-[clamp(2.4rem,4.6vw,3.6rem)] leading-[0.98] font-semibold uppercase tracking-[0.03em] text-[#F5F3EF]">
            Our Story
          </h2>

          <div className="mt-7 space-y-5 text-[16px] leading-[1.72] text-[#C8C2B8]">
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

          {/* Grounded Kitchen Highlights — hairline rules, no boxed cards */}
          <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#2D2A24] pt-7">
            <div>
              <dt className="text-[12px] text-[#9A948B]">Thai Kitchen</dt>
              <dd className="mt-1 font-display text-[19px] font-medium uppercase tracking-[0.04em] text-[#F5F3EF]">
                Curries &amp; Wok
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#9A948B]">Japanese Bar</dt>
              <dd className="mt-1 font-display text-[19px] font-medium uppercase tracking-[0.04em] text-[#F5F3EF]">
                Nigiri &amp; Rolls
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#9A948B]">Beverages</dt>
              <dd className="mt-1 font-display text-[19px] font-medium uppercase tracking-[0.04em] text-[#F5F3EF]">
                Thai Tea &amp; Coffee
              </dd>
            </div>
            <div>
              <dt className="text-[12px] text-[#9A948B]">Service</dt>
              <dd className="mt-1 font-display text-[19px] font-medium uppercase tracking-[0.04em] text-[#F5F3EF]">
                Dine-In &amp; Carryout
              </dd>
            </div>
          </dl>

          <a
            href="#menu-preview"
            className="mt-9 inline-flex h-11 items-center rounded-sm border border-[#2D2A24] bg-[#181714] px-6 text-[14px] font-medium text-[#F5F3EF] transition-colors hover:border-[#EAA422] hover:text-[#EAA422]"
          >
            Browse the Menu
          </a>
        </motion.div>

        {/* Right: Asymmetric Real Photography Composition */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
          <motion.figure
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="sm:col-span-2"
          >
            <div className="aspect-[16/10] w-full overflow-hidden rounded-sm bg-[#181714]">
              <img
                src="./images/derice/hero-curry.jpg"
                alt="Assorted nigiri sushi platter arranged on a wooden board"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[#9A948B]">
              Assorted nigiri platter prepared at the sushi bar
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.06, ease: EASE }}
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#181714]">
              <img
                src="./images/derice/card-pad-thai.jpg"
                alt="Shrimp Pad Thai garnished with lime wedges and bean sprouts"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[#9A948B]">
              House Shrimp Pad Thai
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.12, ease: EASE }}
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-sm bg-[#181714]">
              <img
                src="./images/derice/interior-sushi-mural.jpg"
                alt="De Rice sushi bar counter beneath the mural"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-2.5 text-[13px] text-[#9A948B]">
              Inside the Johnston dining room
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  )
}
