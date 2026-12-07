import {
  CravingClue,
  DialogueLine,
  Language,
  TastingTier,
} from '../types/game';
import {
  CRAVING_CLUES,
  GUEST_PROFILES,
  GuestProfile,
  getNightIntroDialogue,
  getTastingDialogue,
} from '../data/story';

const GUEST_PROFILES_KO: Record<'haru' | 'elena' | 'kenji', GuestProfile> = {
  haru: {
    ...GUEST_PROFILES.haru,
    name: '하루',
    role: '심야 열차 기관사',
    tagline: '매일 밤 11시 40분, 딸이 사는 역을 지나치며 운행합니다.',
    chapterTitle: '제1일차 · 철길 위의 빗소리',
    nightSubtitle: '밤 9시 15분 · 황동 등불, 갓 닦은 삼나무 카운터, 그리고 첫 번째 문종 소리.',
    grandmotherNote:
      '“소라야 — 지친 사람에게 잘 보이려고 요리하지 마라. 대파 끝을 조금 태워도 괜찮단다. 너무 완벽한 접시는 외로운 사람을 자기 삶 속에서도 손님처럼 느끼게 하거든.” — 메이',
    soraReflections: {
      transcendent:
        '3년 만에 처음으로 국물을 졸이며 시계를 보지 않았다. 첫 숟가락을 뜬 하루 씨의 어깨가 스르르 내려앉았을 때, 내 가슴 한쪽도 함께 풀렸다.',
      resonant:
        '그는 빈 그릇을 앞에 두고도 십 분이나 더 앉아 있었다. 좋은 요리란 누군가를 설득하는 말이 아니라, 그저 비워 둔 의자 하나일지도 모른다.',
      comforting:
        '지금껏 만든 요리 중 가장 화려하진 않았지만, 그는 잔잔한 미소를 남기고 돌아갔다. 할머니의 오래된 냄비는 내 손이 잊었던 온도를 아직 기억하고 있다.',
      mismatched:
        '또 예전 레스토랑 습관이 나와 버렸다. 그의 문장 사이 침묵을 듣기보다 담음새에만 신경을 썼다. 내일은 조금 더 천천히 귀 기울여야지.',
    },
  },
  elena: {
    ...GUEST_PROFILES.elena,
    name: '엘레나',
    role: '잠 못 이루는 도시 건축가',
    tagline: '식당 냅킨 위에 빌딩을 스케치하지만, 양심이 그녀를 잠들지 못하게 합니다.',
    chapterTitle: '제2일차 · 김 서린 설계도',
    nightSubtitle: '밤 10시 30분 · 돌돌 만 트레이싱지, 처마를 두드리는 찬비, 그리고 철길 아래의 비밀.',
    grandmotherNote:
      '“머릿속이 안개로 엉킨 사람에게는 무거운 크림을 덮어 주지 마라. 생강과 유자, 아삭한 식감을 건네렴 — 아직 깨어 있다는 감각을 되찾아 주는 거야.” — 메이',
    soraReflections: {
      transcendent:
        '그녀는 설계도를 반으로 접어 여백에 우리 골목의 등불을 그려 넣었다. 이 모퉁이에 닥칠 계획이 두렵긴 하지만, 이상하게도 이제 맞설 수 있을 것 같다.',
      resonant:
        '유자 향이 퍼진 순간 엘레나의 눈빛이 달라졌다. 콘크리트 벽을 설계하며 살아가는 사람도 결국 따뜻한 창문 하나를 그리워한다.',
      comforting:
        '그녀는 국물 한 방울 남기지 않고 마신 뒤 비로소 스케치북을 덮었다. 모든 고민이 한밤중에 단번에 풀릴 필요는 없다.',
      mismatched:
        '무거운 결정을 앞두고 맑은 기운이 필요했던 손님에게 너무 묵직한 맛을 내어 드렸다. 미각이란 결국 타인의 마음을 읽는 공감의 다른 이름이다.',
    },
  },
  kenji: {
    ...GUEST_PROFILES.kenji,
    name: '겐지 어르신',
    role: '은퇴한 바닷가 재즈 트롬본 연주자',
    tagline: '청력이 서서히 흐려지며, 메이 할머니와 함께 연주하던 선율을 잊을까 두려워합니다.',
    chapterTitle: '제3일차 · 들리지 않는 선율',
    nightSubtitle: '밤 11시 50분 · 침묵하는 낡은 악기 가방, 막차의 울림, 그리고 3코스 앙코르.',
    grandmotherNote:
      '“음악은 귀에만 머무는 게 아니란다, 소라야. 혀끝의 온기, 뺨에 스치는 김, 그리고 같은 방에서 숨 쉬는 두 사람의 박자 속에도 살아 있지.” — 메이',
    soraReflections: {
      transcendent:
        '겐지 어르신이 눈물을 글썽이며 삼나무 카운터 위에 4분의 4박자를 두드렸다. 할머니가 거대한 주방 대신 이 일곱 자리의 방을 내게 남긴 이유를 이제야 알겠다.',
      resonant:
        '어르신은 그 국물을 앙코르라 불렀다. 내 손은 이제 더 이상 반스 셰프를 따라잡으려 달리지 않는다 — 비로소 나만의 박자로 요리하고 있다.',
      comforting:
        '새벽 2시 마감을 치울 때까지 자리에 남아, 예전 할머니가 쌀을 씻으며 흥얼거리던 멜로디를 나지막이 읊조리셨다.',
      mismatched:
        '완벽한 앙코르는 아니었어도 오늘 밤 어르신께 작은 온기가 닿았다. 김 위로 몸을 숙이는 모습을 보며 이 일이 얼마나 깊은 인내를 품는지 배웠다.',
    },
  },
};

