import {
  CravingClue,
  DialogueLine,
  TastingTier,
} from '../types/game';

export interface GuestProfile {
  id: 'haru' | 'elena' | 'kenji';
  name: string;
  role: string;
  age: number;
  tagline: string;
  accentColor: string;
  nightFeatured: number;
  chapterTitle: string;
  nightSubtitle: string;
  grandmotherNote: string;
  soraReflections: Record<TastingTier, string>;
}

export const GUEST_PROFILES: Record<'haru' | 'elena' | 'kenji', GuestProfile> = {
  haru: {
    id: 'haru',
    name: 'Haru',
    role: 'Night-Shift Train Conductor',
    age: 34,
    tagline: 'Rides past his daughter’s station every night at 11:40 PM.',
    accentColor: '#7da4c9',
    nightFeatured: 1,
    chapterTitle: 'Night 1 · Rain on the Tracks',
    nightSubtitle: '9:15 PM · A brass lantern, a freshly wiped cedar counter, and the first bell.',
    grandmotherNote:
      '“Sora — never cook to impress a tired man. Leave a little blister on the scallion. Perfection makes lonely people feel like guests in their own lives.” — Mei',
    soraReflections: {
      transcendent:
        'For the first time in three years, I didn’t check the clock while simmering. When Haru’s shoulders dropped on the first spoonful, my own chest loosened too.',
      resonant:
        'He lingered over the empty bowl for ten full minutes. Maybe a good dish isn’t an argument — maybe it’s just an open chair.',
      comforting:
        'It wasn’t the boldest plate I’ve ever made, yet he left smiling softly. Grandmother’s old pot still remembers things my hands forgot.',
      mismatched:
        'I slipped back into old restaurant habits — fussing over presentation instead of listening to the silence between his sentences. Tomorrow, I’ll listen slower.',
    },
  },
  elena: {
    id: 'elena',
    name: 'Elena',
    role: 'Sleepless Urban Architect',
    age: 29,
    tagline: 'Sketches towers on diner napkins while her conscience keeps her awake.',
    accentColor: '#6fb7b7',
    nightFeatured: 2,
    chapterTitle: 'Night 2 · Blueprints in the Steam',
    nightSubtitle: '10:30 PM · Rolled vellum, cold rain on the awning, and a secret under the tracks.',
    grandmotherNote:
      '“When someone’s mind is tangled in fog, don’t smother them in heavy cream. Give them ginger, citrus, and a clean snap — remind them they are awake.” — Mei',
    soraReflections: {
      transcendent:
        'She folded her blueprint in half and sketched our alley lantern right on the margin. Hearing what’s planned for this corner scared me — yet somehow I feel ready.',
      resonant:
        'Something shifted in Elena’s eyes after the citrus hit. Even when people build concrete walls for a living, they still ache for one warm window.',
      comforting:
        'She drank every drop of broth and finally closed her sketchbook. Not everything has to be resolved in one midnight.',
      mismatched:
        'Heavy flavors made her even sleepier when she needed clarity to face a hard choice. Palate is really just another word for empathy.',
    },
  },
  kenji: {
    id: 'kenji',
    name: 'Old Man Kenji',
    role: 'Retired Coastal Jazz Trombonist',
    age: 68,
    tagline: 'Losing his hearing, terrified of forgetting the music he played with Mei.',
    accentColor: '#d9a45b',
    nightFeatured: 3,
    chapterTitle: 'Night 3 · The Unheard Melody',
    nightSubtitle: '11:50 PM · A silent brass case, the final train rumble, and a three-course encore.',
    grandmotherNote:
      '“Music doesn’t only live in the ears, Sora. It lives in warmth on the tongue, steam on the cheek, and the rhythm of two people breathing in the same room.” — Mei',
    soraReflections: {
      transcendent:
        'Kenji tapped four-four time on the cedar counter with tears in his eyes. I finally understand why Grandmother left me this seven-seat room instead of a grand kitchen.',
      resonant:
        'He called the broth an encore. My hands aren’t trying to outrun Chef Vance anymore — they’re finally cooking in my own time.',
      comforting:
        'He stayed until the 2:00 AM sweep, humming a melody I’d only ever heard Grandmother whistle while washing rice.',
      mismatched:
        'Even an imperfect encore meant something to him tonight, and watching him lean over the steam taught me how much patience this craft truly asks for.',
    },
  },
};

