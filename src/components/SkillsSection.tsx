import {motion} from 'motion/react';
import {ACCENT_HEX, SKILL_GROUPS} from '../data/portfolioData';

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-[#171717]/12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="font-script text-3xl sm:text-4xl text-[#666666] block -mb-2">
              capabilities &amp; tools
            </span>
            <h2 className="font-display text-5xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#171717] leading-[0.95]">
              SKILLS
            </h2>
          </div>
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#666666]">
            BUSINESS &amp; OPERATIONS · DIGITAL &amp; TECHNICAL · COMMUNICATION
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_GROUPS.map((group) => {
            const swatch = ACCENT_HEX[group.accent];
            return (
              <motion.div
                key={group.id}
                initial={{opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.15}}
                transition={{duration: 0.35, ease: [0.16, 1, 0.3, 1]}}
                className="bg-white border border-[#171717]/15 p-7 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-4 mb-6 border-b border-[#171717]/15">
                    <h3 className="font-display text-3xl font-bold tracking-tight text-[#171717]">
                      {group.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="w-4 h-4 border border-[#171717]"
                      style={{backgroundColor: swatch}}
                    />
                  </div>

                  <ul className="space-y-3">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-3 text-sm sm:text-[15px] font-medium text-[#171717]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 shrink-0 bg-[#171717]"
                        />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-8 pt-4 border-t border-[#171717]/10 text-xs font-semibold tracking-[0.12em] uppercase text-[#666666] tabular-nums">
                  {group.items.length} Core Competencies
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
