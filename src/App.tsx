/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { OriginalCreationsSection } from './components/OriginalCreationsSection';
import { SongsSection } from './components/SongsSection';
import { TheaterModal } from './components/TheaterModal';
import { YouTubeChannelsSection } from './components/YouTubeChannelsSection';
import type { SongEntry } from './data/songs';

export default function App() {
  const [theaterSong, setTheaterSong] = useState<SongEntry | null>(null);

  return (
    <div className="min-h-screen bg-[#090607] text-[#F7F1E8]">
      <Navbar />
      <main>
        <HeroSection />
        <OriginalCreationsSection onOpenTheater={setTheaterSong} />
        <SongsSection onOpenTheater={setTheaterSong} />
        <YouTubeChannelsSection />
        <JourneySection />
        <ContactSection />
      </main>
      <Footer />
      <TheaterModal song={theaterSong} onClose={() => setTheaterSong(null)} />
    </div>
  );
}
