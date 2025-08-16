// *얕은 복사
// const animals1 = {
//   cat: "야옹이",
//   dog: "누렁이",
//   cow: "얼룩이",
//   tiger: "어흥이"
// }

// const animals2 = animals1
// animals2.cat = "치즈냥이"

// console.log("animals1", animals1)
// console.log("animals2", animals2)

// *깊은 복사(1depth)
// - 복사본의 속성이 복사본이 만들어진 원본 객체와 
// 같은 참조(메모리 내의 같은 주소값)을 공유하지 않는 복사

// const arr1 = [10, 20, 30, 40]
// console.log(arr1)
// const arr2 = arr1.slice(0)
// arr2[0] = 100
// console.log(arr2)

// spread (1depth) 깊은 복사
const animals3 = {
  cat: "야옹이",
  dog: "누렁이",
  cow: "얼룩이",
  tiger: "어흥이"
}

const animals4 = {...animals3}
animals4.cat = "치즈냥이"

// 깊은 복사 (1depth)
const animals5 = Object.assign(animals3)
animals5.cat = "검둥냥이"
// console.log("animals3", animals3)
// console.log("animals4", animals4)
// console.log("animals5", animals5)

// 2depth -> 재귀함수, lodash, fast-copy
const user3 = {
  name : "홍길동",
  age : 20,
  address : {
    city : "경기도 성남시"
  }
}

const user4 = {...user3}
user4.address.city = "서울시 강남구"

// console.log(user3.address.city)
// console.log(user4.address.city)

// in: 맴버쉽 연산자
// 객체에 "key"가 존재하는지 확인하는 연산자
const arr3 = ["홍길동", "장보고", "이순신"]
const animals6 = {
  cat: "야옹이",
  dog: "누렁이",
  cow: "얼룩이",
  tiger: "어흥이"
}

// 객체에 "value"가 포함되어 있는지 확인하는 메서드
console.log(arr3.includes("홍길동"))
console.log(0 in arr3)
console.log("cat" in animals6)
console.log("tiger" in animals6)

// keys, values, entries
console.log(Object.keys(animals6)) 
console.log(Object.values(animals6)) 
console.log(Object.entries(animals6))
console.log(Object.entries(animals6).flat())
console.log(Object.values(animals6)) 