const CLUES_KO: Record<string, { quote: string; hint: string }> = {
  'haru-warmth': {
    quote: '“대부분 승강장에 서서 대충 때우거든요... 두 손으로 뜨거운 그릇을 감싸 쥔 게 언제였는지 잊었어요.”',
    hint: '깊은 [온기]를 원합니다 — 두 손을 녹여 주는 뜨끈하고 든든한 한 그릇.',
  },
  'haru-nostalgia': {
    quote: '“아버지가 일부러 대파 끝을 조금 거뭇하게 태우시곤 했어요. 그러면 온 부엌에 집 냄새가 퍼졌거든요.”',
    hint: '격식 있는 [기예]보다 [향수]와 투박한 집밥의 매력("은은한 불향", "투박한 정감")을 좋아합니다.',
  },
  'haru-tenderness': {
    quote: '“다음 주면 딸아이가 일곱 살이 돼요... 급행으로 두 시간 거리죠. 그저 부드러운 걸로 부탁합니다, 셰프님.”',
    hint: '[부드러움]에 마음이 열립니다 — 서두르지 않고 뭉근히 끓여낸 다정한 맛.',
  },
  'elena-clarity': {
    quote: '“머릿속이 젖은 시멘트처럼 무거워요. 에스프레소 더블을 세 잔이나 마셨는데도 여전히 뿌옇네요.”',
    hint: '[맑음]이 필요합니다 — 안개를 걷어내는 맑은 육수, 생강, 유자, 산뜻한 향.',
  },
  'elena-spark': {
    quote: '“내일 아침 아홉 시에 스튜디오 발표가 있어요... 제 담력을 깨워 줄 깔끔한 한 방이 필요해요.”',
    hint: '[생기]를 원합니다 — 경쾌한 식감, 산뜻한 알싸함, 활력을 깨우는 감귤향.',
  },
  'elena-craft': {
    quote: '“저는 의미 있는 선을 존중해요. 흐트러진 건 싫고, 정직하고 단정한 구조가 좋아요.”',
    hint: '절제된 [기예]와 정교한 칼질("정교한 손결", "완벽한 마무리")을 높이 삽니다.',
  },
  'kenji-tenderness': {
    quote: '“금관 소리가 점점 흐려지더군, 꼬마야. 갈비뼈 안쪽까지 울리는 따뜻한 걸 좀 다오.”',
    hint: '낮은 재즈 나팔처럼 가슴을 울리는 [부드러움]과 [온기]를 찾습니다.',
  },
  'kenji-craft': {
    quote: '“네 할머니의 다시에는 세 악장이 있었지 — 맑은 도입, 깊은 중심, 그리고 조용한 여운.”',
    hint: '대를 잇는 [기예]를 기립니다 — 깊은 육수, 가쓰오부시, 조화로운 마무리.',
  },
  'kenji-nostalgia': {
    quote: '“바닷바람 냄새, 삼나무 연기, 부두 마지막 공연이 끝난 뒤 찾던 자정의 카운터...”',
    hint: '바닷가의 [향수]와 맑은 바다 내음([맑음])에 깊이 흔들립니다.',
  },
};

