import { useState } from 'react';
import { Music2 } from 'lucide-react';
import { ArtistPortraitCard } from './ArtistPortraitCard';

const JOURNEY_IMAGE_SRC = `${import.meta.env.BASE_URL}src/assets/images/journey_stage_warmth_1796657247322.jpg`;

const PILLARS = [
  {
    index: '01',
    title: 'Soulful Vocal Warmth',
    description:
      'Every note is shaped with unhurried phrasing and emotional clarity, inviting listeners into a calm, resonant space.',
  },
  {
    index: '02',
    title: 'Intimate Acoustic Framing',
    description:
      'Subtle instrumentation lets the voice breathe, balancing delicate melodies with deep burgundy-velvet atmosphere.',
  },
  {
    index: '03',
    title: 'A Growing Musical Archive',
    description:
      'Each release captures a distinct chapter of Kamalakshi Devi (Liza)\u2019s evolving journey, curated here in one home.',
  },
] as const;

export function JourneySection() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="journey" aria-labelledby="journey-heading" className="scroll-mt-16 bg-[#090607] py-14 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#2B0E17] to-[#0B0608] sm:min-h-[420px]">
              {!imageFailed ? (
                <img
                  src={JOURNEY_IMAGE_SRC}
                  alt="Intimate candlelit concert salon featuring a black grand piano and wooden acoustic guitar framed by deep burgundy velvet curtains"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center gap-3 p-8 text-center">
                  <Music2 className="h-9 w-9 text-[#D4AF37]/80" aria-hidden="true" />
                  <p className="font-serif text-2xl text-[#F7F1E8]">The Musical Journey</p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090607]/60 via-transparent to-transparent"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm text-[#D4AF37]">The Story Behind Malt Melody</p>
            <h2
              id="journey-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F7F1E8] sm:text-5xl"
            >
              Crafted for quiet evenings and lasting resonance
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C7B9AE] sm:mt-5">
              Malt Melody is the personal musical sanctuary of Kamalakshi Devi (Liza). Inspired by
              the richness of acoustic storytelling and classic vocal artistry, each song reflects
              a sincere moment shared directly from studio to listener.
            </p>

            <ArtistPortraitCard />

            <div className="mt-8 divide-y divide-[#D4AF37]/15 border-y border-[#D4AF37]/15">
              {PILLARS.map((pillar) => (
                <div key={pillar.index} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-xl font-semibold text-[#F7F1E8]">
                      <span className="mr-2 tabular-nums text-[#D4AF37]">{pillar.index}. </span>
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#C7B9AE] sm:col-span-8">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
