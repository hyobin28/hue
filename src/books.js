import cover1 from '../assets/book-01.jpg';
import cover2 from '../assets/book-02.jpg';
import cover3 from '../assets/book-03.jpg';
import cover4 from '../assets/book-04.jpg';
import cover5 from '../assets/book-05.jpg';

// price: 정가를 알고 있는 책만 채워 두었어요. 비어 있으면 가격 줄은 숨겨집니다.
// 모든 감상·곡·키워드는 예시 데이터입니다.
export const books = [
  {
    id: 'mosun',
    title: '모순',
    author: '양귀자',
    description: '당연하다고 믿던 삶을 다시 들여다보고 싶을 때',
    cover: cover1,
    keywords: ['선택', '삶', '후회'],
    reviews: [
      {
        id: 'mosun-1',
        quote: '부러웠던 삶을 조금 더 들여다보니, 내가 부러워한 건 그 삶의 한 장면뿐이었어요.',
        song: { title: '나의 사춘기에게', artist: '볼빨간 사춘기' },
      },
      {
        id: 'mosun-2',
        quote: '한 사람 안에도 서로 다른 마음이 같이 산다는 걸 오래 생각했어요.',
      },
    ],
  },
  {
    id: 'seneca',
    title: '세네카 오늘을 빼앗기고 있는 당신에게',
    author: '세네카',
    description: '바쁜 하루에서 내 시간을 되찾고 싶을 때',
    cover: cover2,
    keywords: ['시간', '여유', '다짐'],
    reviews: [
      {
        id: 'seneca-1',
        quote: '시간이 부족한 게 아니라 내가 자꾸 흘려보내고 있었다는 걸 알게 됐어요.',
        song: { title: '오늘도 빛나는 너에게', artist: '마크툽' },
      },
      {
        id: 'seneca-2',
        quote: '퇴근길에 휴대폰을 넣어두고, 오랜만에 하늘을 올려다봤어요.',
      },
    ],
  },
  {
    id: 'aquarium',
    title: '수족관',
    author: '유래혁',
    description: '오래 머문 곳을 벗어나 넓은 바다를 꿈꾸고 싶을 때',
    cover: cover3,
    keywords: ['여름', '바다', '떠남'],
    reviews: [
      {
        id: 'aquarium-1',
        quote: '다 읽고 나니 장마가 끝난 날의 바다를 보러 가고 싶어졌어요.',
        song: { title: '물의 여행', artist: '윤하' },
      },
      {
        id: 'aquarium-2',
        quote: '자전거를 타던 장면에서 한참 멈췄어요. 그 여름이 내 것 같았거든요.',
      },
    ],
  },
  {
    id: 'brahms',
    title: '브람스를 좋아하세요...',
    author: '프랑수아즈 사강',
    description: '익숙한 사랑이 문득 낯설게 느껴질 때',
    cover: cover4,
    keywords: ['사랑', '익숙함', '망설임'],
    reviews: [
      {
        id: 'brahms-1',
        quote: '오래 함께해서 편한 건지, 익숙해서 떠나기 어려운 건지 자꾸 생각하게 됐어요.',
        song: { title: '브람스 교향곡 3번 3악장', artist: '베를린 필하모닉' },
      },
      {
        id: 'brahms-2',
        quote: '누군가에게 먼저 마음을 말하는 일이 이렇게 어려운 거였다는 걸 떠올렸어요.',
      },
    ],
  },
  {
    id: 'relations',
    title: '인간관계론',
    author: '데일 카네기',
    description: '사람과의 대화를 다시 배우고 싶을 때',
    cover: cover5,
    price: '11,500원',
    keywords: ['공감', '고마움', '대화'],
    reviews: [
      {
        id: 'relations-1',
        quote: '친구가 고민을 털어놓을 때마다 답부터 찾았는데, 다음엔 그냥 나란히 걸으면서 끝까지 들어보고 싶어요.',
        song: { title: '같이 걸을까', artist: '이적' },
      },
      {
        id: 'relations-2',
        quote: '늘 내 편이 되어준 사람에게, 그때 네가 내 얘기를 들어줘서 고마웠다고 말하고 싶어졌어요.',
        song: { title: '감사', artist: '김동률' },
      },
      {
        id: 'relations-3',
        spoiler: true,
        quote: '결국 사람을 움직이는 건 논리보다 먼저 건네는 진심 어린 칭찬이라는 걸, 마지막 장에서 다시 확인했어요.',
      },
      {
        id: 'relations-4',
        quote: '어제 대화에서 내가 하고 싶은 말은 기억나는데, 상대가 무슨 말을 하려 했는지는 잘 기억나지 않았어요.',
      },
    ],
  },
];

export const bookById = (id) => books.find((book) => book.id === id);

// 홈 · 오늘의 책
export const featuredBook = bookById('relations');

// 홈 · 휴에 남은 여운 (책마다 첫 번째 감상을 보여줍니다)
export const readerPicks = ['mosun', 'aquarium', 'brahms'].map(bookById);
