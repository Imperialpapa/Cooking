import React from 'react';
import { Heart, RotateCcw, Sparkles } from 'lucide-react';
import { UI_TEXT } from '../i18n';
import { getEpilogueFateText, getLocalizedGuestProfile } from '../i18n/storyKo';
import { soundEngine } from '../engine/soundEngine';
import { GameState, Language } from '../types/game';
import { CharacterPortrait } from './CharacterPortrait';

interface ChapterEpilogueProps {
  lang: Language;
  state: GameState;
  onRestart: () => void;
}

export const ChapterEpilogue: React.FC<ChapterEpilogueProps> = ({
  lang,
  state,
  onRestart,
}) => {
  const ui = UI_TEXT[lang];
  const ep = ui.epilogue;
  const guests: ('haru' | 'elena' | 'kenji')[] = ['haru', 'elena', 'kenji'];

  return (
    <div
      className="panel"
      style={{
        padding: '2rem',
        maxWidth: '980px',
        margin: '0 auto',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
      }}
    >
      <div style={{ textAlign: 'center' }}>
        <p className="title-kicker">{ep.kicker}</p>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 5vw, 3.3rem)',
            margin: '0.2rem 0 0.6rem',
            color: 'var(--cream)',
          }}
        >
          {ep.heading}
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: '1.25rem',
            color: 'var(--text-muted)',
            maxWidth: '640px',
            margin: '0 auto',
          }}
        >
          {ep.subtitle}
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1rem',
        }}
      >
        {guests.map((id) => {
          const g = getLocalizedGuestProfile(id, lang);
          const bond = state.guestBonds[id];
          return (
            <div
              key={id}
              style={{
                padding: '1.15rem',
                borderRadius: '14px',
                background: 'rgba(255, 244, 226, 0.04)',
                border: '1px solid rgba(233, 168, 83, 0.24)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                gap: '0.55rem',
              }}
            >
              <CharacterPortrait character={id} mood="warm" size={126} />
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: 'var(--cream)',
                }}
              >
                {g.name}
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  color: '#f09488',
                  fontWeight: 600,
                }}
              >
                <Heart size={14} fill="#f09488" />
                <span>
                  {ep.bond} {bond}
                </span>
              </div>
              <p
                style={{
                  fontSize: '0.83rem',
                  color: 'var(--text-muted)',
                  lineHeight: 1.5,
                  margin: 0,
                }}
              >
                {getEpilogueFateText(id, state.storyFlags, lang)}
              </p>
            </div>
          );
        })}
      </div>

      <div
        style={{
          padding: '1.2rem',
          borderRadius: '14px',
          background: 'rgba(15, 13, 14, 0.5)',
          border: '1px solid rgba(233, 168, 83, 0.2)',
        }}
      >
        <p className="section-label">
          <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
          {ep.ledgerTitle}
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {state.journalEntries.map((entry) => (
            <div
              key={entry.night}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem',
                paddingBottom: '0.55rem',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <div>
                <strong style={{ color: 'var(--amber-soft)' }}>
                  {ep.nightPrefix(entry.night)}
                </strong>{' '}
                <span style={{ color: 'var(--cream)' }}>{entry.dishTitle}</span>
              </div>
              <span
                style={{
                  fontSize: '0.76rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#9be0e0',
                }}
              >
                {ui.journal.tierTitles[entry.tier]}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <button
          className="primary-btn"
          onClick={() => {
            soundEngine.playSoftClick();
            onRestart();
          }}
        >
          <RotateCcw size={16} />
          <span>{ep.replayBtn}</span>
        </button>
      </div>
    </div>
  );
};
