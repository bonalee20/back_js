// rest parameter(가변 인자)
const add = (...numbers) => {}

// 1. spread문법 (ES6)
// 객체를 위한 문법
const animals = {
  cat: "야옹이",
  dog: "누렁이",
  cow: "얼룩이",
  tiger: "어흥이"
}

// 2. 기존 객체에서 cat을 지우고 다른 모든 프로퍼티를 가져와서
// 추가적으로 데이터를 넣을 때, 굉장히 불편함이 있다.
// const newAnimals = {
//   dog: animals.dog,
//   cow: animals.cow,
//   tiger: animals.tiger,
//   bird : "펄럭이"
// }

// 3. 문제를 해결하기 위해서, 비구조화할당+스프레드로 문제를 해결
const {cat, ...newAnimals} = animals
newAnimals.bird = "펄럭이"

// 4. 객체의 특성
// key 값이 있으면 수정
// animals.dog = "점박이"
// key 값이 없으면 추가
// animals.bird = "펄럭이"
console.log(newAnimals)

// 5. 프로퍼티를 지우고 새로운 객체를 만들 때도 편하기 지울 수 있다.
// const removeCatAnimals = {
//   dog: animals.dog,
//   cow: animals.cow,
//   tiger: animals.tiger
// }

// const {cat, ...removeCatAnimals} = animals
// console.log(cat)
// console.log(removeCatAnimals)

// 6. 스프레드 문법을 이용한 2개의 객체를 합치는 방법
const user = {
  name : "홍길동",
  age : 20
}

const hobbies = {
  soccer: "축구",
  baseBall : "야구"
}

const newUser = {
  ...user,
  ...hobbies
}

const user2 = {...user, name: "장보고"}
console.log(user2)

// 7. 배열도 사용이 가능
// const arr1 = [1, 2, 3]
// const arr2 = [4, 5, 6]
// const arr3 = [7, 8, 9]

// const newArr = arr1.concat(arr2, arr3)
// 권장하지 않는 방식(강사의 개인적인 의견)
// const newArr = [...arr1, ...arr2, ...arr3] 
// console.log(newArr)

// 8. .flat(): 다차원 배열을 평탄화 시켜주는 메서드(ES10)
const arr = [[10], [20, [30, 40], 50, [60, [70, 80]]]].flat(3)
console.log(arr)

// 9. 배열에서 최솟값과 최댓값을 구하기
let min = Math.min(...arr)
let max = Math.max(...arr)

// 기존 알고리즘
// let max = arr[0]
// let min = arr[0]
// for(let num of arr){
//   if(num > max){
//     max = num
//   }else if(num < min){
//     min = num
//   }
// }

console.log(`최솟값: ${min}, 최댓값: ${max}`)