export function getLocalizedGuestProfile(
  id: 'haru' | 'elena' | 'kenji',
  lang: Language
): GuestProfile {
  return lang === 'ko' ? GUEST_PROFILES_KO[id] : GUEST_PROFILES[id];
}

export function getLocalizedClues(lang: Language): CravingClue[] {
  if (lang === 'en') return CRAVING_CLUES;
  return CRAVING_CLUES.map((c) => ({
    ...c,
    quote: CLUES_KO[c.id]?.quote ?? c.quote,
    hint: CLUES_KO[c.id]?.hint ?? c.hint,
  }));
}

export function getLocalizedNightIntroDialogue(
  night: number,
  storyFlags: Record<string, boolean>,
  lang: Language
): DialogueLine[] {
  if (lang === 'en') return getNightIntroDialogue(night, storyFlags);

  if (night === 1) {
    return [
      {
        speaker: 'narrator',
        speakerName: '고가 철길 아래 · 밤 9시 5분',
        text: '노렌의 양철 차양을 타고 빗줄기가 흘러내린다. 안쪽에서는 메이 할머니의 황동 등불 아래 일곱 개의 삼나무 의자가 호박빛 고요 속에서 손님을 기다리고 있다.',
      },
      {
        speaker: 'sora',
        speakerName: '소라',
        mood: 'guarded',
        text: '손목이 아직도 없는 주문 프린터를 향해 움찔거린다. 3년 동안 “예, 셰프!”만 외치던 주방을 떠나왔더니, 지금 이 부엌에서 가장 큰 소리는 주전자가 조용히 끓는 숨결뿐이다.',
      },
      {
        speaker: 'grandmother',
        speakerName: '찬장 안쪽에 붙은 쪽지',
        text: '“소라야, 화구 네 개를 한꺼번에 켜지 마라. 오늘 밤은 다른 어디에도 갈 곳이 없는 사람처럼 천천히 요리하렴.”',
      },
      {
        speaker: 'narrator',
        speakerName: '문종이 울린다',
        text: '나무 미닫이문이 부드럽게 열리며 비에 젖은 감색 기관사 제복을 입은 남자가 노렌 천을 걷고 들어선다. 그는 모자를 가슴 앞에 단정히 안고 있다.',
      },
      {
        speaker: 'haru',
        speakerName: '하루',
        mood: 'guarded',
        text: '아... 실례합니다. 영업하시나요? 간판 페인트가 새로 칠해져 있길래 메이 어르신께서 아직 계신가 해서—',
      },
      {
        speaker: 'sora',
        speakerName: '소라',
        mood: 'soft',
        text: '할머니 손주 소라라고 합니다. 비 맞지 마시고 어서 들어오세요 — 자리는 보송하고 육수도 막 데워 뒀어요.',
      },
      {
        speaker: 'haru',
        speakerName: '하루',
        mood: 'neutral',
        text: '감사합니다, 하루라고 해요. 솔직히 제일 빨리 나오는 걸로 괜찮습니다. 대부분 승강장에 서서 대충 때우거든요... 두 손으로 뜨거운 그릇을 감싸 쥔 게 언제였는지 잊었어요.',
        clueId: 'haru-warmth',
        choices: [
          {
            id: 'haru-sit-slow',
            text: '“오늘 밤엔 서두르실 필요 없어요. 외투 거시고, 먼저 따뜻한 보리차부터 한 잔 드세요.”',
            virtueGain: { key: 'presence', amount: 1 },
            bondDelta: 6,
            flagSet: 'haru_warm_welcome',
            responseLines: [
              {
                speaker: 'haru',
                speakerName: '하루',
                mood: 'soft',
                text: '그는 잠시 망설이다가, 근무를 시작할 때부터 참고 있던 듯한 작은 숨을 길게 내쉰다. “보리차... 네. 그거 정말 좋겠네요.”',
              },
            ],
          },
          {
            id: 'haru-menu-pro',
            text: '“6분 안에 깔끔하게 한 접시 내어드릴 수 있습니다. 선호하시는 풍미 방향을 말씀해 주세요.”',
            virtueGain: { key: 'craft', amount: 1 },
            bondDelta: 2,
            responseLines: [
              {
                speaker: 'haru',
                speakerName: '하루',
                mood: 'guarded',
                text: '그가 눈을 깜빡이며 멋쩍게 웃는다. “와 — 시내 고급 레스토랑 셰프님 같으시네요! 전 너무 차려입은 요리 말고 편한 게 좋아요.”',
              },
            ],
          },
        ],
      },
      {
        speaker: 'haru',
        speakerName: '하루',
        mood: 'neutral',
        text: '신기하네요... 오늘 밤 비 냄새에서 장작 탄 향이 나요. 아버지가 일부러 대파 끝을 조금 거뭇하게 태우시곤 했어요. 그러면 온 부엌에 집 냄새가 퍼졌거든요.',
        clueId: 'haru-nostalgia',
      },
      {
        speaker: 'narrator',
        speakerName: '잠시 흐르는 정적',
        text: '머리 위로 급행열차가 지나가며 찻잔 수면에 자잘한 동심원이 번진다. 하루는 무의식중에 손목시계를 내려다본다 — 11시 40분까지는 아직 두 시간이 남았다.',
      },
      {
        speaker: 'haru',
        speakerName: '하루',
        mood: 'soft',
        text: '다음 주면 딸아이가 일곱 살이 돼요... 급행으로 두 시간 거리죠. 심야 운행 때마다 그 아이 역을 지나쳐요. 아, 괜히 넋두리를 했네요. 그저 부드러운 걸로 부탁합니다, 셰프님.',
        clueId: 'haru-tenderness',
      },
      {
        speaker: 'sora',
        speakerName: '소라',
        mood: 'warm',
        text: '알겠습니다, 하루 씨. 두 손으로 찻잔 감싸고 편히 계세요 — 자리에 앉아 먹을 만한 한 그릇 만들어 드릴게요.',
      },
    ];
  }

  if (night === 2) {
    const haruCallback = storyFlags.haru_bento_promise
      ? '조금 전 밤 9시, 하루 씨가 창가에 들러 반짝이는 가을 사과 두 알을 건네며 딸 방문을 위해 달걀말이 연습을 했다고 수줍게 웃고 갔다.'
      : '조금 전 밤 9시, 역으로 향하던 하루 씨가 우산 아래에서 조용히 고개를 끄덕이며 인사했다 — 어젯밤보다 어깨가 한결 덜 웅크러들어 있었다.';

    return [
      {
        speaker: 'narrator',
        speakerName: '고가 철길 아래 · 밤 10시 25분',
        text: `${haruCallback} 어느새 거리는 잔잔한 가랑비로 가라앉았고, 황동 등불이 삼나무 카운터 위로 긴 호박빛 그림자를 드리운다.`,
      },
      {
        speaker: 'narrator',
        speakerName: '문종이 울린다',
        text: '차콜빛 트렌치코트를 입은 여성이 종이 설계도 통을 방패처럼 끌어안은 채 미끄러지듯 들어선다. 짧은 검은 머리칼 끝에 빗방울이 반짝인다.',
      },
      {
        speaker: 'elena',
        speakerName: '엘레나',
        mood: 'guarded',
        text: '아직 주문 되죠? 제도판 앞에서 편의점 삼각김밥을 한 번만 더 먹었다간 벽으로 이어지는 계단을 그려 버릴 것 같거든요.',
      },
      {
        speaker: 'sora',
        speakerName: '소라',
        mood: 'warm',
        text: '새벽 두 시까지 열려 있어요. 설계도는 카운터 마른 쪽에 올려 두세요 — 오늘 밤은 어떤 하루였나요?',
      },
      {
        speaker: 'elena',
        speakerName: '엘레나',
        mood: 'neutral',
        text: '엘레나예요. 지금 기분요? 머릿속이 젖은 시멘트처럼 무거워요. 에스프레소 더블을 세 잔이나 마셨는데도 여전히 뿌옇네요.',
        clueId: 'elena-clarity',
      },
      {
        speaker: 'narrator',
        speakerName: '냅킨 위의 스케치',
        text: '그녀는 세필 펜 뚜껑을 열어 무심코 고가 철교 아치를 스케치하다가 — 문득 머리 위 노렌의 낡은 나무 처마 선을 보고 손을 멈춘다.',
      },
      {
        speaker: 'elena',
        speakerName: '엘레나',
        mood: 'guarded',
        text: '내일 아침 아홉 시에 스튜디오 발표가 있어요... 대형 해안 재개발 프로젝트죠. 제 담력을 깨워 줄 깔끔한 한 방이 필요해요.',
        clueId: 'elena-spark',
        choices: [
          {
            id: 'elena-notice-sketch',
            text: '“방금 그리신 그 아치... 우리 가게 밖 철길 교각 아닌가요?”',
            virtueReq: { key: 'presence', min: 2 },
            virtueGain: { key: 'presence', amount: 1 },
            bondDelta: 8,
            flagSet: 'elena_noticed_trestle',
            responseLines: [
              {
                speaker: 'elena',
                speakerName: '엘레나',
                mood: 'surprised',
                text: '종이 위 펜끝이 그대로 얼어붙는다. 한 박자 동안 단단하던 표정에 미세한 금이 간다. “...눈이 매섭네요, 셰프님. 그냥... 무엇을 남기고 지켜야 할지 고민 중이라고 해 두죠.”',
              },
            ],
          },
          {
            id: 'elena-offer-clarity',
            text: '“10분만 펜 내려놓으세요. 머릿속 소음을 말끔히 씻어 낼 선명한 한 그릇 만들어 드릴게요.”',
            virtueGain: { key: 'palate', amount: 1 },
            bondDelta: 5,
            responseLines: [
              {
                speaker: 'elena',
                speakerName: '엘레나',
                mood: 'soft',
                text: '그녀가 건조하지만 진심이 담긴 웃음을 터뜨리며 펜 뚜껑을 딸깍 닫는다. “자도 없이 10분이라니 위험한데요. 좋아요 — 놀라게 해 보세요.”',
              },
            ],
          },
        ],
      },
      {
        speaker: 'elena',
        speakerName: '엘레나',
        mood: 'neutral',
        text: '단 하나만 부탁할게요. 저는 의미 있는 선을 존중해요. 흐트러진 건 싫고, 정직하고 단정한 구조가 좋아요.',
        clueId: 'elena-craft',
      },
      {
        speaker: 'sora',
        speakerName: '소라',
        mood: 'soft',
        text: '깨끗한 선과 정직한 불길. 잠깐만 기다려 주세요, 엘레나 씨.',
      },
    ];
  }

  const elenaNote = storyFlags.elena_confessed_plan
    ? '오늘 오후 엘레나에게서 수정 스케치 사진이 도착했다 — 노렌의 삼나무 지붕을 조심스레 감싸 안은 곡선 유리 정원이 그려져 있었다.'
    : '어젯밤 엘레나가 황급히 말아 쥔 설계도가 여전히 마음에 걸리지만 — 오늘 밤 자리에 앉은 손님에게는 온 마음을 쏟아야 한다.';

  return [
    {
      speaker: 'narrator',
      speakerName: '고가 철길 아래 · 밤 11시 45분',
      text: `${elenaNote} 자정 무렵, 나무 문이 천천히 열린다. 겐지 어르신이 늘 앉던 구석 자리에 앉아 낡은 가죽 트롬본 가방을 무릎 옆에 조심스레 내려놓는다.`,
    },
    {
      speaker: 'kenji',
      speakerName: '겐지 어르신',
      mood: 'neutral',
      text: '흥. 여전히 메이 녀석 다시 냄새가 나는군, 꼬마야. 그래도 칼질 박자는 네 리듬이 생겼어 — 첫 박이 한결 부드러워졌더군.',
    },
    {
      speaker: 'sora',
      speakerName: '소라',
      mood: 'warm',
      text: '어서 오세요, 겐지 어르신. 오늘 악기를 들고 오셨네요 — 부두에서 연주하고 오신 길이에요?',
    },
    {
      speaker: 'kenji',
      speakerName: '겐지 어르신',
      mood: 'guarded',
      text: '아니. 오늘 오후에 아예 접어 넣었다. 금관 소리가 점점 흐려지더군, 꼬마야. 의사가 고음역은 이제 안 돌아온대. 갈비뼈 안쪽까지 울리는 따뜻한 걸 좀 다오.',
      clueId: 'kenji-tenderness',
      choices: [
        {
          id: 'kenji-sit-close',
          text: '“할머니가 늘 그러셨어요. 어르신은 귀가 아니라 가슴 전체로 연주하신다고. 오늘 밤 3악장 세트로 대접할게요.”',
          virtueGain: { key: 'presence', amount: 1 },
          bondDelta: 8,
          flagSet: 'kenji_promised_encore',
          responseLines: [
            {
              speaker: 'kenji',
              speakerName: '겐지 어르신',
              mood: 'soft',
              text: '주름진 입가가 슬며시 올라간다. “3악장 세트라니? 조심해라, 소라 — 메이는 뚝배기 하나로 건장한 관악 주자들도 울려 버렸거든.”',
            },
          ],
        },
        {
          id: 'kenji-listen-quiet',
          text: '아무 말 없이 뜨거운 볶은 차를 따라 드리고, 어르신의 소매 옆에 가만히 손을 얹는다.',
          virtueGain: { key: 'patience', amount: 1 },
          bondDelta: 7,
          responseLines: [
            {
              speaker: 'kenji',
              speakerName: '겐지 어르신',
              mood: 'soft',
              text: '그는 흉터 진 두 손으로 도자기 잔을 감싸 쥐고 얼굴 위로 피어오르는 김을 맞는다. “...고맙다, 꼬마야. 이 카운터가 제법 네 자리 같아졌어.”',
            },
          ],
        },
      ],
    },
    {
      speaker: 'kenji',
      speakerName: '겐지 어르신',
      mood: 'soft',
      text: '네 할머니의 다시에는 세 악장이 있었지 — 맑은 도입, 깊은 중심, 그리고 조용한 여운. 바닷바람 냄새, 삼나무 연기, 부두 마지막 공연이 끝난 뒤 찾던 자정의 카운터...',
      clueId: 'kenji-craft',
    },
    {
      speaker: 'kenji',
      speakerName: '겐지 어르신',
      mood: 'neutral',
      text: '내가 못 듣게 되더라도... 소라야, 넌 아직 그 바닷가 선율을 들을 수 있겠니?',
      clueId: 'kenji-nostalgia',
    },
    {
      speaker: 'sora',
      speakerName: '소라',
      mood: 'warm',
      text: '오늘 밤에는 귀로 듣지 않으셔도 돼요, 어르신. 먼저 전채·중심·여운의 3코스 돌파 시퀀스를 짠 다음, 중심 요리를 바로 앞에서 끓여 올릴게요.',
    },
  ];
}

