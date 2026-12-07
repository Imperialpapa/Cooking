import React, { useMemo, useState } from 'react';
import { Flame, Sparkles } from 'lucide-react';
import {
  COOKING_METHODS,
  DISH_BASES,
  GARNISHES,
  INGREDIENTS,
} from '../data/culinary';
import { UI_TEXT } from '../i18n';
import {
  getFlavorMeta,
  localizeBase,
  localizeGarnish,
  localizeIngredient,
  localizeMethod,
  localizeSynergy,
} from '../i18n/culinaryKo';
import { getLocalizedClues, getLocalizedGuestProfile } from '../i18n/storyKo';
import { composeDish } from '../engine/flavorEngine';
import { soundEngine } from '../engine/soundEngine';
import { CraftedDish, FlavorAxis, Language, Virtues } from '../types/game';
import { FlavorRadar } from './FlavorRadar';

interface RecipeWorkbenchProps {
  lang: Language;
  guestId: 'haru' | 'elena' | 'kenji';
  unlockedIngredientIds: string[];
  ownedUpgradeIds: string[];
  discoveredClueIds: string[];
  virtues: Virtues;
  onStartCooking: (dish: CraftedDish) => void;
}

export const RecipeWorkbench: React.FC<RecipeWorkbenchProps> = ({
  lang,
  guestId,
  unlockedIngredientIds,
  ownedUpgradeIds,
  discoveredClueIds,
  virtues,
  onStartCooking,
}) => {
  const [baseId, setBaseId] = useState(DISH_BASES[0].id);
  const [selectedIngIds, setSelectedIngIds] = useState<string[]>([
    'pork-belly',
    'charred-scallion',
  ]);
  const [methodId, setMethodId] = useState(COOKING_METHODS[0].id);
  const [garnishId, setGarnishId] = useState(GARNISHES[0].id);

  const ui = UI_TEXT[lang].workbench;
  const guestProfile = getLocalizedGuestProfile(guestId, lang);
  const allClues = useMemo(() => getLocalizedClues(lang), [lang]);
  const guestClues = allClues.filter(
    (c) => c.guestId === guestId && discoveredClueIds.includes(c.id)
  );

  const favoredAxes = useMemo(() => {
    const set = new Set<FlavorAxis>();
    for (const c of guestClues) {
      for (const ax of c.favoredAxes) set.add(ax);
    }
    return Array.from(set);
  }, [guestClues]);

  const unlockedIngredients = useMemo(
    () => INGREDIENTS.filter((i) => unlockedIngredientIds.includes(i.id)),
    [unlockedIngredientIds]
  );

  const draftDish = useMemo(() => {
    const base = DISH_BASES.find((b) => b.id === baseId) ?? DISH_BASES[0];
    const ings = selectedIngIds
      .map((id) => unlockedIngredients.find((i) => i.id === id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const method =
      COOKING_METHODS.find((m) => m.id === methodId) ?? COOKING_METHODS[0];
    const garnish = GARNISHES.find((g) => g.id === garnishId) ?? GARNISHES[0];
    return composeDish(
      base,
      ings,
      method,
      garnish,
      ownedUpgradeIds,
      virtues,
      undefined,
      lang
    );
  }, [
    baseId,
    selectedIngIds,
    methodId,
    garnishId,
    unlockedIngredients,
    ownedUpgradeIds,
    virtues,
    lang,
  ]);

  const toggleIngredient = (id: string) => {
    soundEngine.playSoftClick();
    setSelectedIngIds((prev) => {
      if (prev.includes(id)) {
        if (prev.length <= 1) return prev;
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 2) {
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  return (
    <div className="workbench-grid">
      <div
        className="panel"
        style={{
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.85rem',
              margin: '0 0 0.25rem',
              color: 'var(--cream)',
            }}
          >
            {ui.heading(guestProfile.name)}
          </h2>
          <p
            style={{
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
              margin: 0,
            }}
          >
            {ui.subtitle}
          </p>
        </div>

        <div>
          <p className="section-label">{ui.step1}</p>
          <div className="option-grid">
            {DISH_BASES.map((base) => {
              const loc = localizeBase(base, lang);
              return (
                <button
                  key={base.id}
                  className={`select-card ${baseId === base.id ? 'active' : ''}`}
                  onClick={() => {
                    soundEngine.playSoftClick();
                    setBaseId(base.id);
                  }}
                >
                  <div className="select-card-head">
                    <span>{base.icon}</span>
                    <span>{loc.name}</span>
                  </div>
                  <p className="select-card-desc">{loc.subtitle}</p>
                  <div className="flavor-pill-row">
                    {Object.entries(base.flavors).map(([ax, val]) => {
                      const fm = getFlavorMeta(ax as FlavorAxis, lang);
                      return (
                        <span
                          key={ax}
                          className="flavor-mini-pill"
                          style={{ color: fm.color }}
                        >
                          +{val} {fm.short}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="section-label">{ui.step2(selectedIngIds.length)}</p>
          <div className="option-grid">
            {unlockedIngredients.map((ing) => {
              const active = selectedIngIds.includes(ing.id);
              const loc = localizeIngredient(ing, lang);
              return (
                <button
                  key={ing.id}
                  className={`select-card ${active ? 'active' : ''}`}
                  onClick={() => toggleIngredient(ing.id)}
                >
                  <div className="select-card-head">
                    <span>{ing.icon}</span>
                    <span>{loc.name}</span>
                  </div>
                  <p className="select-card-desc">{loc.emotionalNote}</p>
                  <div className="flavor-pill-row">
                    {Object.entries(ing.flavors).map(([ax, val]) => {
                      const fm = getFlavorMeta(ax as FlavorAxis, lang);
                      return (
                        <span
                          key={ax}
                          className="flavor-mini-pill"
                          style={{ color: fm.color }}
                        >
                          +{val} {fm.short}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="section-label">{ui.step3}</p>
          <div className="option-grid">
            {COOKING_METHODS.map((method) => {
              const loc = localizeMethod(method, lang);
              return (
                <button
                  key={method.id}
                  className={`select-card ${methodId === method.id ? 'active' : ''}`}
                  onClick={() => {
                    soundEngine.playSoftClick();
                    setMethodId(method.id);
                  }}
                >
                  <div className="select-card-head">{loc.name}</div>
                  <p className="select-card-desc">{loc.subtitle}</p>
                  <div className="flavor-pill-row">
                    {Object.entries(method.flavors).map(([ax, val]) => {
                      const fm = getFlavorMeta(ax as FlavorAxis, lang);
                      return (
                        <span
                          key={ax}
                          className="flavor-mini-pill"
                          style={{ color: fm.color }}
                        >
                          +{val} {fm.short}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <p className="section-label">{ui.step4}</p>
          <div className="option-grid">
            {GARNISHES.map((g) => {
              const loc = localizeGarnish(g, lang);
              return (
                <button
                  key={g.id}
                  className={`select-card ${garnishId === g.id ? 'active' : ''}`}
                  onClick={() => {
                    soundEngine.playSoftClick();
                    setGarnishId(g.id);
                  }}
                >
                  <div className="select-card-head">
                    <span>{g.icon}</span>
                    <span>{loc.name}</span>
                  </div>
                  <p className="select-card-desc">{loc.description}</p>
                  <div className="flavor-pill-row">
                    {Object.entries(g.flavors).map(([ax, val]) => {
                      const fm = getFlavorMeta(ax as FlavorAxis, lang);
                      return (
                        <span
                          key={ax}
                          className="flavor-mini-pill"
                          style={{ color: fm.color }}
                        >
                          +{val} {fm.short}
                        </span>
                      );
                    })}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <aside
        className="panel"
        style={{
          padding: '1.3rem',
          position: 'sticky',
          top: '5.2rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem',
        }}
      >
        <div>
          <p className="section-label">{ui.blueprint}</p>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.55rem',
              margin: '0 0 0.35rem',
              color: 'var(--cream)',
              lineHeight: 1.2,
            }}
          >
            {draftDish.base.icon} {draftDish.title}
          </h3>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {ui.finishedWith(localizeGarnish(draftDish.garnish, lang).name)}
          </div>
        </div>

        <div
          style={{
            background: 'rgba(15, 13, 14, 0.52)',
            borderRadius: '14px',
            padding: '0.6rem 0.5rem',
            border: '1px solid rgba(233,168,83,0.16)',
          }}
        >
          <FlavorRadar
            profile={draftDish.flavors}
            highlightedAxes={favoredAxes}
            size={238}
            lang={lang}
          />
          <div
            style={{
              textAlign: 'center',
              fontSize: '0.73rem',
              color: 'var(--text-dim)',
              marginTop: '-0.25rem',
            }}
          >
            {ui.radarHint(guestProfile.name)}
          </div>
        </div>

        {draftDish.synergies.length > 0 && (
          <div className="synergy-banner">
            {draftDish.synergies.map((syn) => {
              const loc = localizeSynergy(syn, lang);
              return (
                <div key={syn.id}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--amber-soft)',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                      marginBottom: '0.2rem',
                    }}
                  >
                    <Sparkles size={15} />
                    <span>{ui.synergyUnlocked(loc.name)}</span>
                  </div>
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.78rem',
                      color: 'var(--cream)',
                    }}
                  >
                    {loc.description}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <div>
          <p className="section-label" style={{ marginBottom: '0.45rem' }}>
            {ui.guestClues(guestProfile.name)}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
            {guestClues.map((c) => (
              <div
                key={c.id}
                style={{
                  padding: '0.55rem 0.7rem',
                  borderRadius: '9px',
                  background: 'rgba(255, 240, 215, 0.04)',
                  borderLeft: '2px solid var(--amber)',
                  fontSize: '0.77rem',
                  color: 'var(--amber-soft)',
                  lineHeight: 1.38,
                }}
              >
                {c.hint}
              </div>
            ))}
          </div>
        </div>

        <button
          className="primary-btn"
          style={{ width: '100%', padding: '0.9rem' }}
          disabled={selectedIngIds.length < 2}
          onClick={() => {
            soundEngine.playSoftClick();
            onStartCooking(draftDish);
          }}
        >
          <Flame size={18} />
          <span>{ui.startCooking}</span>
        </button>
      </aside>
    </div>
  );
};
