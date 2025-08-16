// array의 메서드
// 배열의 선언
// const arr1 = []
// const arr2 = new Array()
// const arr3 = new Array(10); // 칸 수를 알고 있을 때
// const arr4 = Array.of(10, 20, 30)

// 초기값을 채울 때 사용하는 메서드
// .fill()
// console.log(arr2)
// console.log(arr3.fill(0))

// .length: 배열의 길이를 리턴해준다.
// console.log(arr4.length)

// 문자열 메서드
// .split(값): 전달된 값을 기준으로 잘라서 배열을 리턴한다.
// const phone = "010-9999-5555";
// console.log(phone.split("-"))

// const splitPhone = phone.split("-");

// .join(값)
// 전달된 값을 기준으로 붙여서 문자열로 리턴한다.
// console.log(splitPhone.join(""))

// const hangle = "가나다라마바사"
// console.log(hangle.split("").join(", "))

// a -> b
// .replace(찾을 값, 바꿀 값)
// const food = "마라탕"
// const replaceFood = food.replace("탕", "샹궈")
// console.log(replaceFood)

// const note = "내가 그린 기린 그림은 잘 그린 기린 그림이고, 네가 그린 기린 그림은 못생긴 기린 그림이다."
// .replaceAll(찾을 값, 바꿀 값): 찾은 모든 값을 바꿀 값으로 대체한다.
// const replacedNote = note.replaceAll("기린", "코알라")
// console.log(replacedNote)

// .push(): 마지막에 값을 추가하고, 새로운 길이를 반환(리턴)
// const arr5 = new Array(5).fill(0)
// console.log(arr5.length) // 5
// console.log(arr5.push(10)) // 6
// console.log(arr5.length) // 6
// console.log(arr5)

// .concat(): 여러 개의 배열을 합쳐서 새로운 배열로 리턴해주는 메서드
// const arr6 = ["홍길동", "김길동", "장길동"]
// const arr7 = ["김철수", "김영희"]

// const arr8 = arr6.concat(arr7)
// console.log(arr8)

// .pop(): 마지막 값을 삭제하고 그 값을 반환하는 메서드
// const removedEl = arr8.pop()
// console.log(removedEl)
// console.log(arr8)

// .unshift(): 새로운 값을 배열의 맨 앞에 추가한 후 추가된 배열의 길이를 리턴하는 메서드
// const arr9 = [10, 20, 30, 40, 50]
// const newLength = arr9.unshift(60) // 추가된 배열의 길이
// console.log(arr9)

// .shift(): 배열의 맨 앞의 값을 삭제 하고, 삭제한 값을 반환해주는 메서드
// const removedFirstEl = arr9.shift()
// console.log(removedFirstEl)
// console.log(arr9)

// .slice(시작 인덱스, 종료 인덱스): 시작 인덱스부터 종료 인덱스까지의 값을 잘라서
// 얕은 복사 후 배열을 리턴한다. 
// const arr10 = [10, 20, 30, 40, 50]
// const arr11 = arr10.slice(1, 3)
// const arr12 = arr10.slice(3) // end 값을 전달하지 않으면 끝까지
// const arr13 = arr10.slice(-2) // 뒤에서 두 번째부터 끝까지
// const arr14 = arr10.slice(-4, -2) // 뒤에서 네 번째부터 뒤에서 두 번째까지
// console.log(arr11)
// console.log(arr12)
// console.log(arr13)
// console.log(arr14)

// .splice(인덱스, 지울개수, ...추가할 값)
// 인덱스 부터 지울 개수만큼 지우고, 그 값을 리턴한다.
// 또한 추가할 값이 있으면 원본 배열에 해당 인덱스부터 값을 추가한다.
// const arr15 = Array.of(10, 20, 30, 40, 50)
// console.log(arr15.splice(1, 3, 100, 200, 300))
// console.log(arr15)

// 수정
// console.log(arr15.splice(2, 1, 300))
// console.log(arr15)

