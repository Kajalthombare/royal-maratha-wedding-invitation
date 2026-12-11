'use client';

import React, { useState } from 'react';
import { AmbientParticles } from '@/components/AmbientParticles';
import { FloatingControls } from '@/components/FloatingControls';
import { Scene1Envelope } from '@/components/scenes/Scene1Envelope';
import { Scene2Blessings } from '@/components/scenes/Scene2Blessings';
import { Scene3HeroCouple } from '@/components/scenes/Scene3HeroCouple';
import { Scene4MeetCouple } from '@/components/scenes/Scene4MeetCouple';
import { Scene5LoveStory } from '@/components/scenes/Scene5LoveStory';
import { Scene6Ceremonies } from '@/components/scenes/Scene6Ceremonies';
import { Scene7Gallery } from '@/components/scenes/Scene7Gallery';
import { Scene8Venue } from '@/components/scenes/Scene8Venue';
import { Scene9Rsvp } from '@/components/scenes/Scene9Rsvp';
import { Scene10Closing } from '@/components/scenes/Scene10Closing';

export default function HomePage() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);

  const handleOpenComplete = () => {
    setIsEnvelopeOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayEnvelope = () => {
    setIsEnvelopeOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="relative min-h-[100dvh] bg-[var(--color-ivory)] text-[var(--color-ink)]">
      <AmbientParticles active />
      <FloatingControls
        isEnvelopeOpen={isEnvelopeOpen}
        onReplayEnvelope={handleReplayEnvelope}
      />

      {!isEnvelopeOpen ? (
        <main>
          <Scene1Envelope onOpenComplete={handleOpenComplete} />
        </main>
      ) : (
        <main>
          <Scene2Blessings />
          <Scene3HeroCouple />
          <Scene4MeetCouple />
          <Scene5LoveStory />
          <Scene6Ceremonies />
          <Scene7Gallery />
          <Scene8Venue />
          <Scene9Rsvp />
          <Scene10Closing onReplayEnvelope={handleReplayEnvelope} />
        </main>
      )}
    </div>
  );
}
