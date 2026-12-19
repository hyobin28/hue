import { books } from '../books.js';

// ============================================================
// YOUR HUE · 취향 선택지와 책별 취향 태그
//
// - 표지(cover): 실제 표지를 보고 세 가지 축으로 나눈 태그입니다.
//     complexity  화려한(flashy) / 단순한(simple): 요소가 많고 장식적인지, 여백이 많고 요소가 적은지
//     color       다채로운(colorful) / 차분한(calm): 서로 다른 색이 세 가지 이상인지, 채도가 낮거나 한 가지 톤인지
//     visual      사진 / 그림 / 글자: 표지에서 가장 눈에 띄는 요소 (둘이 함께 두드러지면 둘 다)
//   어느 쪽이라고 하기 애매하면 비워 두었고, 비워 둔 축은 그 선택의 추천에서 맞은 것으로 치지 않아요.
// - 문체(voice): 말투(register), 서술 시점(pov), 문장 결(rhythm)으로 나눕니다.
//   책 내용을 확인할 수 있는 것만 채우고, 확인하기 어려운 것은 비워 두었어요. 비어 있으면 맞은 것으로 치지 않습니다.
//   (지금은 정중한 문체의 책이 없어요. 확인되는 책이 생기면 register에 'polite'를 넣으면 됩니다.)
// - 분량(time)은 쪽수 정보가 없어서 책의 형식으로 나눈 HUE의 기준입니다.
//     short  시집, 단편집, 짧은 글을 모은 책: 한 편씩 끊어 읽기 좋은 책
//     medium 중간 길이의 소설, 에세이, 실용서
//     long   장편 소설이나 두꺼운 인문서
// - 추천 상황(need)은 HUE가 자체적으로 큐레이션한 주관적인 태그입니다.
// - 추천은 AI나 외부 서비스 없이, 선택한 취향과 이 태그가 일치하는 정도로 정합니다.
// ============================================================

export const ANY = 'any';

// multi: 여러 개 고를 수 있고 '상관없어요'가 있는 영역 / axis: 같은 축의 선택지는 서로 대안이에요.
export const TASTE_GROUPS = [
  {
    id: 'cover', no: '01', short: '표지', title: '눈길이 가는 표지', question: '어떤 표지를 좋아하나요?', tone: 'olive', multi: true,
    options: [
      { id: 'flashy', axis: 'complexity', label: '화려한 표지' },
      { id: 'simple', axis: 'complexity', label: '단순한 표지' },
      { id: 'colorful', axis: 'color', label: '다채로운 색감' },
      { id: 'calm', axis: 'color', label: '차분한 색감' },
      { id: 'photo', axis: 'visual', label: '사진 중심' },
      { id: 'illustration', axis: 'visual', label: '그림 중심' },
      { id: 'typo', axis: 'visual', label: '글자 중심' },
      { id: ANY, label: '상관없어요' },
    ],
  },
  {
    id: 'voice', no: '02', short: '문체', title: '마음에 닿는 문체', question: '어떤 방식으로 쓰인 글을 좋아하나요?', tone: 'lavender', multi: true,
    options: [
      { id: 'casual', axis: 'register', label: '대화하듯 편안한 글', example: '오늘은 제 이야기를 들려주고 싶어요.' },
      { id: 'polite', axis: 'register', label: '정중한 문체', example: '저는 그날의 기억을 오래 간직했습니다.' },
      { id: 'first', axis: 'pov', label: '1인칭 시점', example: '나는 그날 처음으로 바다를 보았다.' },
      { id: 'third', axis: 'pov', label: '3인칭 시점', example: '그는 한참 동안 바다를 바라보았다.' },
      { id: 'short', axis: 'rhythm', label: '짧고 간결한 문장', example: '비가 내렸다. 나는 집으로 향했다.' },
      { id: 'rich', axis: 'rhythm', label: '묘사가 풍부한 문장', example: '창가에 내려앉은 햇살이 오래된 책장 사이로 천천히 번졌다.' },
      { id: ANY, label: '상관없어요' },
    ],
  },
  {
    id: 'time', no: '03', short: '분량', title: '책과 함께할 시간', question: '이 책과 얼마나 함께할 수 있나요?', tone: 'peach',
    options: [
      { id: 'short', label: '잠깐의 여유' },
      { id: 'medium', label: '한두 시간' },
      { id: 'long', label: '오래도록 몰입' },
    ],
  },
  {
    id: 'need', no: '04', short: '필요한 것', title: '지금 나에게 필요한 것', question: '지금 나에게 필요한 건 무엇일까요?', tone: 'blue',
    options: ['위로', '설렘', '새로운 시선', '고요한 휴식'].map((label) => ({ id: label, label })),
  },
];

