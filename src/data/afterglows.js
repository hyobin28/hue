import { bookById } from '../books.js';

// ============================================================
// 홈 · AFTERGLOWS 더미 데이터 (시연용)
//
// - 모든 항목은 시연용으로 만든 가상의 독자 감상입니다. 실제 사용자 데이터가 아니에요 (demo: true).
// - 곡 제목과 아티스트는 실제 곡이고, 음원은 연결되어 있지 않습니다. 앨범 커버 데이터도 아직 없어요.
// - 도서 정보는 여기에 복사하지 않고 bookId로 books.js를 참조합니다.
//
// 실제 데이터로 바꿀 때:
//   1) RAW_AFTERGLOWS를 API 응답으로 교체하고 (같은 필드를 쓰면 화면은 그대로입니다)
//   2) afterglowFeed()만 비동기 조회로 바꾸면 됩니다.
//
// 항목 구조
//   id         고유 값
//   bookId     books.js의 도서 id
//   nickname   작성자 닉네임
//   createdAt  등록 시각 (ISO 8601)
//   quote      독자가 남긴 한 줄
//   song       { title, artist } — 곡을 남기지 않았다면 생략
//   spoiler    true면 홈에서는 보여주지 않습니다 (상세 페이지의 읽기 전 정책과 같아요)
//   demo       시연용 데이터 표시
// ============================================================

export const AFTERGLOW_DEMO = true;

