import { useEffect, useMemo, useState } from 'react';
import {
  Coins,
  Flame,
  Globe,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { INGREDIENTS } from './data/culinary';
import { CRAVING_CLUES } from './data/story';
import { formatMoney, UI_TEXT } from './i18n';
import {
  getLocalizedGuestProfile,
  getLocalizedNightIntroDialogue,
  getLocalizedTastingDialogue,
} from './i18n/storyKo';
import {
  composeDish,
  evaluateDishForGuest,
  generateDishTitle,
} from './engine/flavorEngine';
import { soundEngine } from './engine/soundEngine';
import {
  BreakthroughResolution,
  CookingPerformance,
  CraftedDish,
  Currency,
  DialogueChoice,
  GameState,
  Language,
  VirtueKey,
} from './types/game';
import { AfterHoursJournal } from './components/AfterHoursJournal';
import { AtmosphereCanvas } from './components/AtmosphereCanvas';
import { BreakthroughPlate } from './components/BreakthroughPlate';
import { ChapterEpilogue } from './components/ChapterEpilogue';
import { CookingMinigame } from './components/CookingMinigame';
import { CounterScene } from './components/CounterScene';
import { RecipeWorkbench } from './components/RecipeWorkbench';
import { TwilightMarket } from './components/TwilightMarket';

const SAVE_KEY = 'the-simmer-hour-save-v1';

function createInitialState(
  language: Language = 'en',
  currency: Currency = 'USD'
): GameState {
  return {
    night: 1,
    phase: 'title',
    virtues: {
      palate: 1,
      patience: 1,
      presence: 1,
      craft: 1,
    },
    yen: 140,
    insight: 0,
    unlockedIngredientIds: INGREDIENTS.filter((i) => i.unlockedByDefault).map(
      (i) => i.id
    ),
    ownedUpgradeIds: [],
    discoveredClueIds: [],
    guestBonds: {
      haru: 10,
      elena: 10,
      kenji: 15,
    },
    storyFlags: {},
    currentGuest: 'haru',
    activeDraftDish: null,
    lastEvaluation: null,
    breakthroughResult: null,
    journalEntries: [],
    audioMuted: false,
    language,
    currency,
  };
}

function loadSavedState(): GameState | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<GameState>;
    if (!parsed || typeof parsed.night !== 'number') return null;
    return {
      ...createInitialState(),
      ...parsed,
      language: parsed.language === 'ko' ? 'ko' : 'en',
      currency: parsed.currency === 'KRW' ? 'KRW' : 'USD',
    };
  } catch {
    return null;
  }
}

