import type { Lang } from './i18n';

/** One release, newest first. Its new components come from their `since` in components.ts. */
type Release = {
  version: string;
  date: string;
  /** Major changes, in words for the people using the library. */
  notes?: Record<Lang, string[]>;
};

export const RELEASES: Release[] = [];

export const CHANGELOG: Record<
  Lang,
  { title: string; intro: string; empty: string; added: string }
> = {
  'zh-Hant': {
    title: '更新紀錄',
    intro: '每一版的新元件和重大改動',
    empty: '第一版還沒發布',
    added: '新元件',
  },
  en: {
    title: 'Changelog',
    intro: 'New components and major changes in each release',
    empty: 'The first release is not out yet',
    added: 'New components',
  },
  ja: {
    title: '更新履歴',
    intro: '各バージョンの新しいコンポーネントと大きな変更',
    empty: '最初のバージョンはまだ公開されていません',
    added: '新しいコンポーネント',
  },
  ko: {
    title: '변경 기록',
    intro: '버전별 새 컴포넌트와 주요 변경 사항',
    empty: '첫 버전은 아직 출시되지 않았습니다',
    added: '새 컴포넌트',
  },
};
