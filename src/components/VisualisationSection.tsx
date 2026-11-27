import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, MoveHorizontal } from 'lucide-react';
import { BRAND_ASSETS } from '../data/siteData';
import { ThreeArchViewer } from './ThreeArchViewer';
import { ArchitecturalImage } from './ArchitecturalImage';

interface VisualisationSectionProps {
  onEnquireVisualisation: () => void;
}

export const VisualisationSection: React.FC<VisualisationSectionProps> = ({
  onEnquireVisualisation,
}) => {
  const [sliderPosition, setSliderPosition] = useState<number>(54);
  const [activeExperience, setActiveExperience] = useState<'slider' | '3d'>('3d');
  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const updateSliderFromClientX = (clientX: number) => {
    const el = sliderContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      id="visualisation"
      aria-labelledby="visualisation-heading"
      className="relative bg-[#141413] text-[#F6F4EF] border-b border-[#F6F4EF]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 lg:py-36">
        {/* Cinematic Split-Screen Top Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Photorealistic Render Showcase */}
          <div className="lg:col-span-7 flex flex-col">
            <ArchitecturalImage
              src={BRAND_ASSETS.visualisationPhotoreal}
              alt="Photorealistic architectural 3D exterior rendering of a contemporary Brisbane residence at twilight with lap pool reflections"
              width={1600}
              height={900}
              className="aspect-[16/10] lg:aspect-auto lg:h-full w-full"
              imgClassName="transition-transform duration-700 hover:scale-[1.02]"
              fallbackTitle="Photorealistic 3D Visualisation"
            />
          </div>

          {/* Right: Oversized Editorial Typography & Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="font-body text-xs font-semibold tracking-[0.22em] uppercase text-[#C4A77D]"
              >
                Signature 3D Visualisation Experience
              </motion.p>

              <motion.h2
                id="visualisation-heading"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-[#F6F4EF] text-[clamp(2rem,4.3vw,4rem)]"
              >
                See the Home{' '}
                <span className="block mt-1">
                  Before It{' '}
                  <span className="font-editorial italic font-medium normal-case tracking-normal text-[#DFC49B] text-[1.12em]">
                    Exists.
                  </span>
                </span>
              </motion.h2>

              <p className="mt-6 font-body text-base sm:text-lg leading-relaxed text-[#EAE5DC]/90">
                Explore your future home through detailed 3D visualisation. Experience spaces,
                understand design decisions, and refine details before construction begins.
              </p>

              <p className="mt-4 font-body text-sm leading-relaxed text-[#A9A297]">
                From early massing studies and sun-path orientation to material palettes, timber
                eaves, and interior sightlines — 3D visualisation replaces guesswork with absolute
                clarity.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#F6F4EF]/15 flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-body text-[#A9A297]">
                <span>Spatial Massing</span>
                <span aria-hidden="true" className="text-[#9C8056]">·</span>
                <span>Daylight &amp; Shadow Studies</span>
                <span aria-hidden="true" className="text-[#9C8056]">·</span>
                <span>Material &amp; Joinery Clarity</span>
              </div>

              <button
                type="button"
                onClick={onEnquireVisualisation}
                className="inline-flex items-center justify-center sm:justify-start gap-3 self-start whitespace-nowrap bg-[#F6F4EF] px-7 py-4 font-body text-xs font-semibold tracking-[0.16em] uppercase text-[#141413] transition-colors duration-200 hover:bg-[#DFC49B]"
              >
                <span>Explore 3D Visualisation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Dual-Mode Studio Showcase: Live 3D Model + Before/After Comparison Slider */}
        <div className="mt-16 lg:mt-24 pt-12 border-t border-[#F6F4EF]/14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-body text-xs font-semibold tracking-[0.2em] uppercase text-[#C4A77D]">
                Interactive Visualisation Lab
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold uppercase tracking-[-0.02em] text-[#F6F4EF]">
                {activeExperience === '3d'
                  ? 'Real-Time 3D Architectural Massing & Daylight Explorer'
                  : 'Concept Clay to Photorealistic Render Comparison'}
              </h3>
            </div>

            {/* Mode Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Visualisation demonstration mode"
              className="inline-flex items-center gap-1 bg-[#1E1D1B] border border-[#F6F4EF]/14 p-1 self-start md:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeExperience === '3d'}
                onClick={() => setActiveExperience('3d')}
                className={`whitespace-nowrap px-4 py-2 font-body text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  activeExperience === '3d'
                    ? 'bg-[#F6F4EF] text-[#141413]'
                    : 'text-[#A9A297] hover:text-[#F6F4EF]'
                }`}
              >
                Live 3D Model
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeExperience === 'slider'}
                onClick={() => setActiveExperience('slider')}
                className={`whitespace-nowrap px-4 py-2 font-body text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                  activeExperience === 'slider'
                    ? 'bg-[#F6F4EF] text-[#141413]'
                    : 'text-[#A9A297] hover:text-[#F6F4EF]'
                }`}
              >
                Before / After Slider
              </button>
            </div>
          </div>

          {activeExperience === '3d' ? (
            <ThreeArchViewer />
          ) : (
            <div className="space-y-4">
              {/* Interactive Draggable Before & After Comparison Slider */}
              <div
                ref={sliderContainerRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden border border-[#F6F4EF]/15 bg-[#1E1D1B] select-none touch-none cursor-ew-resize"
              >
                {/* Right Layer: Photorealistic Render */}
                <img
                  src={BRAND_ASSETS.visualisationPhotoreal}
                  alt="Photorealistic exterior 3D architectural rendering with concrete, spotted gum timber, and evening lighting"
                  width={1600}
                  height={900}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Left Clipped Layer: Architectural Clay Concept */}
                <div
                  style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
                  className="absolute inset-0"
                >
                  <img
                    src={BRAND_ASSETS.visualisationClay}
                    alt="Architectural clay 3D massing study showing clean form and drafting linework"
                    width={1600}
                    height={900}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Vertical Divider & Tactile Handle */}
                <div
                  style={{ left: `${sliderPosition}%` }}
                  className="pointer-events-none absolute top-0 bottom-0 -translate-x-1/2 w-0.5 bg-[#F6F4EF]"
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center bg-[#141413] border border-[#DFC49B] text-[#F6F4EF] shadow-lg">
                    <MoveHorizontal className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                {/* Corner Labels */}
                <div className="pointer-events-none absolute top-4 left-4 bg-[#141413]/85 px-3 py-1.5 font-body text-[11px] font-semibold tracking-[0.14em] uppercase text-[#F6F4EF]">
                  01 · Architectural Concept
                </div>
                <div className="pointer-events-none absolute top-4 right-4 bg-[#141413]/85 px-3 py-1.5 font-body text-[11px] font-semibold tracking-[0.14em] uppercase text-[#DFC49B]">
                  02 · Photorealistic Render
                </div>
              </div>

              {/* Accessible Keyboard Range Control synced to Slider */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1E1D1B] border border-[#F6F4EF]/12 px-5 py-3.5">
                <label
                  htmlFor="render-comparison-range"
                  className="font-body text-xs tracking-[0.14em] uppercase text-[#EAE5DC]"
                >
                  Drag comparison divider or adjust slider
                </label>
                <div className="flex items-center gap-4 w-full sm:w-72">
                  <span className="font-body text-[11px] uppercase text-[#A9A297]">Concept</span>
                  <input
                    id="render-comparison-range"
                    type="range"
                    min={4}
                    max={96}
                    value={Math.round(sliderPosition)}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="arch-slider flex-1"
                  />
                  <span className="font-body text-[11px] uppercase text-[#DFC49B]">Render</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Three-Stage Visual Comparison Strip */}
        <div className="mt-14 lg:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              step: '01',
              title: 'Architectural Concept',
              desc: 'Evaluating massing, spatial volume, roof overhangs, and solar orientation in crisp clay geometry.',
              image: BRAND_ASSETS.visualisationClay,
              alt: 'Architectural 3D clay concept massing study',
              action: () => setActiveExperience('slider'),
            },
            {
              step: '02',
              title: 'Photorealistic Exterior Rendering',
              desc: 'Experiencing off-form concrete, spotted gum timber, stone textures, and twilight architectural lighting.',
              image: BRAND_ASSETS.visualisationPhotoreal,
              alt: 'Photorealistic 3D architectural exterior visualisation',
              action: () => setActiveExperience('slider'),
            },
            {
              step: '03',
              title: 'Interior Visualisation',
              desc: 'Refining kitchen joinery, travertine surfaces, ceiling heights, and natural daylighting before build.',
              image: BRAND_ASSETS.interiorArcArlo,
              alt: 'Architectural interior visualisation of open-plan kitchen and living room',
              action: () => setActiveExperience('3d'),
            },
          ].map((stage) => (
            <article
              key={stage.step}
              className="group border border-[#F6F4EF]/12 bg-[#1E1D1B] flex flex-col justify-between"
            >
              <div className="overflow-hidden">
                <ArchitecturalImage
                  src={stage.image}
                  alt={stage.alt}
                  width={1200}
                  height={800}
                  className="aspect-[16/10] w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                  fallbackTitle={stage.title}
                />
              </div>
              <div className="p-6">
                <p className="font-display text-xs font-bold tracking-[0.2em] text-[#C4A77D] tabular-nums">
                  Stage {stage.step}
                </p>
                <h4 className="mt-2 font-display text-lg font-bold uppercase tracking-[-0.01em] text-[#F6F4EF]">
                  {stage.title}
                </h4>
                <p className="mt-2.5 font-body text-sm leading-relaxed text-[#A9A297]">
                  {stage.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
