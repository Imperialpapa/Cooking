import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Flame, Sparkles, UtensilsCrossed } from 'lucide-react';
import { UI_TEXT } from '../i18n';
import { localizeGarnish, localizeMethod } from '../i18n/culinaryKo';
import { generateDishTitle } from '../engine/flavorEngine';
import { soundEngine } from '../engine/soundEngine';
import { CookingPerformance, CraftedDish, Language, Virtues } from '../types/game';

interface CookingMinigameProps {
  lang: Language;
  dish: CraftedDish;
  virtues: Virtues;
  ownedUpgradeIds: string[];
  onFinishCooking: (performance: CookingPerformance) => void;
}

type Stage = 'prep' | 'heat' | 'season' | 'summary';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

export const CookingMinigame: React.FC<CookingMinigameProps> = ({
  lang,
  dish,
  virtues,
  ownedUpgradeIds,
  onFinishCooking,
}) => {
  const ui = UI_TEXT[lang].cooking;
  const traitMap = UI_TEXT[lang].traits;
  const localizedTitle = generateDishTitle(
    dish.base,
    dish.ingredients,
    dish.method,
    lang
  );
  const localizedMethod = localizeMethod(dish.method, lang);
  const localizedGarnish = localizeGarnish(dish.garnish, lang);

  const [stage, setStage] = useState<Stage>('prep');
  const [prepHits, setPrepHits] = useState<number[]>([]);
  const [prepFeedbackKey, setPrepFeedbackKey] = useState<'prompt' | 'perfect' | 'good' | 'rustic'>('prompt');
  const [heatProgress, setHeatProgress] = useState(0);
  const [heatSummary, setHeatSummary] = useState<{ score: number; tendency: 'gentle' | 'balanced' | 'scorched' }>({
    score: 80,
    tendency: 'balanced',
  });
  const [seasonHits, setSeasonHits] = useState<number[]>([]);
  const [seasonFeedbackData, setSeasonFeedbackData] = useState<{
    kind: 'prompt' | 'spotOn' | 'bold';
    stepIdx?: number;
  }>({ kind: 'prompt' });
  const [finalPerf, setFinalPerf] = useState<CookingPerformance | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const langRef = useRef<Language>(lang);
  langRef.current = lang;

  const stateRef = useRef({
    stage: 'prep' as Stage,
    cursor: 0.15,
    cursorDir: 1,
    sliceFlash: 0,
    cutsDone: 0,
    heat: 35,
    holdingFlame: false,
    heatTime: 0,
    inZoneTime: 0,
    highHeatTime: 0,
    lowHeatTime: 0,
    bubbleTimer: 0,
    pendulumPhase: 0,
    dropsDone: 0,
    particles: [] as Particle[],
  });

  useEffect(() => {
    stateRef.current.stage = stage;
  }, [stage]);

  const hasSantoku = ownedUpgradeIds.includes('forged-santoku');
  const hasDonabe = ownedUpgradeIds.includes('cast-iron-donabe');

  const targetHeat = dish.method.targetHeat;
  const heatHalfBand = 11 + virtues.patience * 1.6 + (hasDonabe ? 4.5 : 0);

  const spawnParticles = (
    x: number,
    y: number,
    count: number,
    color: string,
    upward = true
  ) => {
    for (let i = 0; i < count; i++) {
      stateRef.current.particles.push({
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 2.4,
        vy: upward ? -1.2 - Math.random() * 2.4 : (Math.random() - 0.5) * 2.2,
        r: 2 + Math.random() * 4,
        life: 0,
        maxLife: 28 + Math.random() * 22,
        color,
      });
    }
  };

  const handleChop = useCallback(() => {
    if (stateRef.current.stage !== 'prep') return;
    if (stateRef.current.cutsDone >= 5) return;

    const pos = stateRef.current.cursor;
    const dist = Math.abs(pos - 0.5);
    const perfectWindow = hasSantoku ? 0.11 : 0.085;
    const goodWindow = hasSantoku ? 0.22 : 0.19;

    let hitScore = 58;
    let feedbackKey: 'perfect' | 'good' | 'rustic' = 'rustic';
    const perfect = dist <= perfectWindow;
    if (perfect) {
      hitScore = 100;
      feedbackKey = 'perfect';
    } else if (dist <= goodWindow) {
      hitScore = 82;
      feedbackKey = 'good';
    }

    soundEngine.playKnifeChop(perfect);
    stateRef.current.sliceFlash = 1;
    stateRef.current.cutsDone += 1;
    spawnParticles(
      380,
      140,
      perfect ? 12 : 6,
      perfect ? '#f7d68d' : '#d89b6a',
      true
    );

    setPrepFeedbackKey(feedbackKey);
    setPrepHits((prev) => {
      const next = [...prev, hitScore];
      if (next.length >= 5) {
        setTimeout(() => {
          stateRef.current.heat = Math.max(22, targetHeat - 16);
          stateRef.current.heatTime = 0;
          stateRef.current.inZoneTime = 0;
          stateRef.current.highHeatTime = 0;
          stateRef.current.lowHeatTime = 0;
          setStage('heat');
        }, 520);
      }
      return next;
    });
  }, [hasSantoku, targetHeat]);

  const handleSeasonDrop = useCallback(() => {
    if (stateRef.current.stage !== 'season') return;
    if (stateRef.current.dropsDone >= 3) return;

    const val = Math.sin(stateRef.current.pendulumPhase);
    const dist = Math.abs(val);
    const accurate = dist <= 0.22;
    const score = accurate ? 100 : dist <= 0.45 ? 82 : 64;
    const stepIdx = stateRef.current.dropsDone;

    soundEngine.playSeasoningDrop(accurate);
    stateRef.current.dropsDone += 1;
    spawnParticles(
      380,
      150,
      accurate ? 14 : 7,
      accurate ? '#f5ce8d' : '#9be0e0',
      true
    );

    setSeasonFeedbackData({ kind: accurate ? 'spotOn' : 'bold', stepIdx });

    setSeasonHits((prev) => {
      const next = [...prev, score];
      if (next.length >= 3) {
        setTimeout(() => {
          const avgPrep = Math.round(
            (prepHits.reduce((a, b) => a + b, 0) || 75) /
              Math.max(1, prepHits.length)
          );
          const avgSeason = Math.round(
            next.reduce((a, b) => a + b, 0) / next.length
          );
          const overall = Math.round(
            avgPrep * 0.32 + heatSummary.score * 0.4 + avgSeason * 0.28
          );

          const prepStyle: 'precise' | 'rustic' =
            avgPrep >= 84 && dish.method.chopStyle === 'precise'
              ? 'precise'
              : avgPrep >= 88
                ? 'precise'
                : 'rustic';

          const traits: string[] = [];
          if (prepStyle === 'precise') traits.push('Crisp Precision');
          else traits.push('Rustic Heart');

          if (heatSummary.tendency === 'scorched') traits.push('Smoky Edge');
          else if (heatSummary.tendency === 'gentle') traits.push('Velvet Simmer');
          else if (heatSummary.score >= 76) traits.push('Steady Hearth');

          if (avgSeason >= 84) traits.push('Balanced Finish');

          const perf: CookingPerformance = {
            prepScore: avgPrep,
            prepStyle,
            heatScore: heatSummary.score,
            heatTendency: heatSummary.tendency,
            seasoningScore: avgSeason,
            overallScore: overall,
            traits,
          };
          setFinalPerf(perf);
          setStage('summary');
        }, 550);
      }
      return next;
    });
  }, [dish.method.chopStyle, heatSummary, prepHits]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        if (stateRef.current.stage === 'prep') handleChop();
        else if (stateRef.current.stage === 'heat') {
          stateRef.current.holdingFlame = true;
        } else if (stateRef.current.stage === 'season') {
          handleSeasonDrop();
        }
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        stateRef.current.holdingFlame = false;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [handleChop, handleSeasonDrop]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const W = (canvas.width = 760);
    const H = (canvas.height = 310);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const st = stateRef.current;
      const curUi = UI_TEXT[langRef.current].cooking;

      ctx.clearRect(0, 0, W, H);

      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#1e1614');
      bg.addColorStop(1, '#120e0d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      if (st.stage === 'prep') {
        const speed = hasSantoku ? 0.88 : 1.05;
        st.cursor += st.cursorDir * speed * dt;
        if (st.cursor >= 0.94) {
          st.cursor = 0.94;
          st.cursorDir = -1;
        } else if (st.cursor <= 0.06) {
          st.cursor = 0.06;
          st.cursorDir = 1;
        }
        st.sliceFlash = Math.max(0, st.sliceFlash - dt * 3.5);

        ctx.fillStyle = '#5a3b27';
        ctx.beginPath();
        ctx.roundRect(120, 62, 520, 146, 18);
        ctx.fill();
        ctx.strokeStyle = '#8b6040';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.strokeStyle = 'rgba(34, 18, 10, 0.25)';
        ctx.lineWidth = 1.5;
        for (let y = 84; y < 198; y += 18) {
          ctx.beginPath();
          ctx.moveTo(136, y);
          ctx.bezierCurveTo(280, y - 4, 480, y + 4, 624, y);
          ctx.stroke();
        }

        const slices = st.cutsDone;
        for (let i = 0; i < 6; i++) {
          const sx = 240 + i * 44 + (i < slices ? -14 : 0);
          ctx.fillStyle = i % 2 === 0 ? '#79a86b' : '#e4c9a1';
          ctx.beginPath();
          ctx.roundRect(sx, 114, 34, 44, 10);
          ctx.fill();
          ctx.strokeStyle = 'rgba(0,0,0,0.28)';
          ctx.stroke();
        }

        if (st.sliceFlash > 0) {
          ctx.strokeStyle = `rgba(255, 244, 210, ${st.sliceFlash})`;
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(380, 74);
          ctx.lineTo(380, 198);
          ctx.stroke();
        }

        const barX = 110;
        const barY = 238;
        const barW = 540;
        const barH = 26;

        ctx.fillStyle = '#241b18';
        ctx.beginPath();
        ctx.roundRect(barX, barY, barW, barH, 13);
        ctx.fill();
        ctx.strokeStyle = 'rgba(233,168,83,0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const sweetW = barW * (hasSantoku ? 0.22 : 0.17);
        ctx.fillStyle = 'rgba(233, 168, 83, 0.24)';
        ctx.fillRect(barX + barW * 0.31, barY + 2, barW * 0.38, barH - 4);
        ctx.fillStyle = 'rgba(245, 206, 141, 0.72)';
        ctx.fillRect(
          barX + barW * 0.5 - sweetW / 2,
          barY + 2,
          sweetW,
          barH - 4
        );

        const mx = barX + st.cursor * barW;
        ctx.fillStyle = '#fff9ee';
        ctx.shadowColor = '#f5ce8d';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.roundRect(mx - 5, barY - 6, 10, barH + 12, 5);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#d7c6b3';
        ctx.font = '600 13px Inter, "Noto Sans KR", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(curUi.knifeCanvasLabel(st.cutsDone), W / 2, 290);
      } else if (st.stage === 'heat') {
        const duration = 7.5;
        st.heatTime += dt;

        if (st.holdingFlame) {
          st.heat = Math.min(98, st.heat + 44 * dt);
        } else {
          st.heat = Math.max(8, st.heat - 29 * dt);
        }

        const minGood = Math.max(12, targetHeat - heatHalfBand);
        const maxGood = Math.min(92, targetHeat + heatHalfBand);

        const inZone = st.heat >= minGood && st.heat <= maxGood;
        if (inZone) st.inZoneTime += dt;
        else if (st.heat > maxGood) st.highHeatTime += dt;
        else st.lowHeatTime += dt;

        st.bubbleTimer += dt * (1 + st.heat / 40);
        if (st.bubbleTimer > 0.22) {
          st.bubbleTimer = 0;
          spawnParticles(
            330,
            132,
            1,
            st.heat > maxGood
              ? 'rgba(235, 118, 78, 0.75)'
              : 'rgba(245, 224, 190, 0.55)',
            true
          );
          if (Math.random() < 0.35) {
            soundEngine.playBubblePop(st.heat / 100);
          }
        }

        const pct = Math.min(100, Math.round((st.heatTime / duration) * 100));
        setHeatProgress(pct);

        if (st.heatTime >= duration) {
          const ratio = st.inZoneTime / duration;
          const score = Math.min(100, Math.max(54, Math.round(45 + ratio * 58)));
          const tendency: 'gentle' | 'balanced' | 'scorched' =
            st.highHeatTime > 2.2
              ? 'scorched'
              : st.lowHeatTime > 2.1 || dish.method.id === 'slow-simmer'
                ? 'gentle'
                : 'balanced';
          setHeatSummary({ score, tendency });
          st.pendulumPhase = 0;
          st.dropsDone = 0;
          setStage('season');
        }

        const flameIntensity = st.holdingFlame ? 1 : 0.35 + (st.heat / 100) * 0.4;
        const flameRadius = 46 + flameIntensity * 34;
        const fGrad = ctx.createRadialGradient(
          330,
          240,
          8,
          330,
          240,
          flameRadius
        );
        fGrad.addColorStop(0, 'rgba(130, 210, 255, 0.92)');
        fGrad.addColorStop(0.5, 'rgba(238, 148, 66, 0.75)');
        fGrad.addColorStop(1, 'rgba(238, 92, 52, 0)');
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.arc(330, 240, flameRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3c2b26';
        ctx.beginPath();
        ctx.ellipse(330, 178, 128, 56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#7c5742';
        ctx.lineWidth = 4;
        ctx.stroke();

        ctx.fillStyle = st.heat > maxGood ? '#b85c38' : '#c98a47';
        ctx.beginPath();
        ctx.ellipse(330, 162, 108, 36, 0, 0, Math.PI * 2);
        ctx.fill();

        for (let b = 0; b < 6; b++) {
          const bx = 260 + b * 28 + Math.sin(now * 0.004 + b) * 6;
          const by = 158 + Math.cos(now * 0.005 + b * 2) * 10;
          const br = 3 + ((now * 0.01 + b * 5) % 6) * (st.heat / 85);
          ctx.strokeStyle = 'rgba(255, 242, 215, 0.65)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.stroke();
        }

        const gx = 575;
        const gy = 48;
        const gw = 38;
        const gh = 210;

        ctx.fillStyle = '#251c19';
        ctx.beginPath();
        ctx.roundRect(gx, gy, gw, gh, 16);
        ctx.fill();
        ctx.strokeStyle = 'rgba(233,168,83,0.35)';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const topY = gy + gh * (1 - maxGood / 100);
        const botY = gy + gh * (1 - minGood / 100);
        ctx.fillStyle = inZone
          ? 'rgba(111, 183, 183, 0.42)'
          : 'rgba(233, 168, 83, 0.25)';
        ctx.fillRect(gx + 3, topY, gw - 6, botY - topY);
        ctx.strokeStyle = inZone ? '#9be0e0' : '#f5ce8d';
        ctx.strokeRect(gx + 3, topY, gw - 6, botY - topY);

        const curY = gy + gh * (1 - st.heat / 100);
        ctx.fillStyle = st.heat > maxGood ? '#e86852' : '#f5ce8d';
        ctx.beginPath();
        ctx.roundRect(gx - 8, curY - 5, gw + 16, 10, 5);
        ctx.fill();

        ctx.fillStyle = '#efe5d5';
        ctx.font = '600 12px Inter, "Noto Sans KR", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(
          inZone
            ? curUi.heatSweet
            : st.heat > maxGood
              ? curUi.heatHot
              : curUi.heatLow,
          gx + gw / 2,
          gy - 12
        );
        ctx.fillText(`${Math.round(st.heat)}°`, gx + gw / 2, gy + gh + 20);
      } else if (st.stage === 'season') {
        st.pendulumPhase += dt * 2.75;
        const swing = Math.sin(st.pendulumPhase);

        ctx.fillStyle = '#292221';
        ctx.beginPath();
        ctx.arc(W / 2, 142, 102, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#d9b562';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#c48341';
        ctx.beginPath();
        ctx.arc(W / 2, 142, 82, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < st.dropsDone; i++) {
          ctx.fillStyle = i === 0 ? '#fff5e0' : i === 1 ? '#9be0e0' : '#7cb86e';
          ctx.beginPath();
          ctx.arc(W / 2 - 22 + i * 22, 142 + (i % 2 === 0 ? -8 : 10), 8, 0, Math.PI * 2);
          ctx.fill();
        }

        const arcX = 160;
        const arcW = 440;
        const arcY = 268;
        ctx.fillStyle = '#251c19';
        ctx.beginPath();
        ctx.roundRect(arcX, arcY - 11, arcW, 22, 11);
        ctx.fill();

        ctx.fillStyle = 'rgba(245, 206, 141, 0.65)';
        ctx.fillRect(W / 2 - 48, arcY - 9, 96, 18);

        const dx = W / 2 + swing * (arcW / 2 - 18);
        ctx.fillStyle = '#fff9ee';
        ctx.shadowColor = '#f5ce8d';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(dx, arcY, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        ctx.fillStyle = '#b6a694';
        ctx.font = '600 12px Inter, "Noto Sans KR", sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(curUi.subtle, arcX, arcY - 18);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f5ce8d';
        ctx.fillText(curUi.harmony, W / 2, arcY - 18);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#b6a694';
        ctx.fillText(curUi.bold, arcX + arcW, arcY - 18);
      } else {
        const glow = ctx.createRadialGradient(W / 2, 155, 16, W / 2, 155, 145);
        glow.addColorStop(0, 'rgba(245, 206, 141, 0.35)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, W, H);

        ctx.fillStyle = '#2c2321';
        ctx.beginPath();
        ctx.arc(W / 2, 155, 86, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#f5ce8d';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = '#d39048';
        ctx.beginPath();
        ctx.arc(W / 2, 155, 68, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '46px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(dish.base.icon, W / 2, 155);

        if (Math.random() < 0.16) {
          spawnParticles(W / 2, 118, 1, 'rgba(255, 240, 212, 0.5)', true);
        }
      }

      const alive: Particle[] = [];
      for (const p of st.particles) {
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        const alpha = Math.max(0, 1 - p.life / p.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.life < p.maxLife) alive.push(p);
      }
      ctx.globalAlpha = 1;
      st.particles = alive;

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [dish.base.icon, dish.method.id, hasSantoku, heatHalfBand, targetHeat]);

  const prepFeedbackText =
    prepFeedbackKey === 'perfect'
      ? ui.prepPerfect
      : prepFeedbackKey === 'good'
        ? ui.prepGood
        : prepFeedbackKey === 'rustic'
          ? ui.prepRustic
          : ui.prepPrompt;

  const seasonFeedbackText = (() => {
    if (seasonFeedbackData.kind === 'prompt') return ui.seasonPrompt;
    const stepNames = [...ui.seasonSteps, localizedGarnish.name];
    const stepName = stepNames[seasonFeedbackData.stepIdx ?? 0] ?? localizedGarnish.name;
    return seasonFeedbackData.kind === 'spotOn'
      ? ui.seasonSpotOn(stepName)
      : ui.seasonBold(stepName);
  })();

  return (
    <div className="panel cooking-stage">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <div>
          <p className="section-label" style={{ marginBottom: '0.2rem' }}>
            {ui.kicker}
          </p>
          <h2
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.75rem',
              margin: 0,
              color: 'var(--cream)',
            }}
          >
            {dish.base.icon} {localizedTitle}
          </h2>
        </div>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          {ui.methodLabel}:{' '}
          <strong style={{ color: 'var(--amber-soft)' }}>
            {localizedMethod.name}
          </strong>
        </span>
      </div>

      <div className="cooking-steps-bar">
        <div className={`cooking-step-pill ${stage === 'prep' ? 'current' : 'done'}`}>
          <span>{ui.step1}</span>
          {stage !== 'prep' && <Check size={15} />}
        </div>
        <div
          className={`cooking-step-pill ${
            stage === 'heat'
              ? 'current'
              : stage === 'season' || stage === 'summary'
                ? 'done'
                : ''
          }`}
        >
          <span>{ui.step2}</span>
          {(stage === 'season' || stage === 'summary') && <Check size={15} />}
        </div>
        <div
          className={`cooking-step-pill ${
            stage === 'season' ? 'current' : stage === 'summary' ? 'done' : ''
          }`}
        >
          <span>{ui.step3}</span>
          {stage === 'summary' && <Check size={15} />}
        </div>
      </div>

      <div className="cooking-canvas-wrap">
        <canvas ref={canvasRef} className="cooking-canvas" />
      </div>

      {stage === 'prep' && (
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
            <div style={{ fontSize: '0.9rem', color: 'var(--amber-soft)', fontWeight: 600 }}>
              {prepFeedbackText}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              {ui.prepSub}
            </div>
          </div>
          <button className="primary-btn" onClick={handleChop}>
            <UtensilsCrossed size={17} />
            <span>{ui.chopBtn(prepHits.length)}</span>
          </button>
        </div>
      )}

      {stage === 'heat' && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ flex: 1, minWidth: '240px' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--amber-soft)', fontWeight: 600 }}>
              {ui.heatPrompt(heatProgress)}
            </div>
            <div
              style={{
                height: '8px',
                borderRadius: '6px',
                background: 'rgba(255,255,255,0.08)',
                marginTop: '0.45rem',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${heatProgress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #e9a853, #d96c54)',
                  transition: 'width 0.12s linear',
                }}
              />
            </div>
          </div>
          <button
            className="primary-btn"
            onMouseDown={() => {
              stateRef.current.holdingFlame = true;
            }}
            onMouseUp={() => {
              stateRef.current.holdingFlame = false;
            }}
            onMouseLeave={() => {
              stateRef.current.holdingFlame = false;
            }}
            onTouchStart={(e) => {
              e.preventDefault();
              stateRef.current.holdingFlame = true;
            }}
            onTouchEnd={() => {
              stateRef.current.holdingFlame = false;
            }}
          >
            <Flame size={17} />
            <span>{ui.holdFlameBtn}</span>
          </button>
        </div>
      )}

      {stage === 'season' && (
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
            <div style={{ fontSize: '0.9rem', color: 'var(--amber-soft)', fontWeight: 600 }}>
              {seasonFeedbackText}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              {ui.seasonSub}
            </div>
          </div>
          <button className="primary-btn" onClick={handleSeasonDrop}>
            <Sparkles size={17} />
            <span>{ui.finishBtn(seasonHits.length)}</span>
          </button>
        </div>
      )}

      {stage === 'summary' && finalPerf && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            padding: '0.75rem 1rem',
            borderRadius: '12px',
            background: 'rgba(233, 168, 83, 0.1)',
            border: '1px solid rgba(233, 168, 83, 0.35)',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.35rem',
                color: 'var(--cream)',
              }}
            >
              {ui.dishReady(finalPerf.overallScore)}
            </div>
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
              {finalPerf.traits.map((tr) => (
                <span
                  key={tr}
                  style={{
                    fontSize: '0.75rem',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px',
                    background: 'rgba(233, 168, 83, 0.22)',
                    color: 'var(--amber-soft)',
                    fontWeight: 600,
                  }}
                >
                  ✦ {traitMap[tr] ?? tr}
                </span>
              ))}
            </div>
          </div>
          <button
            className="primary-btn"
            onClick={() => {
              soundEngine.playSoftClick();
              onFinishCooking(finalPerf);
            }}
          >
            <span>{ui.serveBtn}</span>
          </button>
        </div>
      )}
    </div>
  );
};
