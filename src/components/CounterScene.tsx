import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, ChevronRight, Sparkles } from 'lucide-react';
import { UI_TEXT } from '../i18n';
import { getLocalizedClues, getLocalizedGuestProfile } from '../i18n/storyKo';
import { soundEngine } from '../engine/soundEngine';
import {
  DialogueChoice,
  DialogueLine,
  GuestId,
  Language,
  PortraitMood,
  Virtues,
} from '../types/game';
import { CharacterPortrait } from './CharacterPortrait';

interface CounterSceneProps {
  sceneKey: string;
  lang: Language;
  guestId: 'haru' | 'elena' | 'kenji';
  nightTitle: string;
  nightSubtitle: string;
  lines: DialogueLine[];
  virtues: Virtues;
  discoveredClueIds: string[];
  actionLabel: string;
  onDiscoverClue: (clueId: string) => void;
  onSelectChoice: (choice: DialogueChoice) => void;
  onComplete: () => void;
}

export const CounterScene: React.FC<CounterSceneProps> = ({
  sceneKey,
  lang,
  guestId,
  nightTitle,
  nightSubtitle,
  lines,
  virtues,
  discoveredClueIds,
  actionLabel,
  onDiscoverClue,
  onSelectChoice,
  onComplete,
}) => {
  const [index, setIndex] = useState(0);
  // Maps base line index -> selected choice id so mid-scene language switches preserve exact progress!
  const [selectedChoices, setSelectedChoices] = useState<Record<number, string>>({});
  const [recentClueText, setRecentClueText] = useState<string | null>(null);

  const ui = UI_TEXT[lang];
  const allClues = useMemo(() => getLocalizedClues(lang), [lang]);
  const guestProfile = getLocalizedGuestProfile(guestId, lang);

  // Reset only when entering a brand-new scene
  useEffect(() => {
    setIndex(0);
    setSelectedChoices({});
    setRecentClueText(null);
  }, [sceneKey]);

  // Build active dialogue queue dynamically from localized `lines` + chosen responses
  const { queue, baseIndexByQueuePos } = useMemo(() => {
    const q: DialogueLine[] = [];
    const baseMap: Record<number, number> = {};
    lines.forEach((line, baseIdx) => {
      const pos = q.length;
      q.push(line);
      baseMap[pos] = baseIdx;
      const chosenId = selectedChoices[baseIdx];
      if (chosenId && line.choices) {
        const chosen = line.choices.find((c) => c.id === chosenId);
        if (chosen) {
          for (const resp of chosen.responseLines) {
            q.push(resp);
          }
        }
      }
    });
    return { queue: q, baseIndexByQueuePos: baseMap };
  }, [lines, selectedChoices]);

  const safeIndex = Math.min(index, Math.max(0, queue.length - 1));
  const currentLine = queue[safeIndex] ?? queue[queue.length - 1];
  const baseIdx = baseIndexByQueuePos[safeIndex];

  useEffect(() => {
    if (!currentLine?.clueId) {
      setRecentClueText(null);
      return;
    }
    const clue = allClues.find((c) => c.id === currentLine.clueId);
    if (!clue) return;
    if (!discoveredClueIds.includes(clue.id)) {
      onDiscoverClue(clue.id);
      soundEngine.playClueDiscovered();
      setRecentClueText(ui.counter.clueNoted(clue.hint));
    } else {
      setRecentClueText(ui.counter.clueNotebook(clue.hint));
    }
  }, [currentLine, discoveredClueIds, onDiscoverClue, allClues, ui.counter]);

  const hasPendingChoices =
    Boolean(currentLine?.choices?.length) &&
    baseIdx !== undefined &&
    !selectedChoices[baseIdx];
  const isLastLine = safeIndex >= queue.length - 1 && !hasPendingChoices;

  const activePortraitChar: GuestId =
    currentLine?.speaker === 'sora'
      ? 'sora'
      : currentLine?.speaker === 'haru' ||
          currentLine?.speaker === 'elena' ||
          currentLine?.speaker === 'kenji'
        ? currentLine.speaker
        : guestId;

  const activeMood: PortraitMood = currentLine?.mood ?? 'neutral';

  const handleAdvance = () => {
    if (hasPendingChoices) return;
    soundEngine.playSoftClick();
    if (safeIndex < queue.length - 1) {
      setIndex(safeIndex + 1);
    } else {
      onComplete();
    }
  };

  const handleChoose = (choice: DialogueChoice) => {
    if (baseIdx === undefined) return;
    soundEngine.playSoftClick();
    onSelectChoice(choice);
    setSelectedChoices((prev) => ({ ...prev, [baseIdx]: choice.id }));
    setIndex(safeIndex + 1);
  };

  const guestClues = allClues.filter(
    (c) => c.guestId === guestId && discoveredClueIds.includes(c.id)
  );

  return (
    <div className="counter-layout">
      <div className="diner-stage">
        <div className="diner-header-strip">
          <div className="night-badge">
            <span>🏮</span>
            <span>{nightTitle}</span>
          </div>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            {nightSubtitle}
          </span>
        </div>

        <div className="portrait-area">
          <div className="portrait-frame">
            <CharacterPortrait
              character={activePortraitChar}
              mood={activeMood}
              size={220}
            />
          </div>
        </div>

        <div className="cedar-bar-line" />

        <div className="dialogue-box">
          <div className="speaker-row">
            <span
              className={`speaker-name ${
                currentLine?.speaker === 'grandmother' ? 'grandmother' : ''
              }`}
            >
              {currentLine?.speakerName}
            </span>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-dim)' }}>
              {safeIndex + 1} / {queue.length}
            </span>
          </div>

          <p
            className={`dialogue-text ${
              currentLine?.speaker === 'grandmother' ? 'grandmother' : ''
            }`}
          >
            {currentLine?.text}
          </p>

          {recentClueText && (
            <div className="clue-toast">
              <Sparkles size={15} />
              <span>{recentClueText}</span>
            </div>
          )}

          {hasPendingChoices && currentLine?.choices ? (
            <div className="choice-stack">
              {currentLine.choices.map((choice) => {
                const locked =
                  choice.virtueReq &&
                  virtues[choice.virtueReq.key] < choice.virtueReq.min;
                return (
                  <button
                    key={choice.id}
                    className="choice-btn"
                    disabled={Boolean(locked)}
                    onClick={() => handleChoose(choice)}
                  >
                    <span>{choice.text}</span>
                    {choice.virtueReq ? (
                      <span className="choice-tag">
                        {locked ? '🔒 ' : '✨ '}
                        {ui.virtueShort[choice.virtueReq.key]}{' '}
                        {choice.virtueReq.min}+
                      </span>
                    ) : choice.virtueGain ? (
                      <span className="choice-tag">
                        +{choice.virtueGain.amount}{' '}
                        {ui.virtueShort[choice.virtueGain.key]}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginTop: '0.95rem',
              }}
            >
              <button className="primary-btn" onClick={handleAdvance}>
                <span>{isLastLine ? actionLabel : ui.counter.continueBtn}</span>
                <ChevronRight size={17} />
              </button>
            </div>
          )}
        </div>
      </div>

      <aside className="panel notebook-sidebar">
        <div>
          <p className="section-label">{ui.counter.seatedAtCounter}</p>
          <h3 className="sidebar-heading" style={{ marginBottom: '0.2rem' }}>
            {guestProfile.name}
          </h3>
          <div style={{ fontSize: '0.8rem', color: guestProfile.accentColor }}>
            {guestProfile.role} ·{' '}
            {lang === 'ko'
              ? `${guestProfile.age}${ui.counter.ageLabel}`
              : `${ui.counter.ageLabel} ${guestProfile.age}`}
          </div>
          <p
            style={{
              fontSize: '0.82rem',
              color: 'var(--text-muted)',
              margin: '0.45rem 0 0',
              lineHeight: 1.45,
            }}
          >
            {guestProfile.tagline}
          </p>
        </div>

        <hr
          style={{
            border: 'none',
            borderTop: '1px solid rgba(233,168,83,0.16)',
            width: '100%',
            margin: '0.2rem 0',
          }}
        />

        <div>
          <h4
            className="sidebar-heading"
            style={{ fontSize: '1.08rem', marginBottom: '0.55rem' }}
          >
            <BookOpen size={16} color="#e9a853" />
            <span>
              {ui.counter.cravingClues} ({guestClues.length}/3)
            </span>
          </h4>
          {guestClues.length === 0 ? (
            <p
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-dim)',
                fontStyle: 'italic',
                margin: 0,
              }}
            >
              {ui.counter.clueEmpty(guestProfile.name)}
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {guestClues.map((clue) => (
                <div key={clue.id} className="clue-card">
                  <p className="clue-quote">{clue.quote}</p>
                  <p className="clue-hint">{clue.hint}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
