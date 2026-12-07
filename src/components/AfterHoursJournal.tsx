import React from 'react';
import { Award, BookHeart, Check, Plus, Sparkles } from 'lucide-react';
import { KITCHEN_UPGRADES } from '../data/culinary';
import { formatMoney, UI_TEXT } from '../i18n';
import { localizeUpgrade } from '../i18n/culinaryKo';
import { getLocalizedGuestProfile } from '../i18n/storyKo';
import { generateDishTitle } from '../engine/flavorEngine';
import { soundEngine } from '../engine/soundEngine';
import {
  CraftedDish,
  Currency,
  Language,
  TastingEvaluation,
  VirtueKey,
  Virtues,
} from '../types/game';

interface AfterHoursJournalProps {
  lang: Language;
  currency: Currency;
  night: number;
  guestId: 'haru' | 'elena' | 'kenji';
  dish: CraftedDish;
  evaluation: TastingEvaluation;
  virtues: Virtues;
  insight: number;
  yen: number;
  ownedUpgradeIds: string[];
  onSpendInsight: (key: VirtueKey) => void;
  onBuyUpgrade: (upgradeId: string, cost: number) => void;
  onContinue: () => void;
}

export const AfterHoursJournal: React.FC<AfterHoursJournalProps> = ({
  lang,
  currency,
  night,
  guestId,
  dish,
  evaluation,
  virtues,
  insight,
  yen,
  ownedUpgradeIds,
  onSpendInsight,
  onBuyUpgrade,
  onContinue,
}) => {
  const ui = UI_TEXT[lang];
  const j = ui.journal;
  const guest = getLocalizedGuestProfile(guestId, lang);
  const dishTitle = generateDishTitle(
    dish.base,
    dish.ingredients,
    dish.method,
    lang
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div className="panel" style={{ padding: '1.45rem 1.6rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <p className="section-label">
              <BookHeart size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
              {j.kicker(night)}
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                margin: 0,
                color: 'var(--cream)',
              }}
            >
              {j.tierTitles[evaluation.tier]} — {dishTitle}
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <div className="hud-pill">
              <Award size={14} color="#e9a853" />
              <span>{j.match}</span>
              <strong>{evaluation.matchScore}%</strong>
            </div>
            <div className="hud-pill">
              <span>{j.bond(guest.name)}</span>
              <strong>+{evaluation.bondGain}</strong>
            </div>
            <div className="hud-pill">
              <span>{j.earned}</span>
              <strong>{formatMoney(evaluation.yenEarned, currency)}</strong>
            </div>
            <div className="hud-pill">
              <Sparkles size={14} color="#9be0e0" />
              <span>{ui.insight}</span>
              <strong>+{evaluation.insightGain}</strong>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.9rem' }}>
          {evaluation.highlights.map((h, i) => (
            <span
              key={i}
              style={{
                fontSize: '0.8rem',
                padding: '0.32rem 0.72rem',
                borderRadius: '999px',
                background: 'rgba(233, 168, 83, 0.12)',
                border: '1px solid rgba(233, 168, 83, 0.28)',
                color: 'var(--amber-soft)',
              }}
            >
              ✦ {h}
            </span>
          ))}
        </div>
      </div>

      <div className="journal-book">
        <div
          className="panel"
          style={{
            padding: '1.4rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.1rem',
          }}
        >
          <div>
            <p className="section-label">{j.grandmaNote}</p>
            <div className="grandma-note-card">{guest.grandmotherNote}</div>
          </div>

          <div>
            <p className="section-label">{j.soraEntry}</p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.22rem',
                lineHeight: 1.55,
                color: 'var(--cream)',
                margin: 0,
              }}
            >
              “{guest.soraReflections[evaluation.tier]}”
            </p>
          </div>

          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.6rem',
              }}
            >
              <p className="section-label" style={{ margin: 0 }}>
                {j.virtuesTitle}
              </p>
              <span
                style={{
                  fontSize: '0.8rem',
                  color: insight > 0 ? '#9be0e0' : 'var(--text-dim)',
                  fontWeight: 600,
                }}
              >
                {j.insightAvail(insight)}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
              {(Object.keys(ui.virtueInfo) as VirtueKey[]).map((key) => {
                const lvl = virtues[key];
                const canUpgrade = insight > 0 && lvl < 5;
                return (
                  <div key={key} className="virtue-row">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--cream)' }}>
                        {ui.virtueInfo[key].name}{' '}
                        <span style={{ color: 'var(--amber-soft)' }}>Lv.{lvl}</span>
                      </div>
                      <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                        {ui.virtueInfo[key].desc}
                      </div>
                      <div className="virtue-pips">
                        {[1, 2, 3, 4, 5].map((pip) => (
                          <span
                            key={pip}
                            className={`virtue-pip ${pip <= lvl ? 'filled' : ''}`}
                          />
                        ))}
                      </div>
                    </div>
                    <button
                      className="secondary-btn"
                      style={{ padding: '0.42rem 0.72rem', fontSize: '0.78rem' }}
                      disabled={!canUpgrade}
                      onClick={() => {
                        soundEngine.playClueDiscovered();
                        onSpendInsight(key);
                      }}
                    >
                      <Plus size={14} />
                      <span>{j.grow}</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div
          className="panel"
          style={{
            padding: '1.4rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.7rem',
              }}
            >
              <p className="section-label" style={{ margin: 0 }}>
                {j.upgradesTitle}
              </p>
              <span style={{ fontSize: '0.84rem', color: 'var(--amber-soft)', fontWeight: 600 }}>
                {j.purse} {formatMoney(yen, currency)}
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {KITCHEN_UPGRADES.map((rawUp) => {
                const up = localizeUpgrade(rawUp, lang);
                const owned = ownedUpgradeIds.includes(rawUp.id);
                const canAfford = yen >= rawUp.cost;
                return (
                  <div
                    key={rawUp.id}
                    style={{
                      padding: '0.95rem 1rem',
                      borderRadius: '12px',
                      background: owned
                        ? 'rgba(111, 183, 183, 0.08)'
                        : 'rgba(255, 244, 226, 0.04)',
                      border: owned
                        ? '1px solid rgba(111, 183, 183, 0.42)'
                        : '1px solid rgba(233, 168, 83, 0.2)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.85rem',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, color: 'var(--cream)', fontSize: '0.94rem' }}>
                        {up.icon} {up.name}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                        {up.description}
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--amber-soft)', marginTop: '0.3rem' }}>
                        ✦ {up.effectText}
                      </div>
                    </div>
                    <button
                      className={owned ? 'secondary-btn' : 'primary-btn'}
                      style={{ padding: '0.5rem 0.9rem', fontSize: '0.8rem', whiteSpace: 'nowrap' }}
                      disabled={owned || !canAfford}
                      onClick={() => {
                        soundEngine.playClueDiscovered();
                        onBuyUpgrade(rawUp.id, rawUp.cost);
                      }}
                    >
                      {owned ? (
                        <>
                          <Check size={14} />
                          <span>{j.owned}</span>
                        </>
                      ) : (
                        <span>{formatMoney(rawUp.cost, currency)}</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(233,168,83,0.16)',
              paddingTop: '1rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '1rem',
            }}
          >
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {night < 3 ? j.tomorrowHint(night + 1) : j.epilogueHint}
            </span>
            <button
              className="primary-btn"
              onClick={() => {
                soundEngine.playSoftClick();
                onContinue();
              }}
            >
              <span>{night < 3 ? j.beginNext(night + 1) : j.viewEpilogue}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
