import { ExternalLink } from 'lucide-react';
import { YOUTUBE_CHANNELS } from '../data/channels';

function YouTubeGlyph() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-5 w-5 fill-current"
    >
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
    </svg>
  );
}

export function YouTubeChannelsSection() {
  return (
    <section
      id="channels"
      aria-labelledby="youtube-channels-heading"
      className="scroll-mt-16 border-b border-[#D4AF37]/15 bg-gradient-to-b from-[#0E0608] via-[#15070C] to-[#090607] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#D4AF37]/15 pb-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm text-[#D4AF37]">Official Channels · Kamalakshi Devi (Liza)</p>
            <h2
              id="youtube-channels-heading"
              className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F7F1E8] sm:text-5xl"
            >
              Liza&apos;s YouTube Channels
            </h2>
            <p className="mt-3 text-base text-[#C7B9AE] sm:text-lg">
              Follow all three official YouTube channels for songs, vocal sessions, and new releases.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-[#C7B9AE]">
            <span className="tabular-nums text-[#E8CA6E]">
              {String(YOUTUBE_CHANNELS.length).padStart(2, '0')}
            </span>
            <span>Official Channels</span>
          </div>
        </div>

        <div
          data-testid="youtube-channels-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-3 lg:gap-8"
        >
          {YOUTUBE_CHANNELS.map((channel) => (
            <article
              key={channel.id}
              data-testid={`channel-card-${channel.id}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#2A0D16] via-[#1A080F] to-[#100609] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#D4AF37]/55 hover:shadow-[0_22px_48px_-20px_rgba(138,24,56,0.7)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#4B1020] text-[#E8CA6E] transition-colors duration-200 group-hover:border-[#E8CA6E] group-hover:bg-[#6B152A] group-hover:text-[#FFF0BD]">
                    <YouTubeGlyph />
                  </div>

                  <span className="font-serif text-lg font-semibold text-[#D4AF37]/80 [font-variant-numeric:lining-nums_tabular-nums]">
                    {channel.index}
                  </span>
                </div>

                <h3 className="mt-5 font-serif text-2xl font-semibold leading-tight text-[#F7F1E8] sm:text-[1.75rem]">
                  {channel.name}
                </h3>

                <div className="mt-1.5 flex items-center gap-2 text-xs text-[#E8CA6E]/90">
                  <span>YouTube</span>
                  <span aria-hidden="true" className="text-[#D4AF37]/50">
                    ·
                  </span>
                  <span className="truncate text-[#C7B9AE]">{channel.handle}</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#C7B9AE]">
                  {channel.description}
                </p>
              </div>

              <div className="mt-6 border-t border-[#D4AF37]/15 pt-5">
                <a
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#6B152A] px-4 py-2.5 text-sm font-semibold text-[#F7F1E8] transition-all duration-200 hover:border-[#E8CA6E] hover:bg-[#D4AF37] hover:text-[#090607] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] whitespace-nowrap"
                >
                  <span>Visit Channel</span>
                  <span className="sr-only"> — {channel.name}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
