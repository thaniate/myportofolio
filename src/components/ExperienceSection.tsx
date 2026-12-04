import {motion} from 'motion/react';
import {Award} from 'lucide-react';
import {
  ACCENT_HEX,
  ACHIEVEMENTS,
  EXPERIENCES,
  LEADERSHIP_ROLES,
} from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-b border-[#171717]/12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 space-y-20 sm:space-y-24">
        {/* Part 1: Professional Experience Timeline */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div>
              <span className="font-script text-3xl sm:text-4xl text-[#666666] block -mb-2">
                career journey
              </span>
              <h2 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#171717] leading-[0.95]">
                EXPERIENCE
              </h2>
            </div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#666666]">
              SALES · MANAGEMENT · FINANCE · DESIGN
            </p>
          </div>

          <div className="border-t border-[#171717]/15">
            {EXPERIENCES.map((exp) => {
              const markerColor = ACCENT_HEX[exp.accent];
              return (
                <motion.article
                  key={exp.id}
                  initial={{opacity: 0, y: 12}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.15}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-6 sm:py-7 border-b border-[#171717]/15 items-baseline hover:bg-white/60 transition-colors px-2 -mx-2"
                >
                  {/* Index & Date */}
                  <div className="md:col-span-4 flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="w-3 h-3 shrink-0 border border-[#171717]"
                      style={{backgroundColor: markerColor}}
                    />
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#666666]">
                      {exp.index}
                    </span>
                    <span className="text-xs font-semibold tracking-wide text-[#171717] tabular-nums">
                      {exp.period}
                    </span>
                  </div>

                  {/* Organization & Role */}
                  <div className="md:col-span-4">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] leading-tight">
                      {exp.organization}
                    </h3>
                    <p className="text-sm font-semibold text-[#555555] mt-0.5">
                      {exp.role}
                    </p>
                  </div>

                  {/* Concise Description */}
                  <div className="md:col-span-4">
                    <p className="text-sm leading-relaxed text-[#666666]">
                      {exp.summary}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Part 2: Leadership & Organizational Experience */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="font-script text-3xl sm:text-4xl text-[#FF9C60] block -mb-2">
                organizations &amp; governance
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#171717] leading-[0.95]">
                LEADERSHIP &amp; ORGANIZATIONAL
              </h2>
            </div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#666666]">
              COMMUNITY · STEERING · EXECUTIVE ROLES
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LEADERSHIP_ROLES.map((item) => {
              const tagBg = ACCENT_HEX[item.accent];
              return (
                <motion.div
                  key={item.id}
                  initial={{opacity: 0, y: 14}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.15}}
                  transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                  className="bg-white border border-[#171717]/15 p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className="inline-block w-8 h-2 border border-[#171717]"
                        style={{backgroundColor: tagBg}}
                        aria-hidden="true"
                      />
                      {item.period && (
                        <span className="text-xs font-medium text-[#666666] tabular-nums">
                          {item.period}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#171717] leading-[1.05]">
                      {item.organization}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#171717]/80">
                      {item.role}
                    </p>
                  </div>

                  <p className="text-sm leading-relaxed text-[#666666] border-t border-[#171717]/10 pt-4">
                    {item.focus}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Part 3: Prominent Achievement Spotlight */}
        <div>
          {ACHIEVEMENTS.map((achievement) => (
            <motion.div
              key={achievement.id}
              initial={{opacity: 0, y: 16}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 0.4, ease: [0.16, 1, 0.3, 1]}}
              className="bg-[#171717] text-[#F8F7F3] p-8 sm:p-12 border border-[#171717]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.16em] uppercase text-[#FF9C60] mb-4">
                    <Award className="w-4 h-4" />
                    <span>ACHIEVEMENT SPOTLIGHT</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{achievement.date}</span>
                  </div>

                  <h3 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[0.95] text-[#F8F7F3] text-balance">
                    {achievement.title}
                  </h3>

                  <p className="mt-3 text-lg sm:text-xl font-medium text-[#A9D6F5]">
                    {achievement.event}
                  </p>
                </div>

                <div className="lg:col-span-4 border-t border-[#F8F7F3]/20 pt-6 lg:border-t-0 lg:pt-0 lg:pl-8 space-y-3">
                  <span className="inline-block px-3 py-1 bg-[#B8E986] text-[#171717] text-xs font-bold tracking-[0.14em] uppercase">
                    {achievement.recognition}
                  </span>
                  <p className="text-sm leading-relaxed text-[#F8F7F3]/80">
                    {achievement.summary}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