export const CRAVING_CLUES: CravingClue[] = [
  // Haru (Night 1)
  {
    id: 'haru-warmth',
    guestId: 'haru',
    quote: '“I eat standing up at the platform most nights... I forgot what a hot bowl feels like in both hands.”',
    hint: 'Craves deep WARMTH — something steaming and holding-hands steady.',
    favoredAxes: ['warmth'],
  },
  {
    id: 'haru-nostalgia',
    guestId: 'haru',
    quote: '“My dad used to blister the scallions a little too dark on purpose. Made the whole kitchen smell like home.”',
    hint: 'Loves NOSTALGIA & rustic "Smoky Edge" or home-style comfort over fussy perfection.',
    favoredAxes: ['nostalgia'],
    favoredTraits: ['Smoky Edge', 'Rustic Heart'],
    avoidAxes: ['craft'],
  },
  {
    id: 'haru-tenderness',
    guestId: 'haru',
    quote: '“My daughter turns seven next week... two hours away by express. Just something gentle, Chef.”',
    hint: 'Softens at TENDERNESS — slow-simmered, unhurried care.',
    favoredAxes: ['tenderness'],
    favoredTraits: ['Velvet Simmer'],
  },
  // Elena (Night 2)
  {
    id: 'elena-clarity',
    guestId: 'elena',
    quote: '“My head feels like wet cement. Three double espressos and everything is still blurry.”',
    hint: 'Needs CLARITY — clean broths, ginger, yuzu, or crisp herbs to clear the fog.',
    favoredAxes: ['clarity'],
    avoidAxes: ['nostalgia'],
  },
  {
    id: 'elena-spark',
    guestId: 'elena',
    quote: '“I have a studio pitch at nine AM... I need something with a clean bite that wakes up my nerve.”',
    hint: 'Craves SPARK — crisp texture, bright spice, or vibrant citrus.',
    favoredAxes: ['spark'],
    favoredTraits: ['Crisp Precision'],
  },
  {
    id: 'elena-craft',
    guestId: 'elena',
    quote: '“I respect lines that mean something. Nothing sloppy — just honest, deliberate structure.”',
    hint: 'Appreciates quiet CRAFT and precise knife work.',
    favoredAxes: ['craft'],
    favoredTraits: ['Crisp Precision', 'Balanced Finish'],
  },
  // Kenji (Night 3)
  {
    id: 'kenji-tenderness',
    guestId: 'kenji',
    quote: '“The brass notes are going fuzzy on me, kid. Give me warmth I can feel right in my ribs.”',
    hint: 'Seeks TENDERNESS and WARMTH that vibrate like a low jazz horn.',
    favoredAxes: ['tenderness', 'warmth'],
    favoredTraits: ['Velvet Simmer'],
  },
  {
    id: 'kenji-craft',
    guestId: 'kenji',
    quote: '“Your grandmother’s dashi had three movements — a clean opening, a deep middle, and a quiet echo.”',
    hint: 'Honors heirloom CRAFT — layered broth, shaved bonito, and thoughtful pacing.',
    favoredAxes: ['craft'],
    favoredTraits: ['Balanced Finish'],
  },
  {
    id: 'kenji-nostalgia',
    guestId: 'kenji',
    quote: '“Salt air, cedar smoke, and a midnight counter after the last set at the pier...”',
    hint: 'Moved by coastal NOSTALGIA and clear sea depth.',
    favoredAxes: ['nostalgia', 'clarity'],
  },
];

