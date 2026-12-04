import {useState} from 'react';
import {motion} from 'motion/react';
import {ABOUT_HIGHLIGHTS, ACCENT_HEX, AccentColor, PROFILE} from '../data/portfolioData';

const HIGHLIGHT_ACCENTS: AccentColor[] = ['blue', 'orange', 'green', 'pink', 'blue'];

export function AboutSection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="about" className="py-20 sm:py-28 border-b border-[#171717]/12">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch"
        >
          {/* Left Column: Large Editorial Studio Photo */}
          <div className="lg:col-span-5">
            <div className="group relative h-full min-h-[360px] sm:min-h-[440px] overflow-hidden border border-[#171717] bg-[#EFECE6]">
              {!imageFailed ? (
                <img
                  src={PROFILE.aboutPortrait}
                  alt="Sharla Nathania Madina with HIPMI Kota Bandung team"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full lg:h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-8 text-center">
                  <span className="font-display text-3xl font-bold text-[#171717]">
                    {PROFILE.fullName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Personal Introduction & Highlight Strip */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div>
              <div className="mb-6">
                <span className="font-script text-3xl sm:text-4xl text-[#666666] block -mb-2">
                  about me
                </span>
                <h2 className="font-display text-5xl sm:text-6xl font-extrabold tracking-tight text-[#171717] uppercase leading-[0.95]">
                  Hi, I&apos;m Sharla!
                </h2>
                <p className="mt-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#666666]">
                  {PROFILE.location} <span aria-hidden="true">·</span> {PROFILE.education}
                </p>
              </div>

              <div className="space-y-5 text-base sm:text-[17px] leading-[1.7] text-[#333333] max-w-2xl">
                <p>
                  I&apos;m <strong className="font-semibold text-[#171717]">Sharla Nathania Madina</strong>, a
                  business and project-oriented professional with experience across sales,
                  marketing, event operations, financial administration, and student
                  entrepreneurship.
                </p>
                <p>
                  I am experienced in coordinating teams, developing promotional initiatives,
                  managing operational details, and communicating effectively with customers
                  and stakeholders.
                </p>
                <p>
                  Combining hands-on commercial experience with organizational leadership and
                  technology, I enjoy turning ideas into practical ventures that bring real
                  value.
                </p>
              </div>
            </div>

            {/* Clean Highlight Strip (unboxed typographic grid, zero pills) */}
            <div className="pt-8 border-t border-[#171717]/15">
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#666666] mb-4">
                CORE DISCIPLINES
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3.5">
                {ABOUT_HIGHLIGHTS.map((highlight, idx) => {
                  const color = ACCENT_HEX[HIGHLIGHT_ACCENTS[idx % HIGHLIGHT_ACCENTS.length]];
                  return (
                    <div
                      key={highlight}
                      className="flex items-center gap-2.5 text-sm font-semibold text-[#171717]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-2.5 shrink-0 border border-[#171717]"
                        style={{backgroundColor: color}}
                      />
                      <span>{highlight}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
