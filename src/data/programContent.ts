export type TextSizeLevel = 0 | 1 | 2 | 3;

export const TEXT_SIZE_LABELS: Record<TextSizeLevel, string> = {
  0: '標準',
  1: '較大',
  2: '大字',
  3: '特大',
};

export interface WeddingSong {
  id: string;
  order: number;
  title: string;
  credits: string;
  programSection: string;
  stanzas: string[][];
}

export interface WeddingScripture {
  reference: string;
  shortReference: string;
  programSection: string;
  lines: string[];
}

export const WEDDING_SONGS: WeddingSong[] = [
  {
    id: 'flower',
    order: 1,
    title: '花',
    credits: '曲：MEBIG · 譯詞：朱浩權',
    programSection: '敬拜詩歌（一）',
    stanzas: [
      [
        '從上帝 有 一活水 湧出',
        '或許你眼中有過淚痕',
        '時候到 它將結出果子',
        '歡呼與笑聲滿在 這裡',
      ],
      [
        '花朵啊 浮雲 與清風跟大海啊',
        '萬物都要 盡力稱揚 耶穌',
        '天空也 同和應 我的心一起歌唱',
        '祂的恩惠 祂的恩惠 祂的恩惠',
      ],
      [
        '抬望眼 天為你敞開',
        '你跟我會親眼得見',
        '全地 有美麗的花開',
        '主豐盛榮耀降在這裡',
      ],
    ],
  },
  {
    id: 'goodness-of-god',
    order: 2,
    title: '神的良善榮美',
    credits: '曲：Bethel Music · 譯詞：新店行道會',
    programSection: '敬拜詩歌（二）',
    stanzas: [
      [
        '主 我深愛祢 祢的憐憫永不改變',
        '每一天 祢的恩手扶持我',
        '清晨當我睜開雙眼 直到我躺臥',
        '我要歌唱 神的良善榮美',
        '一生信實對我顧念',
        '一生美好待我到永遠',
        '我一切所有生命氣息',
        '我要歌唱 神的良善榮美',
      ],
      [
        '祢的聲音 領我經過水火試煉',
        '黑暗中 如此親近我的靈',
        '祢是我的天父 祢是我良友',
        '一生活在神的良善榮美',
      ],
      [
        '祢良善永看顧我 永伴隨我生命',
        '祢良善永看顧我 永伴隨我生命',
        '當我降服祢 我獻上生命 所有全屬於祢',
        '祢良善永看顧我 永伴隨我生命',
      ],
    ],
  },
  {
    id: 'grace-too-beautiful',
    order: 3,
    title: '恩主太美',
    credits: '曲詞：魏天威',
    programSection: '證婚獻唱',
    stanzas: [
      [
        '願生命如花 在風裏盛放',
        '無論在朗天與霧深 也幽幽吐芳',
        '願生命時刻 在充滿着愛',
        '你與我 我與你 歡欣永享',
        '再讚美 永讚美 恩主太美',
      ],
      [
        '願生命時刻 讓真理述遍',
        '無論在雨中與暴風 也不改半點',
        '是詩是漣漪 是主愛未變',
        '引領我 引領你 施恩每天',
        '再讚美 永讚美 恩主太美',
      ],
      [
        '像朝露人生幸得祢大愛',
        '容讓用我心與淚水去譜寫讚歌',
        '頌主大無比但竟愛著我',
        '以祢愛 作見證 一生以歌',
        '再讚美 永讚美 恩主太美',
      ],
      [
        '是主是耶穌是寬恕是愛',
        '求容讓此生要活得更精彩更真',
        '願天下人間盡聲讚頌祢',
        '敬拜祢 讚美祢 尊祢為聖',
        '再讚美 永讚美 恩主太美',
      ],
    ],
  },
];

export const WEDDING_SCRIPTURE: WeddingScripture = {
  reference: '約翰福音 15:9-12',
  shortReference: '《約 15:9-12》',
  programSection: '讀經 · 蘇素貞牧師',
  lines: [
    '我愛你們，正如父愛我一樣，你們要常在我的愛裡。',
    '你們若遵守我的命令，就常在我的愛裡，',
    '正如我遵守了我父的命令，常在他的愛裡。',
    '這些事我已經對你們說了，',
    '是要叫我的喜樂存在你們心裡，並叫你們的喜樂可以滿足。',
    '你們要彼此相愛，像我愛你們一樣，這就是我的命令。',
  ],
};
