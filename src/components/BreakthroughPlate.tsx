import React, { useMemo, useState } from 'react';
import { Music, Sparkles } from 'lucide-react';
import { BREAKTHROUGH_CARDS } from '../data/culinary';
import { UI_TEXT } from '../i18n';
import { getFlavorMeta, localizeCourseCard } from '../i18n/culinaryKo';
import { resolveBreakthroughSequence } from '../engine/flavorEngine';
import { soundEngine } from '../engine/soundEngine';
import {
  BreakthroughResolution,
  CourseCard,
  Language,
  Virtues,
} from '../types/game';

interface BreakthroughPlateProps {
  lang: Language;
  unlockedIngredientIds: string[];
  virtues: Virtues;
  onCompleteBreakthrough: (resolution: BreakthroughResolution) => void;
}

export const BreakthroughPlate: React.FC<BreakthroughPlateProps> = ({
  lang,
  unlockedIngredientIds,
  virtues,
  onCompleteBreakthrough,
}) => {
  const ui = UI_TEXT[lang].breakthrough;
  const starters = BREAKTHROUGH_CARDS.filter((c) => c.slot === 'starter');
  const hearts = BREAKTHROUGH_CARDS.filter((c) => c.slot === 'heart');
  const aftertastes = BREAKTHROUGH_CARDS.filter((c) => c.slot === 'aftertaste');

  const isUnlocked = (card: CourseCard) =>
    !card.requiresIngredientId ||
    unlockedIngredientIds.includes(card.requiresIngredientId);

  const [starterId, setStarterId] = useState(
    starters.find(isUnlocked)?.id ?? starters[0].id
  );
  const [heartId, setHeartId] = useState(
    hearts.find(isUnlocked)?.id ?? hearts[0].id
  );
  const [afterId, setAfterId] = useState(
    aftertastes.find(isUnlocked)?.id ?? aftertastes[0].id
  );
  const [playedOut, setPlayedOut] = useState(false);

  const resolution = useMemo(() => {
    const s = starters.find((c) => c.id === starterId) ?? starters[0];
    const h = hearts.find((c) => c.id === heartId) ?? hearts[0];
    const a = aftertastes.find((c) => c.id === afterId) ?? aftertastes[0];
    return resolveBreakthroughSequence(s, h, a, virtues, lang);
  }, [starterId, heartId, afterId, virtues, starters, hearts, aftertastes, lang]);

  const handlePerformSequence = () => {
    setPlayedOut(true);
    resolution.chains.forEach((_, idx) => {
      setTimeout(() => soundEngine.playChainBurst(idx), idx * 240);
    });
  };

  const renderColumn = (
    title: string,
    cards: CourseCard[],
    selectedId: string,
    onSelect: (id: string) => void
  ) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
      <p className="section-label" style={{ marginBottom: '0.1rem' }}>
        {title}
      </p>
      {cards.map((rawCard) => {
        const card = localizeCourseCard(rawCard, lang);
        const unlocked = isUnlocked(rawCard);
        const active = selectedId === rawCard.id;
        const pMeta = getFlavorMeta(rawCard.primaryAxis, lang);
        const sMeta = getFlavorMeta(rawCard.secondaryAxis, lang);

        return (
          <button
            key={rawCard.id}
            className={`select-card ${active ? 'active' : ''}`}
            disabled={!unlocked || playedOut}
            style={{ opacity: unlocked ? 1 : 0.45 }}
            onClick={() => {
              soundEngine.playSoftClick();
              onSelect(rawCard.id);
            }}
          >
            <div className="select-card-head" style={{ justifyContent: 'space-between' }}>
              <span>{card.name}</span>
              <span style={{ fontSize: '0.74rem', color: 'var(--amber-soft)' }}>
                {ui.pts(rawCard.basePower)}
              </span>
            </div>
            <p className="select-card-desc">{card.description}</p>
            <div className="flavor-pill-row">
              <span className="flavor-mini-pill" style={{ color: pMeta.color }}>
                {pMeta.label}
              </span>
              <span className="flavor-mini-pill" style={{ color: sMeta.color }}>
                {sMeta.label}
              </span>
              {!unlocked && (
                <span className="flavor-mini-pill" style={{ color: '#e08b7d' }}>
                  {ui.needsMarket}
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="panel" style={{ padding: '1.6rem', maxWidth: '1040px', margin: '0 auto', width: '100%' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <div>
          <p className="section-label">
            <Music size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            {ui.kicker}
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2rem',
              margin: '0 0 0.3rem',
              color: 'var(--cream)',
            }}
          >
            {ui.heading}
          </h2>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)', maxWidth: '680px' }}>
            {ui.subtitle}
          </p>
        </div>

        <div
          style={{
            padding: '0.75rem 1.15rem',
            borderRadius: '14px',
            background: resolution.passed
              ? 'rgba(111, 183, 183, 0.16)'
              : 'rgba(233, 168, 83, 0.12)',
            border: resolution.passed
              ? '1px solid rgba(111, 183, 183, 0.55)'
              : '1px solid rgba(233, 168, 83, 0.4)',
            textAlign: 'center',
            minWidth: '175px',
          }}
        >
          <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
            {ui.projected}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.1rem',
              fontWeight: 700,
              color: resolution.passed ? '#9be0e0' : 'var(--amber-soft)',
              lineHeight: 1.1,
            }}
          >
            {resolution.totalResonance}{' '}
            <span style={{ fontSize: '0.95rem', color: 'var(--text-dim)' }}>/ 95</span>
          </div>
        </div>
      </div>

      <div className="course-columns">
        {renderColumn(ui.col1, starters, starterId, setStarterId)}
        {renderColumn(ui.col2, hearts, heartId, setHeartId)}
        {renderColumn(ui.col3, aftertastes, afterId, setAfterId)}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.35rem' }}>
        <p className="section-label" style={{ margin: 0 }}>
          {ui.activeChains(resolution.chains.length)}
        </p>
        {resolution.chains.map((ch) => (
          <div key={ch.name} className="chain-pill">
            <div>
              <div style={{ fontWeight: 700, color: 'var(--amber-soft)', fontSize: '0.9rem' }}>
                ✦ {ch.name}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--cream)' }}>{ch.description}</div>
            </div>
            <div style={{ fontWeight: 700, color: '#9be0e0', whiteSpace: 'nowrap' }}>
              {ui.bonusPts(ch.bonus)}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
        {!playedOut ? (
          <button className="primary-btn" onClick={handlePerformSequence}>
            <Sparkles size={17} />
            <span>{ui.lockIn}</span>
          </button>
        ) : (
          <button
            className="primary-btn"
            onClick={() => {
              soundEngine.playSoftClick();
              onCompleteBreakthrough(resolution);
            }}
          >
            <span>{ui.proceed}</span>
          </button>
        )}
      </div>
    </div>
  );
};
