/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { Navbar } from './components/Navbar';
import { SongsSection } from './components/SongsSection';
import { YouTubeChannelsSection } from './components/YouTubeChannelsSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#090607] text-[#F7F1E8]">
      <Navbar />
      <main>
        <HeroSection />
        <SongsSection />
        <YouTubeChannelsSection />
        <JourneySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