export function getLocalizedTastingDialogue(
  guestId: 'haru' | 'elena' | 'kenji',
  tier: TastingTier,
  dishTitle: string,
  lang: Language
): { lines: DialogueLine[]; flagSet?: string } {
  if (lang === 'en') return getTastingDialogue(guestId, tier, dishTitle);

  if (guestId === 'haru') {
    if (tier === 'transcendent' || tier === 'resonant') {
      return {
        flagSet: 'haru_bento_promise',
        lines: [
          {
            speaker: 'narrator',
            speakerName: '첫 한입',
            text: `김이 모락모락 오르는 「${dishTitle}」을(를) 하루 앞에 놓아드린다. 그는 두 손으로 그릇을 감싸 쥐고, 따뜻한 향이 지친 눈가를 적시도록 가만히 숨을 들이켠다.`,
          },
          {
            speaker: 'haru',
            speakerName: '하루',
            mood: 'moved',
            text: '아... 세상에. 첫 숟가락이 가슴 안쪽까지 확 밀려 들어오네요. 뽐내려는 식당 음식이 아니라... 누가 밤늦게까지 나를 기다려 준 맛이에요.',
          },
          {
            speaker: 'haru',
            speakerName: '하루',
            mood: 'warm',
            text: '저기요, 다음 주 일요일에 딸아이랑 온종일 같이 있기로 했거든요. 혹시... 제가 직접 해 줄 수 있는 간단한 요리 하나만 알려 주실 수 있을까요? 끝을 조금 태우더라도요.',
          },
          {
            speaker: 'sora',
            speakerName: '소라',
            mood: 'warm',
            text: '언제든 오세요, 하루 씨. 솔직히 말씀드리면요? 살짝 그을린 가장자리가 제일 맛있거든요.',
          },
        ],
      };
    }
    if (tier === 'comforting') {
      return {
        lines: [
          {
            speaker: 'narrator',
            speakerName: '첫 한입',
            text: `빗방울이 창문을 두드리는 가운데 하루는 「${dishTitle}」을(를) 천천히, 음미하듯 한 숟가락 뜬다.`,
          },
          {
            speaker: 'haru',
            speakerName: '하루',
            mood: 'soft',
            text: '음... 따뜻하고 정직한 맛이네요. 이번 주 들어 어깨에 힘이 이렇게 빠진 건 처음이에요. 이젠 승강장에 서서 밥 먹는 습관 좀 고쳐야겠어요.',
          },
          {
            speaker: 'sora',
            speakerName: '소라',
            mood: 'soft',
            text: '막차 운행 끝나면 언제든 이 자리는 비워 둘게요.',
          },
        ],
      };
    }
    return {
      lines: [
        {
          speaker: 'narrator',
          speakerName: '첫 한입',
          text: `하루는 「${dishTitle}」의 단정한 모양새를 잠시 바라보다 조심스럽게 한 입 맛본다.`,
        },
        {
          speaker: 'haru',
          speakerName: '하루',
          mood: 'neutral',
          text: '정말 솜씨가 대단하시네요 — 비 젖은 제복 차림으로 먹기엔 조금 황송할 정도예요! 그래도 조용한 방에서 뜨거운 한 끼를 먹으니 훨씬 낫습니다.',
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
            speakerName: '첫 한입',
            text: `「${dishTitle}」에서 산뜻한 김이 피어오른다. 한 입 맛본 엘레나의 날카롭고 경계 어린 눈동자가 진심으로 커진다.`,
          },
          {
            speaker: 'elena',
            speakerName: '엘레나',
            mood: 'surprised',
            text: '어머... 바다를 향해 창문을 활짝 연 것 같은 기분이에요. 48시간 만에 처음으로 머릿속이 맑아졌어요.',
          },
          {
            speaker: 'elena',
            speakerName: '엘레나',
            mood: 'soft',
            text: '있잖아요, 소라 씨... 내일 이사회 전에 말하면 안 되는 건데, 우리 회사 기획안은 철길 아래 이 모퉁이를 전부 밀어 버리는 계획이에요. 그런데—',
          },
          {
            speaker: 'elena',
            speakerName: '엘레나',
            mood: 'warm',
            text: '그녀는 펜을 꺼내 설계도 위 작은 빛나는 사각형 둘레에 보호하듯 둥근 호를 그려 넣는다. “좋은 건축은 아궁이를 지우지 않아요. 아침 아홉 시 회의에서 노렌을 감싸고 짓는 수정안을 낼 거예요.”',
          },
        ],
      };
    }
    if (tier === 'comforting') {
      return {
        lines: [
          {
            speaker: 'narrator',
            speakerName: '첫 한입',
            text: `엘레나는 「${dishTitle}」을(를) 맛보며 조용히 숨을 내쉬고, 뻐근한 어깨를 천천히 돌린다.`,
          },
          {
            speaker: 'elena',
            speakerName: '엘레나',
            mood: 'soft',
            text: '차분하고 군더더기 없는 맛이네요. 이 도시에 이런 모퉁이는 정말 귀해요... 오늘 밤 등불 아래로 들어오길 잘했어요.',
          },
        ],
      };
    }
    return {
      lines: [
        {
          speaker: 'narrator',
          speakerName: '첫 한입',
          text: `엘레나는 조용히 식사하며 다시 시선을 돌돌 만 설계도 쪽으로 옮긴다.`,
        },
        {
          speaker: 'elena',
          speakerName: '엘레나',
          mood: 'neutral',
          text: '자정에 먹기엔 생각보다 조금 묵직하지만, 분명 따뜻한 한 그릇이네요. 늦은 밤까지 불을 지켜 줘서 고마워요, 소라 씨.',
        },
      ],
    };
  }

  if (tier === 'transcendent' || tier === 'resonant') {
    return {
      flagSet: 'kenji_heard_encore',
      lines: [
        {
          speaker: 'narrator',
          speakerName: '앙코르',
          text: `세 악장의 흐름을 이어받아 김이 피어오르는 「${dishTitle}」을(를) 겐지 어르신 앞에 올린다. 어르신은 눈을 감고 삼나무 향과 바닷가 온기가 카운터를 감싸는 것을 느낀다.`,
        },
        {
          speaker: 'kenji',
          speakerName: '겐지 어르신',
          mood: 'moved',
          text: '허... 이 녀석 보게. 맑은 도입... 깊은 항구의 중심... 그리고 끝에 가늘게 남는 이 온기까지.',
        },
        {
          speaker: 'narrator',
          speakerName: '4분의 4박자',
          text: '천천히 겐지 어르신의 손가락이 낡은 삼나무 바 위로 부드러운 스윙 박자를 두드리기 시작한다. 눈물 한 방울이 수염 위로 조용히 스며든다 — 슬픔이 아닌, 알아봄의 눈물이었다.',
        },
        {
          speaker: 'kenji',
          speakerName: '겐지 어르신',
          mood: 'warm',
          text: '밴드 전체가 내 가슴 한가운데서 울리고 있어, 소라야. 메이가 너를 잘못 보지 않았구나. 넌 할머니 노래를 베낀 게 아니라 — 다음 절을 써 내려간 거야.',
        },
      ],
    };
  }

  return {
    flagSet: 'kenji_gentle_peace',
    lines: [
      {
        speaker: 'narrator',
        speakerName: '앙코르',
        text: `겐지 어르신은 「${dishTitle}」 위로 몸을 숙여 김을 깊이 들이마신 뒤 천천히 한 숟가락을 뜬다.`,
      },
      {
        speaker: 'kenji',
        speakerName: '겐지 어르신',
        mood: 'soft',
        text: '속 깊은 곳까지 따뜻하구나. 고음이 희미해져도 좋은 주방은 결코 박자를 잊지 않는 법이지. 고맙다, 소라야.',
      },
    ],
  };
}