export function getNightIntroDialogue(
  night: number,
  storyFlags: Record<string, boolean>
): DialogueLine[] {
  if (night === 1) {
    return [
      {
        speaker: 'narrator',
        speakerName: 'Under the Elevated Tracks · 9:05 PM',
        text: 'Rain threads down the corrugated awning of Noren. Inside, seven cedar stools wait in amber silence beneath Grandmother Mei’s brass lantern.',
      },
      {
        speaker: 'sora',
        speakerName: 'Sora',
        mood: 'guarded',
        text: 'My wrists still twitch for a ticket printer that isn’t here. Three years of shouting “Yes, Chef!” — and now the loudest sound in my kitchen is a kettle coming to a whisper.',
      },
      {
        speaker: 'grandmother',
        speakerName: 'Note Taped Inside the Cupboard',
        text: '“Don’t light all four burners at once, Sora. Tonight, cook like you have nowhere else to be.”',
      },
      {
        speaker: 'narrator',
        speakerName: 'The Doorbell Chimes',
        text: 'The sliding wood door parts with a soft rattle. A man in a damp navy train conductor’s coat steps beneath the noren curtain, holding his cap neatly against his chest.',
      },
      {
        speaker: 'haru',
        speakerName: 'Haru',
        mood: 'guarded',
        text: 'Ah... sorry. Are you open? The sign looked freshly painted, so I wasn’t sure if old Mei-san was—',
      },
      {
        speaker: 'sora',
        speakerName: 'Sora',
        mood: 'soft',
        text: 'I’m Sora, her grandchild. Come in out of the rain — the stools are dry and the pot’s already warm.',
      },
      {
        speaker: 'haru',
        speakerName: 'Haru',
        mood: 'neutral',
        text: 'Thank you. I’m Haru. Honestly, whatever is quickest is fine. I eat standing up at the platform most nights... I forgot what a hot bowl feels like in both hands.',
        clueId: 'haru-warmth',
        choices: [
          {
            id: 'haru-sit-slow',
            text: '“No rush here tonight. Hang up your coat — let me pour you hot barley tea first.”',
            virtueGain: { key: 'presence', amount: 1 },
            bondDelta: 6,
            flagSet: 'haru_warm_welcome',
            responseLines: [
              {
                speaker: 'haru',
                speakerName: 'Haru',
                mood: 'soft',
                text: 'He hesitates, then exhales a small breath he seems to have been holding since his shift began. “Barley tea... yeah. That sounds really good.”',
              },
            ],
          },
          {
            id: 'haru-menu-pro',
            text: '“I can turn out a clean plate in six minutes flat. Tell me what flavor profile you prefer.”',
            virtueGain: { key: 'craft', amount: 1 },
            bondDelta: 2,
            responseLines: [
              {
                speaker: 'haru',
                speakerName: 'Haru',
                mood: 'guarded',
                text: 'He blinks, giving a polite little chuckle. “Whoa — you sound like a fancy downtown chef! Nothing too dressed up for me, please.”',
              },
            ],
          },
        ],
      },
      {
        speaker: 'haru',
        speakerName: 'Haru',
        mood: 'neutral',
        text: 'Funny thing... the rain smells like burnt wood tonight. My dad used to blister the scallions a little too dark on purpose. Made the whole kitchen smell like home.',
        clueId: 'haru-nostalgia',
      },
      {
        speaker: 'narrator',
        speakerName: 'A Quiet Pause',
        text: 'An express train rumbles overhead, vibrating the teacups in tiny concentric ripples. Haru glances automatically at his wristwatch — 11:40 is still two hours away.',
      },
      {
        speaker: 'haru',
        speakerName: 'Haru',
        mood: 'soft',
        text: 'My daughter turns seven next week... two hours away by express. I pass her station on the late run. Anyway — sorry to ramble. Just something gentle, Chef.',
        clueId: 'haru-tenderness',
      },
      {
        speaker: 'sora',
        speakerName: 'Sora',
        mood: 'warm',
        text: 'Got it, Haru. Keep your hands around that teacup — I’ll make something worth sitting down for.',
      },
    ];
  }

  if (night === 2) {
    const haruCallback = storyFlags.haru_bento_promise
      ? 'Earlier at 9:00 PM, Haru stopped by the window just to drop off two shiny autumn apples and tell you he practiced making rolled omelet for his daughter’s visit.'
      : 'Earlier at 9:00 PM, Haru gave you a quiet nod from beneath his umbrella on his way to the station — looking a little less hunched against the rain.';

    return [
      {
        speaker: 'narrator',
        speakerName: 'Under the Elevated Tracks · 10:25 PM',
        text: `${haruCallback} Now the street has hushed to a steady drizzle, and the brass lantern casts long amber streaks across the cedar counter.`,
      },
      {
        speaker: 'narrator',
        speakerName: 'The Doorbell Chimes',
        text: 'A woman in a tailored charcoal trench coat slips inside, clutching a cardboard blueprint tube like a shield. Raindrops gleam in her dark bob.',
      },
      {
        speaker: 'elena',
        speakerName: 'Elena',
        mood: 'guarded',
        text: 'Tell me you’re still serving. If I eat one more convenience-store triangle at my drafting desk, I’m going to start drawing staircases that lead into walls.',
      },
      {
        speaker: 'sora',
        speakerName: 'Sora',
        mood: 'warm',
        text: 'Kitchen’s open until two. Set the blueprints on the dry end of the counter — what kind of night has it been?',
      },
      {
        speaker: 'elena',
        speakerName: 'Elena',
        mood: 'neutral',
        text: 'I’m Elena. And right now? My head feels like wet cement. Three double espressos and everything is still blurry.',
        clueId: 'elena-clarity',
      },
      {
        speaker: 'narrator',
        speakerName: 'Glance at the Napkin',
        text: 'She uncaps a fine-liner pen and unconsciously sketches an overhead rail arch — then stops, noticing the exact shape of Noren’s wooden eaves above her.',
      },
      {
        speaker: 'elena',
        speakerName: 'Elena',
        mood: 'guarded',
        text: 'I have a studio pitch at nine AM... a huge waterfront redevelopment contract. I need something with a clean bite that wakes up my nerve.',
        clueId: 'elena-spark',
        choices: [
          {
            id: 'elena-notice-sketch',
            text: '“That arch you just drew... that’s our train trestle outside, isn’t it?”',
            virtueReq: { key: 'presence', min: 2 },
            virtueGain: { key: 'presence', amount: 1 },
            bondDelta: 8,
            flagSet: 'elena_noticed_trestle',
            responseLines: [
              {
                speaker: 'elena',
                speakerName: 'Elena',
                mood: 'surprised',
                text: 'Her pen freezes over the paper. For a heartbeat, her practiced composure cracks. “...Sharp eyes, Chef. Let’s just say I’m trying to figure out what deserves to stay standing.”',
              },
            ],
          },
          {
            id: 'elena-offer-clarity',
            text: '“Put the pen down for ten minutes. Let me build something bright enough to cut through the noise.”',
            virtueGain: { key: 'palate', amount: 1 },
            bondDelta: 5,
            responseLines: [
              {
                speaker: 'elena',
                speakerName: 'Elena',
                mood: 'soft',
                text: 'She lets out a dry, genuine laugh and clicks the cap back on. “Ten minutes without a ruler? Risky. Alright — surprise me.”',
              },
            ],
          },
        ],
      },
      {
        speaker: 'elena',
        speakerName: 'Elena',
        mood: 'neutral',
        text: 'One request, though: I respect lines that mean something. Nothing sloppy — just honest, deliberate structure.',
        clueId: 'elena-craft',
      },
      {
        speaker: 'sora',
        speakerName: 'Sora',
        mood: 'soft',
        text: 'Clean lines and honest heat. Give me a few minutes behind the flame, Elena.',
      },
    ];
  }

  // Night 3: Old Man Kenji
  const elenaNote = storyFlags.elena_confessed_plan
    ? 'Elena texted a photo of a revised sketch this afternoon — a curved glass courtyard wrapped carefully *around* Noren’s cedar roof.'
    : 'You still wonder about the blueprints Elena rolled up so hurriedly last night — yet tonight’s guest demands every ounce of your heart.';

  return [
    {
      speaker: 'narrator',
      speakerName: 'Under the Elevated Tracks · 11:45 PM',
      text: `${elenaNote} Just before midnight, the wooden door slides open slowly. Old Man Kenji takes his usual corner stool, placing a worn leather trombone case gently against his knee.`,
    },
    {
      speaker: 'kenji',
      speakerName: 'Old Man Kenji',
      mood: 'neutral',
      text: 'Hmph. Still smells like Mei’s dashi in here, kid. Though you’ve got your own rhythm with the knife now — lighter on the downbeat.',
    },
    {
      speaker: 'sora',
      speakerName: 'Sora',
      mood: 'warm',
      text: 'Evening, Kenji-san. You brought your horn tonight — did you play down at the pier?',
    },
    {
      speaker: 'kenji',
      speakerName: 'Old Man Kenji',
      mood: 'guarded',
      text: 'No. Packed it up for good this afternoon. The brass notes are going fuzzy on me, kid. Doctor says the high registers won’t come back. Give me warmth I can feel right in my ribs.',
      clueId: 'kenji-tenderness',
      choices: [
        {
          id: 'kenji-sit-close',
          text: '“Grandmother always said you played with your whole chest, not just your ears. Let me cook you a three-part set tonight.”',
          virtueGain: { key: 'presence', amount: 1 },
          bondDelta: 8,
          flagSet: 'kenji_promised_encore',
          responseLines: [
            {
              speaker: 'kenji',
              speakerName: 'Old Man Kenji',
              mood: 'soft',
              text: 'The corner of his weathered mouth lifts. “A three-part set, huh? Careful, Sora — Mei used to make grown horn players weep with a claypot.”',
            },
          ],
        },
        {
          id: 'kenji-listen-quiet',
          text: 'Pour hot roasted tea without a word and rest your hand gently near his sleeve.',
          virtueGain: { key: 'patience', amount: 1 },
          bondDelta: 7,
          responseLines: [
            {
              speaker: 'kenji',
              speakerName: 'Old Man Kenji',
              mood: 'soft',
              text: 'He wraps both scarred hands around the ceramic cup, letting the steam rise against his face. “...Thanks, kid. You’re growing into this counter.”',
            },
          ],
        },
      ],
    },
    {
      speaker: 'kenji',
      speakerName: 'Old Man Kenji',
      mood: 'soft',
      text: 'Your grandmother’s dashi had three movements — a clean opening, a deep middle, and a quiet echo. Salt air, cedar smoke, and a midnight counter after the last set at the pier...',
      clueId: 'kenji-craft',
    },
    {
      speaker: 'kenji',
      speakerName: 'Old Man Kenji',
      mood: 'neutral',
      text: 'Do you think you can still hear that coastal melody, Sora? Even if I can’t anymore?',
      clueId: 'kenji-nostalgia',
    },
    {
      speaker: 'sora',
      speakerName: 'Sora',
      mood: 'warm',
      text: 'Tonight, you won’t need ears to hear it, Kenji-san. First, let me compose a three-course Breakthrough Sequence — Starter, Heart, and Aftertaste — and then I’ll cook the centerpiece right in front of you.',
    },
  ];
}

