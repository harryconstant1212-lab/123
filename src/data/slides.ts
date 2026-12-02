export interface WeddingSlide {
  order: number;
  filename: string;
  src: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  alt: string;
}

export const WEDDING_SLIDES: WeddingSlide[] = [
  {
    order: 1,
    filename: '1_3849a90b.jpg',
    src: '/assets/aistudio/1_3849a90b.jpg',
    shortLabel: '封面',
    title: 'Welcome to our wedding',
    subtitle: '新郎 鄺淯行 Harry · 新娘 黃潔文 Kit Man',
    alt: '婚禮程序表封面：Welcome to our wedding，新郎 鄺淯行 Harry & 新娘 黃潔文 Kit Man 手繪插畫',
  },
  {
    order: 2,
    filename: '2_a9248b03.jpg',
    src: '/assets/aistudio/2_a9248b03.jpg',
    shortLabel: '敬拜',
    title: '婚禮程序 · 敬拜詩歌',
    subtitle: '序樂 · 宣召 · 婚樂 · 敬拜《花》《神的良善榮美》',
    alt: '婚禮程序第一頁：序樂、宣召、婚樂、敬拜及詩歌《花》與《神的良善榮美》歌詞',
  },
  {
    order: 3,
    filename: '3_4e2fa8a0.jpg',
    src: '/assets/aistudio/3_4e2fa8a0.jpg',
    shortLabel: '證婚',
    title: '婚禮程序 · 證婚與感恩',
    subtitle: '祈禱 · 讀經 · 訓勉 · 證婚 · 獻唱《恩主太美》· 祝福',
    alt: '婚禮程序第二頁：祈禱、讀經《約 15:9-12》、訓勉、證婚、獻唱《恩主太美》、祝福、禮成、殿樂與致謝',
  },
  {
    order: 4,
    filename: '4_383382e2.jpg',
    src: '/assets/aistudio/4_383382e2.jpg',
    shortLabel: '拍照',
    title: '拍照程序',
    subtitle: '合照組別次序 01 – 32',
    alt: '拍照程序表：01至32組親友合照次序一覽',
  },
];
