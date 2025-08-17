// .reverse(): 배열의 순서를 바꿔주는 메서드
// 사용자가 전달한 문자열을 뒤집어주는 함수
// const getReverse = (content) => {
//   return content.split("").reverse().join("")
// }

const arr1=['a','b','c']
console.log(arr1.reverse())
// const arr17 = ['a', 'b', 'c', 'd', 'e', 'f']
// console.log(arr17.reverse())

// 배열, 문자열 메서드
// 배열 또는 문자열의 값이 존재하면 true, 아니라면 false로 반환하는 메서드
// console.log(arr17.includes('a'))

//.indexOf(값) : 배열의 찾을 값의 인덱스 번호를 반환
console.log([10,20].indexOf(20))

// =========================== 배열의 고차 메서드 ===========================
//const newArr1 = new Array()
//for(let i = 0; i < 10; i++){
//  newArr1.push((i + 1) * 10)
//}

// console.log(newArr1)



// const newArr1 = new Array ()
// for(let i =0; i<10; i++){
//   newArr1.push((i+1)*10)
// }
// console.log(newArr1)

// newArr1.forEach((num, i, arr) => {
//   console.log("data", num)
//   console.log("index", i)
//   console.log("array", arr)
//   console.log("--")
// })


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

// const arr19 = new Array(10)
//   .fill(0)
//   .map((_,i) => i + 1)
//   .map((n) => n+100)
//   .forEach((n)=> {console.log(n)})
// console.log(arr19)
const fruits = ["apple", "banana", "cherry"];

const result = fruits.map((fruit, i, arr) => {
  console.log("현재 요소:", fruit); // apple, banana, cherry
  console.log("현재 인덱스:", i);   // 0, 1, 2
  console.log("원본 배열:", arr);   // ["apple", "banana", "cherry"]
  return fruit.toUpperCase();
});

console.log(result);

console.log("////////////////////////////////////////")



//.2-----------------------------------------------------------------------
// .filter(() => 조건식이 ture) 인 값들만 모아서 *새로운 배열*로 리턴
//const array18 = new Array(10).fill(0)
//array18.forEach((_,i,arr) => {
//  arr[i] +=i + 1
//})
//console.log(array18)
const array21=new Array(10).fill(0)
array21.forEach((__,i,arr) => arr[i]=i+1)

const newArr21=array21.filter((num,i,arr) => num%2===0)



//// 짝수만 거르기
//const newarr18 = array18.filter((num, i, arr) => {return num %2 ===0})
console.log(newArr21)
//============================================================================================================
// .some(() => 조건식)
// 배열에 조건식을 만족하는 값이 존재하면 ture, 아니면 false
// filter 와의 차이점

//const arr20 = new Array(10)
//  .fill(0)
////  .map((_,i) =>   i +1)
////
//const isSeven = arr20.some((num,i,arr) => num % 7 === 0)
const arr22=new Array(10).fill(0).map((_,i) => i+1)
const isNine = arr22.some((num, i, arr) => num%9===0)
console.log(isNine)


////// .find(() => {})
//  // 조건식에 만족하는 첫 번 때 값을 반환
//const Seven = arr20.find((num,i,arr) => num % 7 === 0)
const Nine = arr22.find((num, i, arr) => num%9===0)
console.log(Nine)

////// .findLast(() => {})
//  // 조건식에 만족하는 마지막 값을 반환
//const SevenLast = arr20.findLast((num,i,arr) => num % 7 === 0)
//





////// .reduce((누적값,현재값, 인덱스, 원본배열) => {},초기값) 
//  // 
// .reduce((누적값, 현재값, 인덱스, 원본배열) => 리턴값, 초기값)
// 1~10까지의 모든 값을 더한다.


let result1= new Array(20).fill(0).map((_,i)=> i+1).reduce((prev, next) => prev+next, 0)
console.log(result1)


// const animals = [
//   {name: "야옹이", age: 20},
//   {name: "누렁이", age: 7},
//   {name: "점박이", age: 3},
//   {name: "얼룩이", age: 10},
// ]
const animals = [
  {name: "lee",age: 10},
  {name: "lee young",age: 20},
  {name: "lee seo",age: 15},
  {name: "lee yoon",age: 60}
]

const somArr=animals.reduce((prev,cur,i,arr) => {
  if(cur.age >15){
    prev.push(cur.name)
  }
  return prev
},[])


// const someArr = animals.reduce((prev, cur, i, arr) => {
//   if(cur.age > 15){
//     prev.push(cur.name)
//   }
//   return prev
// }, [])
console.log(somArr)