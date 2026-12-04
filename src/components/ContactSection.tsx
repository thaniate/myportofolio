import {useState} from 'react';
import {motion} from 'motion/react';
import {ArrowUpRight, Check, Copy, Mail} from 'lucide-react';
import {PROFILE} from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.2}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="bg-white border border-[#171717] p-8 sm:p-14 lg:p-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <span className="font-script text-4xl sm:text-5xl text-[#FF9C60] block -mb-2 sm:-mb-3">
                let&apos;s connect
              </span>
              <h2 className="font-display text-5xl sm:text-7xl font-extrabold uppercase tracking-tight text-[#171717] leading-[0.92] text-balance">
                HAVE A PROJECT IN MIND?
              </h2>

              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#444444]">
                I&apos;m always open to meaningful collaborations, exciting
                opportunities, and conversations about business, technology, and
                creative ideas.
              </p>

              {/* Functional Primary Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase bg-[#171717] text-[#F8F7F3] hover:bg-[#333333] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <Mail className="w-4 h-4" />
                  SEND ME AN EMAIL
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold tracking-[0.16em] uppercase border border-[#171717] bg-[#A9D6F5] text-[#171717] hover:bg-[#171717] hover:text-[#F8F7F3] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  CONNECT ON LINKEDIN
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Direct Contact Coordinates */}
            <div className="lg:col-span-5 space-y-6 pt-6 lg:pt-0 border-t lg:border-t-0 border-[#171717]/15">
              <div className="p-5 bg-[#F8F7F3] border border-[#171717]/15">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#666666] mb-1.5">
                  DIRECT EMAIL
                </p>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="text-base sm:text-lg font-semibold text-[#171717] hover:underline underline-offset-4 truncate"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-[#171717]/20 bg-white text-[#171717] hover:border-[#171717] transition-colors shrink-0 cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="p-5 bg-[#F8F7F3] border border-[#171717]/15">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#666666] mb-1.5">
                  LINKEDIN PROFILE
                </p>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-[#171717] hover:underline underline-offset-4 break-all"
                >
                  <span>linkedin.com/in/sharla-nathania</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