export function App() {
  const [savedExists, setSavedExists] = useState<boolean>(() =>
    Boolean(loadSavedState())
  );
  const [state, setState] = useState<GameState>(() => {
    const saved = loadSavedState();
    return createInitialState(
      saved?.language ?? 'en',
      saved?.currency ?? 'USD'
    );
  });

  const lang = state.language;
  const currency = state.currency;
  const ui = UI_TEXT[lang];

  // Persist whenever playing past title (and also update saved language/currency preference)
  useEffect(() => {
    if (state.phase !== 'title') {
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(state));
        setSavedExists(true);
      } catch {
        // ignore quota errors
      }
    }
  }, [state]);

  const toggleLanguage = () => {
    soundEngine.playSoftClick();
    setState((prev) => {
      const nextLang: Language = prev.language === 'en' ? 'ko' : 'en';
      // Pair natural default currency when toggling language (user can still override anytime via currency button)
      const nextCurrency: Currency = nextLang === 'ko' ? 'KRW' : 'USD';
      return {
        ...prev,
        language: nextLang,
        currency: nextCurrency,
      };
    });
  };

  const toggleCurrency = () => {
    soundEngine.playSoftClick();
    setState((prev) => ({
      ...prev,
      currency: prev.currency === 'USD' ? 'KRW' : 'USD',
    }));
  };

  const toggleAudio = () => {
    const nextMuted = !state.audioMuted;
    soundEngine.setMuted(nextMuted);
    setState((prev) => ({ ...prev, audioMuted: nextMuted }));
  };

  const startNewGame = () => {
    soundEngine.startRainAmbience();
    soundEngine.playSoftClick();
    const fresh = createInitialState(state.language, state.currency);
    fresh.phase = 'counter';
    fresh.audioMuted = state.audioMuted;
    setState(fresh);
  };

  const continueSavedGame = () => {
    const loaded = loadSavedState();
    if (!loaded) {
      startNewGame();
      return;
    }
    soundEngine.startRainAmbience();
    soundEngine.setMuted(loaded.audioMuted);
    soundEngine.playSoftClick();
    setState({
      ...loaded,
      language: state.language,
      currency: state.currency,
    });
  };

  const currentGuestProfile = getLocalizedGuestProfile(state.currentGuest, lang);

  const counterIntroLines = useMemo(
    () => getLocalizedNightIntroDialogue(state.night, state.storyFlags, lang),
    [state.night, state.storyFlags, lang]
  );

  const activeDishLocalizedTitle = useMemo(() => {
    if (!state.activeDraftDish) return '';
    return generateDishTitle(
      state.activeDraftDish.base,
      state.activeDraftDish.ingredients,
      state.activeDraftDish.method,
      lang
    );
  }, [state.activeDraftDish, lang]);

  const tastingDialogueData = useMemo(() => {
    if (!state.activeDraftDish || !state.lastEvaluation) return null;
    return getLocalizedTastingDialogue(
      state.currentGuest,
      state.lastEvaluation.tier,
      activeDishLocalizedTitle,
      lang
    );
  }, [
    state.activeDraftDish,
    state.lastEvaluation,
    state.currentGuest,
    activeDishLocalizedTitle,
    lang,
  ]);

  const handleDiscoverClue = (clueId: string) => {
    setState((prev) =>
      prev.discoveredClueIds.includes(clueId)
        ? prev
        : { ...prev, discoveredClueIds: [...prev.discoveredClueIds, clueId] }
    );
  };

  const handleDialogueChoice = (choice: DialogueChoice) => {
    setState((prev) => {
      const nextVirtues = { ...prev.virtues };
      if (choice.virtueGain) {
        nextVirtues[choice.virtueGain.key] = Math.min(
          5,
          nextVirtues[choice.virtueGain.key] + choice.virtueGain.amount
        );
      }
      const nextBonds = { ...prev.guestBonds };
      if (choice.bondDelta) {
        nextBonds[prev.currentGuest] =
          (nextBonds[prev.currentGuest] ?? 10) + choice.bondDelta;
      }
      const nextFlags = choice.flagSet
        ? { ...prev.storyFlags, [choice.flagSet]: true }
        : prev.storyFlags;
      return {
        ...prev,
        virtues: nextVirtues,
        guestBonds: nextBonds,
        storyFlags: nextFlags,
      };
    });
  };

  const handleFinishCounterIntro = () => {
    if (state.night === 3) {
      setState((prev) => ({ ...prev, phase: 'breakthrough' }));
    } else {
      setState((prev) => ({ ...prev, phase: 'workbench' }));
    }
  };

  const handleCompleteBreakthrough = (resolution: BreakthroughResolution) => {
    setState((prev) => ({
      ...prev,
      breakthroughResult: resolution,
      phase: 'workbench',
    }));
  };

  const handleStartCooking = (draft: CraftedDish) => {
    setState((prev) => ({
      ...prev,
      activeDraftDish: draft,
      phase: 'cooking',
    }));
  };

  const handleFinishCooking = (performance: CookingPerformance) => {
    if (!state.activeDraftDish) return;

    const finishedDish = composeDish(
      state.activeDraftDish.base,
      state.activeDraftDish.ingredients,
      state.activeDraftDish.method,
      state.activeDraftDish.garnish,
      state.ownedUpgradeIds,
      state.virtues,
      performance,
      lang
    );

    const guestClues = CRAVING_CLUES.filter(
      (c) => c.guestId === state.currentGuest
    );
    const evaluation = evaluateDishForGuest(
      finishedDish,
      guestClues,
      state.virtues,
      state.ownedUpgradeIds,
      lang
    );

    if (state.night === 3 && state.breakthroughResult?.passed) {
      evaluation.matchScore = Math.min(100, evaluation.matchScore + 12);
      if (evaluation.matchScore >= 86) evaluation.tier = 'transcendent';
      else if (evaluation.matchScore >= 70) evaluation.tier = 'resonant';
      evaluation.highlights.unshift(
        lang === 'ko'
          ? `3코스 돌파 하모니 (공명도 ${state.breakthroughResult.totalResonance})`
          : `3-Course Breakthrough Harmony (${state.breakthroughResult.totalResonance} Resonance)`
      );
      evaluation.bondGain += 10;
      evaluation.insightGain += 1;
    }

    soundEngine.playPlatingChord(evaluation.tier);

    const tastingInfo = getLocalizedTastingDialogue(
      state.currentGuest,
      evaluation.tier,
      finishedDish.title,
      lang
    );

    setState((prev) => {
      const nextFlags = tastingInfo.flagSet
        ? { ...prev.storyFlags, [tastingInfo.flagSet]: true }
        : prev.storyFlags;
      const gp = getLocalizedGuestProfile(prev.currentGuest, prev.language);

      return {
        ...prev,
        activeDraftDish: finishedDish,
        lastEvaluation: evaluation,
        storyFlags: nextFlags,
        yen: prev.yen + evaluation.yenEarned,
        insight: prev.insight + evaluation.insightGain,
        guestBonds: {
          ...prev.guestBonds,
          [prev.currentGuest]:
            prev.guestBonds[prev.currentGuest] + evaluation.bondGain,
        },
        journalEntries: [
          ...prev.journalEntries.filter((e) => e.night !== prev.night),
          {
            night: prev.night,
            title: gp.chapterTitle,
            guestId: prev.currentGuest,
            dishTitle: finishedDish.title,
            tier: evaluation.tier,
            grandmotherNote: gp.grandmotherNote,
            soraReflection: gp.soraReflections[evaluation.tier],
          },
        ],
        phase: 'tasting',
      };
    });
  };

  const handleSpendInsight = (key: VirtueKey) => {
    setState((prev) => {
      if (prev.insight <= 0 || prev.virtues[key] >= 5) return prev;
      return {
        ...prev,
        insight: prev.insight - 1,
        virtues: {
          ...prev.virtues,
          [key]: prev.virtues[key] + 1,
        },
      };
    });
  };

  const handleBuyUpgrade = (upgradeId: string, cost: number) => {
    setState((prev) => {
      if (prev.ownedUpgradeIds.includes(upgradeId) || prev.yen < cost) {
        return prev;
      }
      return {
        ...prev,
        yen: prev.yen - cost,
        ownedUpgradeIds: [...prev.ownedUpgradeIds, upgradeId],
      };
    });
  };

  const handleBuyIngredient = (ingredientId: string, price: number) => {
    setState((prev) => {
      if (
        prev.unlockedIngredientIds.includes(ingredientId) ||
        prev.yen < price
      ) {
        return prev;
      }
      return {
        ...prev,
        yen: prev.yen - price,
        unlockedIngredientIds: [...prev.unlockedIngredientIds, ingredientId],
      };
    });
  };

  const handleAdvanceNight = () => {
    if (state.night >= 3) {
      setState((prev) => ({ ...prev, phase: 'epilogue' }));
      return;
    }
    const nextNight = state.night + 1;
    const nextGuest: 'haru' | 'elena' | 'kenji' =
      nextNight === 2 ? 'elena' : 'kenji';
    setState((prev) => ({
      ...prev,
      night: nextNight,
      currentGuest: nextGuest,
      activeDraftDish: null,
      lastEvaluation: null,
      phase: 'market',
    }));
  };

  return (
    <div className="app-shell">
      <AtmosphereCanvas />
      <div className="lantern-vignette" />

      {/* Top HUD */}
      <header className="top-hud">
        <div className="hud-brand">
          <span className="lantern-dot" />
          <div>
            <div className="hud-title">{ui.gameTitle}</div>
            <div className="hud-sub">
              {state.phase === 'title'
                ? ui.chapter1Label
                : currentGuestProfile.chapterTitle}
            </div>
          </div>
        </div>

        <div className="hud-stats">
          {state.phase !== 'title' && (
            <>
              <div className="hud-pill" title={ui.purse}>
                <span>{ui.purse}</span>
                <strong>{formatMoney(state.yen, currency)}</strong>
              </div>
              <div className="hud-pill" title={ui.insight}>
                <Sparkles size={13} color="#9be0e0" />
                <span>{ui.insight}</span>
                <strong>{state.insight}</strong>
              </div>
              <div className="hud-pill">
                <span>
                  {ui.virtueShort.palate} {state.virtues.palate}
                </span>
                <span>·</span>
                <span>
                  {ui.virtueShort.patience} {state.virtues.patience}
                </span>
                <span>·</span>
                <span>
                  {ui.virtueShort.presence} {state.virtues.presence}
                </span>
                <span>·</span>
                <span>
                  {ui.virtueShort.craft} {state.virtues.craft}
                </span>
              </div>
            </>
          )}

          {/* Language Toggle (EN <-> 한국어) */}
          <button
            className="icon-btn"
            onClick={toggleLanguage}
            title="Switch Language (English / 한국어)"
          >
            <Globe size={14} />
            <span>{lang === 'en' ? 'EN / 한국어' : '한국어 / EN'}</span>
          </button>

          {/* Currency Toggle ($ USD <-> ₩ KRW) */}
          <button
            className="icon-btn"
            onClick={toggleCurrency}
            title="Switch Currency ($ USD / ₩ KRW)"
          >
            <Coins size={14} />
            <span>{currency === 'KRW' ? '₩ KRW' : '$ USD'}</span>
          </button>

          <button className="icon-btn" onClick={toggleAudio} title="Toggle Sound">
            {state.audioMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            <span>{state.audioMuted ? ui.muted : ui.sound}</span>
          </button>

          {state.phase !== 'title' && (
            <button
              className="icon-btn"
              onClick={() => setState((prev) => ({ ...prev, phase: 'title' }))}
              title={ui.titleBtn}
            >
              <RotateCcw size={14} />
              <span>{ui.titleBtn}</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Stage */}
      <main className="main-stage">
        {state.phase === 'title' && (
          <section className="panel title-hero">
            <div className="noren-curtain" aria-hidden="true">
              <div className="noren-panel">暖</div>
              <div className="noren-panel">味</div>
              <div className="noren-panel">夜</div>
              <div className="noren-panel">灯</div>
            </div>

            <p className="title-kicker">{ui.title.kicker}</p>
            <h1 className="title-main">{ui.gameTitle}</h1>
            <p className="title-tagline">{ui.title.tagline}</p>

            <div className="pillar-grid">
              {ui.title.pillars.map((p) => (
                <div key={p.title} className="pillar-chip">
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '0.9rem',
                flexWrap: 'wrap',
              }}
            >
              <button className="primary-btn" onClick={startNewGame}>
                <Flame size={18} />
                <span>{ui.title.startNew}</span>
              </button>
              {savedExists && (
                <button className="secondary-btn" onClick={continueSavedGame}>
                  <span>{ui.title.resume}</span>
                </button>
              )}
            </div>
          </section>
        )}

        {state.phase === 'market' && (
          <TwilightMarket
            lang={lang}
            currency={currency}
            night={state.night}
            yen={state.yen}
            unlockedIngredientIds={state.unlockedIngredientIds}
            onBuyIngredient={handleBuyIngredient}
            onOpenDiner={() => setState((prev) => ({ ...prev, phase: 'counter' }))}
          />
        )}

        {state.phase === 'counter' && (
          <CounterScene
            sceneKey={`counter-night-${state.night}`}
            lang={lang}
            guestId={state.currentGuest}
            nightTitle={currentGuestProfile.chapterTitle}
            nightSubtitle={currentGuestProfile.nightSubtitle}
            lines={counterIntroLines}
            virtues={state.virtues}
            discoveredClueIds={state.discoveredClueIds}
            actionLabel={
              state.night === 3
                ? ui.counter.openBreakthrough
                : ui.counter.openWorkbench
            }
            onDiscoverClue={handleDiscoverClue}
            onSelectChoice={handleDialogueChoice}
            onComplete={handleFinishCounterIntro}
          />
        )}

        {state.phase === 'breakthrough' && (
          <BreakthroughPlate
            lang={lang}
            unlockedIngredientIds={state.unlockedIngredientIds}
            virtues={state.virtues}
            onCompleteBreakthrough={handleCompleteBreakthrough}
          />
        )}

        {state.phase === 'workbench' && (
          <RecipeWorkbench
            lang={lang}
            guestId={state.currentGuest}
            unlockedIngredientIds={state.unlockedIngredientIds}
            ownedUpgradeIds={state.ownedUpgradeIds}
            discoveredClueIds={state.discoveredClueIds}
            virtues={state.virtues}
            onStartCooking={handleStartCooking}
          />
        )}

        {state.phase === 'cooking' && state.activeDraftDish && (
          <CookingMinigame
            lang={lang}
            dish={state.activeDraftDish}
            virtues={state.virtues}
            ownedUpgradeIds={state.ownedUpgradeIds}
            onFinishCooking={handleFinishCooking}
          />
        )}

        {state.phase === 'tasting' && tastingDialogueData && (
          <CounterScene
            sceneKey={`tasting-night-${state.night}-${state.activeDraftDish?.base.id ?? ''}`}
            lang={lang}
            guestId={state.currentGuest}
            nightTitle={`${currentGuestProfile.chapterTitle} · ${ui.counter.firstBiteSuffix}`}
            nightSubtitle={activeDishLocalizedTitle}
            lines={tastingDialogueData.lines}
            virtues={state.virtues}
            discoveredClueIds={state.discoveredClueIds}
            actionLabel={ui.counter.closeShutterJournal}
            onDiscoverClue={handleDiscoverClue}
            onSelectChoice={handleDialogueChoice}
            onComplete={() => setState((prev) => ({ ...prev, phase: 'journal' }))}
          />
        )}

        {state.phase === 'journal' &&
          state.activeDraftDish &&
          state.lastEvaluation && (
            <AfterHoursJournal
              lang={lang}
              currency={currency}
              night={state.night}
              guestId={state.currentGuest}
              dish={state.activeDraftDish}
              evaluation={state.lastEvaluation}
              virtues={state.virtues}
              insight={state.insight}
              yen={state.yen}
              ownedUpgradeIds={state.ownedUpgradeIds}
              onSpendInsight={handleSpendInsight}
              onBuyUpgrade={handleBuyUpgrade}
              onContinue={handleAdvanceNight}
            />
          )}

        {state.phase === 'epilogue' && (
          <ChapterEpilogue
            lang={lang}
            state={state}
            onRestart={startNewGame}
          />
        )}
      </main>
    </div>
  );
}

export default App;