export function getEpilogueFateText(
  id: 'haru' | 'elena' | 'kenji',
  storyFlags: Record<string, boolean>,
  lang: Language
): string {
  if (lang === 'ko') {
    if (id === 'haru') {
      return storyFlags.haru_bento_promise
        ? '하루는 딸의 생일 방문을 위해 달걀말이와 구운 대파 요리를 연습했고 — 이제 매주 금요일 밤이면 2번 의자의 단골이 되었습니다.'
        : '하루는 더 이상 승강장에 서서 끼니를 때우지 않습니다. 11시 40분 급행열차가 머리 위를 지날 때마다, 노렌의 따뜻한 등불을 향해 미소 짓습니다.';
    }
    if (id === 'elena') {
      return storyFlags.elena_confessed_plan
        ? '엘레나는 한밤중의 수정안으로 스튜디오 파트너들을 놀라게 했습니다 — 노렌의 나무 처마를 다정하게 감싸 안은 유리 정원 안뜰이었습니다.'
        : '엘레나는 그 뒤로도 황동 등불 아래로 돌아와 스케치를 이어 가며, 골목의 심장을 지킬 방법을 조용히 찾아가고 있습니다.';
    }
    return storyFlags.kenji_heard_encore
      ? '고음은 옅어졌지만, 겐지 어르신은 삼나무 카운터 위에서 동네 아이들에게 스윙 박자를 가르치며 당신의 국물을 “마을에서 가장 달콤한 앙코르”라 부릅니다.'
      : '겐지 어르신은 매주 일요일 밤 문가에 트롬본 가방을 내려두고, 마감 시간까지 김이 오르는 다시 국물로 두 손을 녹입니다.';
  }

  if (id === 'haru') {
    return storyFlags.haru_bento_promise
      ? 'Haru practiced cooking sweet rolled omelet and charred scallions for his daughter’s birthday visit — and now claims stool #2 every Friday night.'
      : 'Haru stopped eating standing up at the platform. Whenever the 11:40 express passes overhead, he smiles toward Noren’s warm lantern.';
  }
  if (id === 'elena') {
    return storyFlags.elena_confessed_plan
      ? 'Elena stunned her studio partners with a midnight redesign: a glass garden courtyard curving protectively around Noren’s wooden eaves.'
      : 'Elena kept returning to sketch beneath the brass lantern — quietly searching for a way to preserve the heart of the alley.';
  }
  return storyFlags.kenji_heard_encore
    ? 'Though the high notes faded, Kenji began teaching neighborhood kids swing rhythm on the cedar counter — calling your broth “the sweetest encore in town.”'
    : 'Old Man Kenji leaves his trombone case by the door every Sunday night, warming his hands around your steaming dashi until closing time.';
}
