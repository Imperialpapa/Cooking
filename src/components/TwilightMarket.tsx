import React from 'react';
import { Check, ShoppingBag, Store } from 'lucide-react';
import { MARKET_ITEMS } from '../data/culinary';
import { formatMoney, UI_TEXT } from '../i18n';
import {
  getFlavorMeta,
  localizeIngredient,
  localizeMarketItem,
} from '../i18n/culinaryKo';
import { getIngredientById } from '../engine/flavorEngine';
import { soundEngine } from '../engine/soundEngine';
import { Currency, FlavorAxis, Language } from '../types/game';

interface TwilightMarketProps {
  lang: Language;
  currency: Currency;
  night: number;
  yen: number;
  unlockedIngredientIds: string[];
  onBuyIngredient: (ingredientId: string, price: number) => void;
  onOpenDiner: () => void;
}

export const TwilightMarket: React.FC<TwilightMarketProps> = ({
  lang,
  currency,
  night,
  yen,
  unlockedIngredientIds,
  onBuyIngredient,
  onOpenDiner,
}) => {
  const ui = UI_TEXT[lang].market;
  const availableItems = MARKET_ITEMS.filter((m) => m.nightAvailable <= night);

  return (
    <div
      className="panel"
      style={{ padding: '1.6rem', maxWidth: '940px', margin: '0 auto', width: '100%' }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          gap: '1rem',
          flexWrap: 'wrap',
          marginBottom: '1.25rem',
        }}
      >
        <div>
          <p className="section-label">
            <Store size={13} style={{ verticalAlign: 'middle', marginRight: 6 }} />
            {ui.kicker(night)}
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
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            {ui.subtitle}
          </p>
        </div>

        <div className="hud-pill" style={{ fontSize: '0.95rem', padding: '0.5rem 1rem' }}>
          <span>{ui.purse}</span>
          <strong>{formatMoney(yen, currency)}</strong>
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}
      >
        {availableItems.map((item) => {
          const rawIng = getIngredientById(item.ingredientId);
          if (!rawIng) return null;
          const ing = localizeIngredient(rawIng, lang);
          const locItem = localizeMarketItem(item, lang);
          const owned = unlockedIngredientIds.includes(rawIng.id);
          const canAfford = yen >= item.price;

          return (
            <div
              key={rawIng.id}
              style={{
                padding: '1.1rem',
                borderRadius: '14px',
                background: owned
                  ? 'rgba(111, 183, 183, 0.08)'
                  : 'rgba(255, 244, 226, 0.04)',
                border: owned
                  ? '1px solid rgba(111, 183, 183, 0.4)'
                  : '1px solid rgba(233, 168, 83, 0.24)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '0.75rem',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    color: 'var(--amber)',
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    marginBottom: '0.35rem',
                  }}
                >
                  {locItem.vendorName}
                </div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.42rem',
                    color: 'var(--cream)',
                    fontWeight: 700,
                  }}
                >
                  <span>{ing.icon}</span>
                  <span>{ing.name}</span>
                </div>
                <p
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontStyle: 'italic',
                    fontSize: '1rem',
                    color: '#ebd7ba',
                    margin: '0.45rem 0',
                  }}
                >
                  {locItem.vendorQuote}
                </p>
                <p
                  style={{
                    fontSize: '0.78rem',
                    color: 'var(--text-muted)',
                    margin: '0 0 0.5rem',
                  }}
                >
                  {ing.description}
                </p>
                <div className="flavor-pill-row">
                  {Object.entries(rawIng.flavors).map(([ax, val]) => {
                    const fm = getFlavorMeta(ax as FlavorAxis, lang);
                    return (
                      <span
                        key={ax}
                        className="flavor-mini-pill"
                        style={{ color: fm.color }}
                      >
                        +{val} {fm.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              <button
                className={owned ? 'secondary-btn' : 'primary-btn'}
                disabled={owned || !canAfford}
                onClick={() => {
                  soundEngine.playClueDiscovered();
                  onBuyIngredient(rawIng.id, item.price);
                }}
              >
                {owned ? (
                  <>
                    <Check size={16} />
                    <span>{ui.inPantry}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} />
                    <span>{ui.stockPantry(formatMoney(item.price, currency))}</span>
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          className="primary-btn"
          onClick={() => {
            soundEngine.playSoftClick();
            onOpenDiner();
          }}
        >
          <span>{ui.openDiner(night)}</span>
        </button>
      </div>
    </div>
  );
};