// 표지, 문체는 배열(복수 선택) / 분량, 추천 상황은 하나
export const EMPTY_PICKS = { cover: [], voice: [], time: null, need: null };

export const optionOf = (group, optionId) => group.options.find((option) => option.id === optionId);

// 영역의 선택값을 선택지 id 배열로 (상관없어요는 조건이 아니므로 빠집니다)
export function pickedOf(group, picks) {
  const value = picks[group.id];
  const list = Array.isArray(value) ? value : value ? [value] : [];
  return list.filter((id) => id !== ANY);
}

export const isAnyPicked = (group, picks) => Array.isArray(picks[group.id]) && picks[group.id].includes(ANY);

// 영역을 정했는지: 하나라도 골랐거나 '상관없어요'를 골랐을 때
export const isDecided = (group, picks) => (group.multi ? picks[group.id].length > 0 : picks[group.id] !== null);

// 복수 선택 영역에서 칩을 눌렀을 때의 다음 선택값
// '상관없어요'는 다른 선택과 함께 둘 수 없고, 같은 칩을 다시 누르면 해제됩니다.
export function toggleMulti(current, optionId) {
  if (current.includes(optionId)) return current.filter((id) => id !== optionId);
  if (optionId === ANY) return [ANY];
  return [...current.filter((id) => id !== ANY), optionId];
}

// 요약 한 줄에 쓸 영역별 선택 내용
export function summaryParts(picks) {
  return TASTE_GROUPS.filter((group) => isDecided(group, picks)).map((group) => {
    const labels = isAnyPicked(group, picks)
      ? ['상관없어요']
      : pickedOf(group, picks).map((id) => optionOf(group, id).label);
    return `${group.short} ${labels.join(', ')}`;
  });
}

