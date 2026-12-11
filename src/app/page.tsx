'use client';

import React, { useCallback, useState } from 'react';
import { FloatingControls } from '@/components/FloatingControls';
import { Scene1Envelope } from '@/components/scenes/Scene1Envelope';
import { Scene1bMarathiInvitation } from '@/components/scenes/Scene1bMarathiInvitation';
import { Scene2Blessings } from '@/components/scenes/Scene2Blessings';
import { Scene3HeroCouple } from '@/components/scenes/Scene3HeroCouple';
import { Scene4MeetCouple } from '@/components/scenes/Scene4MeetCouple';
import { Scene5LoveStory } from '@/components/scenes/Scene5LoveStory';
import { Scene6Ceremonies } from '@/components/scenes/Scene6Ceremonies';
import { Scene7Gallery } from '@/components/scenes/Scene7Gallery';
import { Scene8Venue } from '@/components/scenes/Scene8Venue';
import { Scene9Rsvp } from '@/components/scenes/Scene9Rsvp';
import { Scene10Closing } from '@/components/scenes/Scene10Closing';

type EnvelopeStage = 'sealed' | 'playing' | 'revealing' | 'opened';

export default function HomePage() {
  const [envelopeStage, setEnvelopeStage] = useState<EnvelopeStage>('sealed');

  const handlePlaybackStart = useCallback(() => {
    setEnvelopeStage('playing');
  }, []);

  const handleRevealStart = useCallback(() => {
    setEnvelopeStage('revealing');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleOpenComplete = useCallback(() => {
    setEnvelopeStage('opened');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleReplayEnvelope = useCallback(() => {
    setEnvelopeStage('sealed');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const showInvitationMain = envelopeStage === 'revealing' || envelopeStage === 'opened';
  const showEnvelopeOverlay = envelopeStage !== 'opened';
  const hideControls = envelopeStage === 'playing' || envelopeStage === 'revealing';

  return (
    <div className="relative min-h-[100dvh] bg-[var(--color-ivory)] text-[var(--color-ink)]">
      <FloatingControls
        isEnvelopeOpen={envelopeStage === 'opened'}
        hideControls={hideControls}
        onReplayEnvelope={handleReplayEnvelope}
      />

      {showEnvelopeOverlay && (
        <Scene1Envelope
          onPlaybackStart={handlePlaybackStart}
          onRevealStart={handleRevealStart}
          onOpenComplete={handleOpenComplete}
        />
      )}

      {showInvitationMain && (
        <main>
          <Scene1bMarathiInvitation />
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