export function getTastingDialogue(
  guestId: 'haru' | 'elena' | 'kenji',
  tier: TastingTier,
  dishTitle: string
): { lines: DialogueLine[]; flagSet?: string } {
  if (guestId === 'haru') {
    if (tier === 'transcendent' || tier === 'resonant') {
      return {
        flagSet: 'haru_bento_promise',
        lines: [
          {
            speaker: 'narrator',
            speakerName: 'The First Bite',
            text: `You set the steaming ${dishTitle} before Haru. He lifts the bowl with both hands, letting the warm aroma wash over his tired eyes.`,
          },
          {
            speaker: 'haru',
            speakerName: 'Haru',
            mood: 'moved',
            text: 'Oh... oh, wow. That first spoonful hit right behind my ribs. It doesn’t taste like a restaurant trying to show off — it tastes like someone waited up for me.',
          },
          {
            speaker: 'haru',
            speakerName: 'Haru',
            mood: 'warm',
            text: 'You know what? Next Sunday I have a whole afternoon with my daughter. Could you... maybe teach me something simple I can cook for her? Even if I scorch the edges a little?',
          },
          {
            speaker: 'sora',
            speakerName: 'Sora',
            mood: 'warm',
            text: 'Anytime, Haru. Honestly? The slightly scorched edges are the best part.',
          },
        ],
      };
    }
    if (tier === 'comforting') {
      return {
        lines: [
          {
            speaker: 'narrator',
            speakerName: 'The First Bite',
            text: `Haru pauses over the ${dishTitle}, taking a slow, appreciative bite as rain drums softly against the window.`,
          },
          {
            speaker: 'haru',
            speakerName: 'Haru',
            mood: 'soft',
            text: 'Mmm... warm and honest. My shoulders haven’t dropped like this all week. I think I’ll stop eating standing up on the platform.',
          },
          {
            speaker: 'sora',
            speakerName: 'Sora',
            mood: 'soft',
            text: 'Your stool’s here whenever the late train wraps up.',
          },
        ],
      };
    }
    return {
      lines: [
        {
          speaker: 'narrator',
          speakerName: 'The First Bite',
          text: `Haru admires the ${dishTitle} politely before taking a careful bite.`,
        },
        {
          speaker: 'haru',
          speakerName: 'Haru',
          mood: 'neutral',
          text: 'It’s really well-made, Chef — almost too polished for a guy in a wet uniform! Still, having a hot meal in a quiet room helps more than you know.',
        },
      ],
    };
  }

  if (guestId === 'elena') {
    if (tier === 'transcendent' || tier === 'resonant') {
      return {
        flagSet: 'elena_confessed_plan',
        lines: [
          {
            speaker: 'narrator',
            speakerName: 'The First Bite',
            text: `Steam rises sharply off the ${dishTitle}. Elena takes a bite — and her sharp, guarded gaze widens in genuine surprise.`,
          },
          {
            speaker: 'elena',
            speakerName: 'Elena',
            mood: 'surprised',
            text: 'Whoa... that hit like opening a window onto the ocean. My head just cleared for the first time in forty-eight hours.',
          },
          {
            speaker: 'elena',
            speakerName: 'Elena',
            mood: 'soft',
            text: 'Listen, Sora... I shouldn’t tell you this before tomorrow’s board meeting, but my firm’s proposal clears this whole corner beneath the tracks. Except—',
          },
          {
            speaker: 'elena',
            speakerName: 'Elena',
            mood: 'warm',
            text: 'She pulls out her pen and draws a protective arc around a tiny glowing square on the blueprint. “Good architecture doesn’t erase the hearth. I’m pitching a redesign at nine AM that builds *around* Noren.”',
          },
        ],
      };
    }
    if (tier === 'comforting') {
      return {
        lines: [
          {
            speaker: 'narrator',
            speakerName: 'The First Bite',
            text: `Elena exhales softly as she tastes the ${dishTitle}, rolling her aching shoulders back.`,
          },
          {
            speaker: 'elena',
            speakerName: 'Elena',
            mood: 'soft',
            text: 'Steady, thoughtful, no wasted motion. You know, corners like this are rare in this city... I’m glad I stepped under your lantern tonight.',
          },
        ],
      };
    }
    return {
      lines: [
        {
          speaker: 'narrator',
          speakerName: 'The First Bite',
          text: `Elena eats quietly, her eyes drifting back toward her rolled blueprints.`,
        },
        {
          speaker: 'elena',
          speakerName: 'Elena',
          mood: 'neutral',
          text: 'A little heavier than I expected for midnight, though it’s undeniably warm. Thanks for keeping the flame lit, Sora.',
        },
      ],
    };
  }

  // Kenji (Night 3 Finale)
  if (tier === 'transcendent' || tier === 'resonant') {
    return {
      flagSet: 'kenji_heard_encore',
      lines: [
        {
          speaker: 'narrator',
          speakerName: 'The Encore',
          text: `Following your three-course sequence, you place the steaming ${dishTitle} before Kenji. He closes his eyes as cedar aroma and coastal warmth wrap around the counter.`,
        },
        {
          speaker: 'kenji',
          speakerName: 'Old Man Kenji',
          mood: 'moved',
          text: 'Heh... damn you, kid. Look what you did. Clear opening... deep harbor heart... and that lingering warmth right at the end.',
        },
        {
          speaker: 'narrator',
          speakerName: 'Four-Four Time',
          text: 'Slowly, Kenji’s fingers begin tapping a gentle swing rhythm on the worn cedar bar. A tear slips quietly down into his beard — not grief, but recognition.',
        },
        {
          speaker: 'kenji',
          speakerName: 'Old Man Kenji',
          mood: 'warm',
          text: 'I can feel the whole band right here in my chest, Sora. Mei wasn’t wrong about you. You didn’t copy her song — you wrote the next verse.',
        },
      ],
    };
  }

  return {
    flagSet: 'kenji_gentle_peace',
    lines: [
      {
        speaker: 'narrator',
        speakerName: 'The Encore',
        text: `Kenji leans over the ${dishTitle}, breathing deeply of the rising steam before taking a slow, unhurried spoonful.`,
      },
      {
        speaker: 'kenji',
        speakerName: 'Old Man Kenji',
        mood: 'soft',
        text: 'Warm right down to the marrow. Even when the high notes fade, a good kitchen never forgets how to keep time. Thank you, Sora.',
      },
    ],
  };
}