export const TASTE_TAGS = {
  mosun: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['typo'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'medium', need: ['새로운 시선', '위로'],
  },
  seneca: {
    cover: { complexity: ['simple'], color: [], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'short', need: ['위로', '새로운 시선'],
  },
  aquarium: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'medium', need: ['고요한 휴식', '설렘'],
  },
  brahms: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['photo'] },
    voice: { register: [], pov: ['third'], rhythm: [] },
    time: 'medium', need: ['설렘', '위로'],
  },
  relations: {
    cover: { complexity: [], color: ['calm'], visual: ['photo', 'typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'medium', need: ['새로운 시선'],
  },
  vegetarian: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['photo'] },
    voice: { register: [], pov: ['first', 'third'], rhythm: ['rich'] },
    time: 'medium', need: ['새로운 시선'],
  },
  farewell: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['photo'] },
    voice: { register: [], pov: ['first'], rhythm: ['rich'] },
    time: 'long', need: ['위로'],
  },
  'human-acts': {
    cover: { complexity: ['flashy'], color: [], visual: ['photo'] },
    voice: { register: [], pov: [], rhythm: ['rich'] },
    time: 'medium', need: ['새로운 시선'],
  },
  convenience: {
    cover: { complexity: ['flashy'], color: ['colorful'], visual: ['illustration'] },
    voice: { register: [], pov: ['third'], rhythm: [] },
    time: 'medium', need: ['위로', '설렘'],
  },
  dallergut: {
    cover: { complexity: ['flashy'], color: ['colorful'], visual: ['illustration'] },
    voice: { register: [], pov: ['third'], rhythm: [] },
    time: 'medium', need: ['설렘', '고요한 휴식'],
  },
  almond: {
    cover: { complexity: ['simple'], color: [], visual: ['illustration'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'medium', need: ['위로', '새로운 시선'],
  },
  pachinko: {
    cover: { complexity: ['flashy'], color: ['colorful'], visual: ['illustration'] },
    voice: { register: [], pov: ['third'], rhythm: [] },
    time: 'long', need: ['새로운 시선', '위로'],
  },
  kimjiyoung: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: ['third'], rhythm: [] },
    time: 'medium', need: ['새로운 시선'],
  },
  'cursed-rabbit': {
    cover: { complexity: ['flashy'], color: ['colorful'], visual: ['illustration'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'short', need: ['새로운 시선'],
  },
  shoko: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['photo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'short', need: ['위로', '고요한 휴식'],
  },
  temperature: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'short', need: ['위로', '고요한 휴식'],
  },
  tteokbokki: {
    cover: { complexity: ['simple'], color: ['colorful'], visual: ['illustration'] },
    voice: { register: ['casual'], pov: ['first'], rhythm: [] },
    time: 'medium', need: ['위로'],
  },
  ordinary: {
    cover: { complexity: ['simple'], color: [], visual: ['typo'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'short', need: ['위로', '고요한 휴식'],
  },
  travel: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'medium', need: ['새로운 시선', '설렘'],
  },
  'not-my-life': {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'short', need: ['위로', '새로운 시선'],
  },
  ramen: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: ['first'], rhythm: ['short'] },
    time: 'short', need: ['고요한 휴식'],
  },
  breath: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['typo'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'medium', need: ['위로', '새로운 시선'],
  },
  seulah: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['photo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'short', need: ['새로운 시선', '설렘'],
  },
  yoondongju: {
    cover: { complexity: [], color: ['colorful'], visual: ['illustration'] },
    voice: { register: [], pov: [], rhythm: ['short'] },
    time: 'short', need: ['위로', '고요한 휴식'],
  },
  pulkkot: {
    cover: { complexity: ['simple'], color: ['colorful'], visual: ['illustration'] },
    voice: { register: [], pov: [], rhythm: ['short'] },
    time: 'short', need: ['위로', '고요한 휴식'],
  },
  longing: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'short', need: ['위로', '설렘'],
  },
  'your-name': {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'short', need: ['위로', '고요한 휴식'],
  },
  'seoul-si': {
    cover: { complexity: [], color: ['colorful'], visual: ['illustration'] },
    voice: { register: [], pov: [], rhythm: ['short'] },
    time: 'short', need: ['설렘'],
  },
  azalea: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: ['short'] },
    time: 'short', need: ['고요한 휴식', '설렘'],
  },
  radiance: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'short', need: ['고요한 휴식', '위로'],
  },
  'life-before-us': {
    cover: { complexity: [], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'medium', need: ['위로'],
  },
  sapiens: {
    cover: { complexity: [], color: [], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'long', need: ['새로운 시선'],
  },
  guns: {
    cover: { complexity: ['flashy'], color: ['calm'], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'long', need: ['새로운 시선'],
  },
  justice: {
    cover: { complexity: [], color: [], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'long', need: ['새로운 시선'],
  },
  'selfish-gene': {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['illustration'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'long', need: ['새로운 시선'],
  },
  cosmos: {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['photo', 'typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'long', need: ['새로운 시선', '고요한 휴식'],
  },
  'mans-search': {
    cover: { complexity: ['flashy'], color: [], visual: ['illustration'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'medium', need: ['위로', '새로운 시선'],
  },
  'rich-dad': {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['typo'] },
    voice: { register: [], pov: ['first'], rhythm: [] },
    time: 'medium', need: ['새로운 시선'],
  },
  'money-nature': {
    cover: { complexity: ['simple'], color: ['calm'], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'medium', need: ['새로운 시선'],
  },
  nudge: {
    cover: { complexity: ['simple'], color: [], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'long', need: ['새로운 시선'],
  },
  'psychology-money': {
    cover: { complexity: [], color: [], visual: ['illustration', 'typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'medium', need: ['새로운 시선'],
  },
  'one-thing': {
    cover: { complexity: ['simple'], color: [], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'medium', need: ['새로운 시선'],
  },
  'zero-to-one': {
    cover: { complexity: ['simple'], color: [], visual: ['typo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'medium', need: ['새로운 시선'],
  },
  originals: {
    cover: { complexity: ['flashy'], color: ['colorful'], visual: ['illustration', 'photo'] },
    voice: { register: [], pov: [], rhythm: [] },
    time: 'long', need: ['새로운 시선'],
  },
};

const RESULT_LIMIT = 3;

// 이 책이 선택지에 맞는지. 표지, 문체는 축별 태그에서, 분량과 추천 상황은 태그 하나에서 확인합니다.
function matches(tags, group, option) {
  if (!tags) return false;
  if (group.multi) return tags[group.id][option.axis].includes(option.id);
  const value = tags[group.id];
  return Array.isArray(value) ? value.includes(option.id) : value === option.id;
}

// 영역 점수(0~1): 고른 축 중에서 맞은 축의 비율입니다.
// 같은 축 안에서는 하나라도 맞으면 그 축이 맞은 것으로 쳐서, 한 영역에서 칩을 많이 골라도 점수가 1을 넘지 않아요.
function scoreOf(tags, group, picks) {
  const options = pickedOf(group, picks).map((id) => optionOf(group, id));
  if (options.length === 0) return { score: 0, matched: [], active: false };
  const matched = options.filter((option) => matches(tags, group, option));
  if (!group.multi) return { score: matched.length ? 1 : 0, matched, active: true };
  const axes = new Set(options.map((option) => option.axis));
  const hitAxes = new Set(matched.map((option) => option.axis));
  return { score: hitAxes.size / axes.size, matched, active: true };
}

// 영역 점수의 합이 높은 책부터 추천합니다. 같으면 BESTSELLERS 순위가 빠른 책이 먼저예요(books는 순위순이라 항상 같은 결과).
// 맞는 항목이 하나도 없는 책은 추천하지 않아요. '상관없어요'를 고른 영역은 점수에 넣지 않습니다.
export function recommend(picks, limit = RESULT_LIMIT) {
  const total = TASTE_GROUPS.reduce((sum, group) => sum + pickedOf(group, picks).length, 0);
  return books
    .map((book, order) => {
      const parts = TASTE_GROUPS.map((group) => ({ group, ...scoreOf(TASTE_TAGS[book.id], group, picks) }));
      const matched = parts.flatMap(({ group, matched: hit }) => hit.map((option) => ({ group: group.id, label: option.label })));
      const score = parts.reduce((sum, part) => sum + part.score, 0);
      return { book, matched, score, order, total };
    })
    .filter((entry) => entry.matched.length > 0)
    .sort((a, b) => b.score - a.score || b.matched.length - a.matched.length || a.order - b.order)
    .slice(0, limit)
    .map(({ book, matched, total: all }) => ({ book, matched, total: all }));
}

// 추천 이유: 실제로 맞은 항목만 말합니다.
export function reasonOf({ matched, total }) {
  return matched.length === total
    ? `고르신 ${total}가지가 모두 이 책과 맞아요.`
    : `고르신 ${total}가지 중 ${matched.length}가지가 이 책과 맞아요.`;
}
