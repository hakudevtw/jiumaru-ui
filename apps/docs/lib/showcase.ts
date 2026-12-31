import type { Lang } from './i18n';

const zh = {
  title: '作品展示',
  intro: '用 JIUMARU UI 做的網站和 App',
  waiting: '還在等第一個作品 啾！',
  waitingText: '做了什麼 給我們看看',
  send: '投稿',
  note: '附上網址和截圖 需要 GitHub 帳號 勾選同意後我們才會放上來',
};

export const SHOWCASE: Record<Lang, typeof zh> = {
  'zh-Hant': zh,
  en: {
    title: 'Showcase',
    intro: 'Sites and apps built with JIUMARU UI',
    waiting: 'Chirp! Waiting for the first one',
    waitingText: 'Made something? Show us',
    send: 'Send yours',
    note: 'Add a link and a screenshot with a GitHub account. We only feature it if you tick yes',
  },
  ja: {
    title: '作品紹介',
    intro: 'JIUMARU UI で作られたサイトとアプリ',
    waiting: '最初の作品を待ってるよ ちゅん！',
    waitingText: '何か作ったら見せてね',
    send: '投稿する',
    note: 'GitHub アカウントで URL とスクリーンショットを送ってください　同意にチェックがある場合のみ掲載します',
  },
  ko: {
    title: '작품 모음',
    intro: 'JIUMARU UI로 만든 사이트와 앱',
    waiting: '첫 번째 작품을 기다리고 있어 쮸!',
    waitingText: '뭔가 만들었다면 보여 줘',
    send: '보내기',
    note: 'GitHub 계정으로 링크와 스크린샷을 보내 주세요. 동의에 체크한 경우에만 소개합니다',
  },
};
