const movies = {
  name:"탑 건",
  detail: {
    price: 30_000,
    date: "2025-07-30"
  }
}
const movies2 = {
  name: "드래곤볼",
  detail: {
    price: 15_000,
  }
}
console.log(movies.detail.date)
//?.: optional 있을 수도 있고 없을 수도 있다

console.log(movies2.detail.date) // 오류가 나는 코드

console.log(movies2.detail.date) // 오류가 나지 않으면서 undefined를 안전하게 반환

