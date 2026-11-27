import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Mail } from 'lucide-react';
import { BRAND_ASSETS, BUSINESS_INFO } from '../data/siteData';

interface ContactCTAProps {
  onStartConversation: () => void;
}

export const ContactCTA: React.FC<ContactCTAProps> = ({ onStartConversation }) => {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative overflow-hidden bg-[#141413] text-[#F6F4EF]"
    >
      {/* Background Architectural Photograph with Scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src={BRAND_ASSETS.heroResidence}
          alt="Twilight architectural perspective of a bespoke Brisbane residence"
          width={1920}
          height={1080}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#141413] via-[#141413]/72 to-[#141413]/82"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-24 sm:py-32 lg:py-40 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="font-body text-xs font-semibold tracking-[0.24em] uppercase text-[#DFC49B]"
        >
          Albion, Brisbane · Design &amp; Construction
        </motion.p>

        <motion.h2
          id="cta-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-4xl font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#F6F4EF] text-[clamp(2.1rem,5.2vw,4.75rem)]"
        >
          Every Great Home Begins{' '}
          <span className="block mt-1">
            With a{' '}
            <span className="font-editorial italic font-medium normal-case tracking-normal text-[#DFC49B] text-[1.1em]">
              Conversation.
            </span>
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.16 }}
          className="mx-auto mt-6 max-w-xl font-body text-base sm:text-lg leading-relaxed text-[#EAE5DC]/85"
        >
          Have a property, renovation, or design idea in mind? Let&apos;s explore what is possible.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.24 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={onStartConversation}
            className="inline-flex items-center gap-3 whitespace-nowrap bg-[#F6F4EF] px-8 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors duration-200 hover:bg-[#DFC49B]"
          >
            <span>Let&apos;s Create</span>
            <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={`mailto:${BUSINESS_INFO.email}?subject=Project%20Enquiry%20—%20Ironside%20Designer%20Homes`}
            className="inline-flex items-center gap-3 whitespace-nowrap border border-[#F6F4EF]/35 bg-[#141413]/40 px-8 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#F6F4EF] transition-colors duration-200 hover:border-[#F6F4EF] hover:bg-[#F6F4EF]/10"
          >
            <Mail className="h-4 w-4 text-[#DFC49B]" aria-hidden="true" />
            <span>Email Our Team</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