// .sort(): 정렬
// const arr16 = [100, 150, 15, 200, 650, 700, 25, 40];
// 콜백함수: () => {필요시 return a}
// 콜백함수: () => a 
// 중괄호 && 리턴 키워드를 생략시 통째로가 리턴값
// console.log(arr16.sort((a, b) => a - b)) // 오름차순
// console.log(arr16.sort((a, b) => b - a)) // 내림차순
// console.log(arr16)

// .reverse(): 배열의 순서를 바꿔주는 메서드
// 사용자가 전달한 문자열을 뒤집어주는 함수
// const getReverse = (content) => {
//   return content.split("").reverse().join("")
// }

// const arr17 = ['a', 'b', 'c', 'd', 'e', 'f']
// console.log(arr17.reverse())

// 배열, 문자열 메서드
// 배열 또는 문자열의 값이 존재하면 true, 아니라면 false로 반환하는 메서드
// console.log(arr17.includes('a'))

//.indexOf(값) : 배열의 찾을 값의 인덱스 번호를 반환
console.log([10,20] ,reverse())

// =========================== 배열의 고차 메서드 ===========================
//const newArr1 = new Array()
//for(let i = 0; i < 10; i++){
//  newArr1.push((i + 1) * 10)
//}

// console.log(newArr1)

// .forEach((data, index, array) => {})
// 배열을 순차적으로 접근하여, 데이터, 인덱스, 배열의 값을 매개변수로 받는다.
// 비즈니스 로직만 수행하고 리턴은 하지 않는다.
// 따라서 배열의 반복문이다

// newArr1.forEach((num, i, arr) => {
//   console.log("data", num)
//   console.log("index", i)
//   console.log("array", arr)
// })

// console.log(newArr1)
// newArr1.forEach((num, i, arr) => {
//   arr[i] = num + 100
// })
// console.log(newArr1)
// [ 10, 20, 30, 40, 50, 60, 70, 80, 90, 100 ]

// let result = 0
// newArr1.forEach((num, i, arr) => {
//   result += num
// })
// console.log(result)

// newArr1.forEach((_, i) => {
//   console.log(i)
// })

// .map(() => {})
// 배열의 값을 순차로 접근하여 콜백함수의 리턴된 값을 모아 **새로운 배열**로 반환
// 배열의 수정
// 매개변수가 1개라면 소괄호 생략이 가능하다.

const arr19 = new Array(10)
  .fill(0)
  .map((_,i) => i + 1)
  .map((n) => n+100)
  .forEach((n)=> {console.log(n)})
console.log(arr19)

//.2-----------------------------------------------------------------------
// .filter(() => 조건식이 ture) 인 값들만 모아서 *새로운 배열*로 리턴
//const array18 = new Array(10).fill(0)
//array18.forEach((_,i,arr) => {
//  arr[i] +=i + 1
//})
//console.log(array18)
//
//// 짝수만 거르기
//const newarr18 = array18.filter((num, i, arr) => {return num %2 ===0})
//console.log(newarr18)
//============================================================================================================
// .some(() => 조건식)
// 배열에 조건식을 만족하는 값이 존재하면 ture, 아니면 false
// filter 와의 차이점

//const arr20 = new Array(10)
//  .fill(0)
////  .map((_,i) =>  + i +1)
////
//const isSeven = arr20.some((num,i,arr) => num % 7 === 0)
//
//
////// .find(() => {})
//  // 조건식에 만족하는 첫 번 때 값을 반환
//const Seven = arr20.find((num,i,arr) => num % 7 === 0)
////// .findLast(() => {})
//  // 조건식에 만족하는 마지막 값을 반환
//const SevenLast = arr20.findLast((num,i,arr) => num % 7 === 0)
//console.log(SVGAnimatedLengthList)
//
////// .reduce((누적값,현재값, 인덱스, 원본배열) => {},초기값) 
//  // 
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



