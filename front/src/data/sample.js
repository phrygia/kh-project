// 퍼블리싱용 예시 데이터입니다. API 연동 시 이 파일은 지우면 됩니다.
export const books = [
  { id: 1, title: '고양이 서점의 밤', author: '한여울', publisher: '도토리책방', date: '2025.03.14', color: 'navy', motif: 'cat' },
  { id: 2, title: '구름 빵집의 고양이', author: '오단비', publisher: '몽글출판', date: '2024.11.02', color: 'sky', motif: 'cloud' },
  { id: 3, title: '창가의 고양이와 홍차', author: '윤서리', publisher: '느린오후', date: '2025.06.20', color: 'pink', motif: 'cup' },
  { id: 4, title: '고양이 별 여행 안내서', author: '문하늘', publisher: '작은우주', date: '2023.08.08', color: 'plum', motif: 'star' },
  { id: 5, title: '고양이와 새싹 화분', author: '정이든', publisher: '초록담장', date: '2024.04.05', color: 'green', motif: 'sprout' },
  { id: 6, title: '고양이는 월요일이 싫어', author: '배시우', publisher: '도토리책방', date: '2025.01.06', color: 'yellow', motif: 'cat' },
  { id: 7, title: '달밤의 산책 고양이', author: '서은별', publisher: '느린오후', date: '2022.10.31', color: 'teal', motif: 'moon' },
  { id: 8, title: '고양이 식당 레시피', author: '강보리', publisher: '몽글출판', date: '2024.07.17', color: 'coral', motif: 'cup' },
]

export const missions = [
  { id: 1, book: books[0], title: '올해가 가기 전에 100쪽 읽기', level: 'NORMAL', current: 40, target: 100, percent: 40, period: '12.22 – 12.31', note: '4일 남았어요' },
  { id: 2, book: books[1], title: '출퇴근길에 5분씩 읽기', level: 'EASY', current: 72, target: 90, percent: 80, period: '12.15 – 12.28', note: '내일까지예요' },
  { id: 3, book: books[3], title: '하루에 한 챕터 읽기', level: 'HARD', current: 30, target: 200, percent: 15, period: '12.24 – 1.20', note: '24일 남았어요' },
]

export const pausedMission = { id: 4, book: books[4], title: '자기 전에 10쪽 읽기', level: 'NORMAL', current: 55, target: 110, percent: 50, period: '12.01 – 12.20' }

export const doneMissions = [
  { id: 5, book: books[6], title: '주말 동안 120쪽 읽기', level: 'HARD', target: 120, period: '11.28 – 11.30', exp: 30 },
  { id: 6, book: books[2], title: '홍차 마시며 80쪽 읽기', level: 'NORMAL', target: 80, period: '11.10 – 11.20', exp: 20 },
]

export const readingLogs = [
  { id: 3, date: '12월 26일', pages: 18, memo: '서점 주인이 고양이였다니! 오늘은 술술 읽혔다.' },
  { id: 2, date: '12월 24일', pages: 10, memo: '크리스마스이브에 어울리는 장면이 나왔다.' },
  { id: 1, date: '12월 23일', pages: 12, memo: '첫날. 생각보다 재밌다.' },
]
