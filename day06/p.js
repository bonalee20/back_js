// 실버
// 1. 10, 20, 30, 40, 50 값을 넣고 내림차순 정렬 후 출력
// .reduce((누적값, 현재값, 인덱스, 원본배열) => 리턴값, 초기값)
// 1~10까지의 모든 값을 더한다.
let result = new Array(10)
  .fill(0)
  .map((_, i) => i + 1)
  .reduce((prev, next, i, arr) => prev + next, 100)

console.log(result)

const animals = [
  {name: "야옹이", age: 20},
  {name: "누렁이", age: 7},
  {name: "점박이", age: 3},
  {name: "얼룩이", age: 10},
]

const someArr = animals.reduce((prev, cur, i, arr) => {
  if(cur.age > 15){
    prev.push(cur.name)
  }
  return prev
}, [])

console.log(someArr)