const RAW_AFTERGLOWS = [
  {
    id: 'ag-01', bookId: 'mosun', nickname: '밤산책러', createdAt: '2026-12-17T22:41:00+09:00',
    quote: '안진진이 고르는 장면에서 한참 멈췄어요. 나였어도 못 골랐을 것 같아서요.',
    song: { title: '그라데이션', artist: '10cm' },
  },
  {
    id: 'ag-02', bookId: 'tteokbokki', nickname: '김은채', createdAt: '2026-12-17T08:15:00+09:00',
    quote: '출근길 지하철에서 읽다가 웃고 울었음. 오늘 점심은 떡볶이로 정했다.',
  },
  {
    id: 'ag-03', bookId: 'vegetarian', nickname: 'pagebyyoon', createdAt: '2026-12-15T23:02:00+09:00',
    quote: '읽는 내내 불편했는데, 덮고 나서 이상하게 오래 생각났어요. 아직 정리가 안 돼요.',
    song: { title: 'Creep', artist: 'Radiohead' },
  },
  {
    id: 'ag-04', bookId: 'relations', nickname: '민트초코', createdAt: '2026-12-14T13:30:00+09:00',
    quote: '예전에 친구한테 괜히 했던 말이 떠올랐어요. 전화 한번 해봐야겠어요.',
    song: { title: '다 쓴 일기', artist: '이적' },
  },
  {
    id: 'ag-05', bookId: 'aquarium', nickname: '해안선', createdAt: '2026-12-13T21:48:00+09:00',
    quote: '짧아서 하루 만에 읽었는데 며칠째 제목이 머릿속에 떠다녀요.',
    song: { title: 'Skinny Love', artist: 'Bon Iver' },
  },
  {
    id: 'ag-06', bookId: 'temperature', nickname: '소담', createdAt: '2026-12-12T07:55:00+09:00',
    quote: '말 한마디 고를 때 조금 더 조심하게 됐어요.',
  },
  {
    id: 'ag-07', bookId: 'brahms', nickname: '라벤더티', createdAt: '2026-12-10T19:20:00+09:00',
    quote: '나이 들어서 하는 연애 이야기라는 게 좋았어요. 저는 마지막 장을 다시 읽었습니다.',
    song: { title: 'Gymnopédie No.1', artist: 'Erik Satie' },
  },
  {
    id: 'ag-08', bookId: 'travel', nickname: '뚜벅이', createdAt: '2026-12-09T16:10:00+09:00',
    quote: '여행 가고 싶다기보다 어디든 나가고 싶어졌어요. 주말에 버스 타고 아무 데나 갑니다.',
    song: { title: 'Summer', artist: '히사이시 조' },
  },
  {
    id: 'ag-09', bookId: 'mosun', nickname: '정하', createdAt: '2026-12-07T23:40:00+09:00',
    quote: '엄마가 생각나서 중간부터는 천천히 읽었어요. 이모 이야기도 오래 남네요.',
  },
  {
    id: 'ag-10', bookId: 'almond', nickname: '곰돌이푸우', createdAt: '2026-12-05T14:25:00+09:00',
    quote: '윤재가 조금씩 달라지는 게 보여서 응원하면서 읽었다. 곤이도.',
    song: { title: '낙하', artist: 'AKMU (with IU)' },
  },
  {
    id: 'ag-11', bookId: 'tteokbokki', nickname: '오늘의기분', createdAt: '2026-12-03T01:12:00+09:00',
    quote: '나만 이런 줄 알았는데 아니었네요. 새벽에 읽다가 조금 안심했어요.',
    song: { title: '밤편지', artist: '아이유' },
  },
  {
    id: 'ag-12', bookId: 'yoondongju', nickname: '서진', createdAt: '2026-12-01T20:05:00+09:00',
    quote: '교과서에서 보던 시를 다시 읽으니까 느낌이 달랐어요. 서시는 소리 내서 읽어봤습니다.',
    song: { title: '서른 즈음에', artist: '김광석' },
  },
  {
    id: 'ag-13', bookId: 'psychology-money', nickname: '월급루팡', createdAt: '2026-11-28T12:45:00+09:00',
    quote: '돈 공부 책은 처음 끝까지 읽었어요. 적금 금액을 조금 올렸습니다.',
  },
  {
    id: 'ag-14', bookId: 'relations', nickname: '봄바람', createdAt: '2026-11-25T18:30:00+09:00',
    quote: '회사 사람들 얼굴이 하나씩 지나갔어요. 칭찬부터 해보려고요.',
    song: { title: '주저하는 연인들을 위해', artist: '잔나비' },
  },
  {
    id: 'ag-15', bookId: 'dallergut', nickname: '꿈꾸는도넛', createdAt: '2026-11-22T22:10:00+09:00',
    quote: '읽고 잤더니 꿈이 좀 달랐던 것 같기도 해요. 기분 탓이겠죠.',
    song: { title: 'Everything', artist: '검정치마' },
  },
  {
    id: 'ag-16', bookId: 'breath', nickname: '이한결', createdAt: '2026-11-18T09:50:00+09:00',
    quote: '마지막 장은 두 번 못 읽겠어요. 그래도 읽길 잘했다는 생각이 들어요.',
    song: { title: "Don't Know Why", artist: 'Norah Jones' },
  },
  {
    id: 'ag-17', bookId: 'human-acts', nickname: '느티나무', createdAt: '2026-11-15T20:30:00+09:00',
    quote: '쉽게 읽히지 않아서 며칠에 나눠서 읽었어요.', spoiler: true,
  },
  {
    id: 'ag-18', bookId: 'pulkkot', nickname: '초록', createdAt: '2026-11-10T11:05:00+09:00',
    quote: '짧은 시 하나를 오래 보게 되네요. 책상 앞에 적어뒀어요.',
  },
].map((item) => ({ spoiler: false, demo: true, ...item }));

// 한 책에 남겨진 여운들 (스포일러 제외, 최신순). YOUR HUE 추천 카드에서 그 책의 한 줄을 보여줄 때 씁니다.
export function afterglowsOfBook(bookId, limit = 5) {
  return afterglowFeed(Infinity).filter((item) => item.bookId === bookId).slice(0, limit);
}

// 홈에서 보여줄 여운: 스포일러를 빼고, 등록 시각이 최신인 순서로, 도서 정보를 붙여서 돌려줍니다.
export function afterglowFeed(limit = 12) {
  return RAW_AFTERGLOWS
    .filter((item) => !item.spoiler)
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))
    .map((item) => ({ ...item, book: bookById(item.bookId) }))
    .filter((item) => item.book)
    .slice(0, limit);
}
