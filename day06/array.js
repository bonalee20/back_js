//array의 메서드
// 배열의 선언
const arr1 = []
const arr2 = new Array()
const arr3 = new Array(10);
const arr4 = Array.of(10,20,30);

// 초기값을 채울 떄 사용하는  ( 칸 수를 알고 있을 때 )
//.fill
console.log(arr3.fill(0))
console.log(arr4)

//.length: 배열의 길이를 리턴해 준다
console.log(arr4.length)

// 문자열 메서드
//.split(값): 전달된 값을 기준으로 잘라서 배열을 리턴한다.
const phone = "010-9999-3333"
console.log(phone.split("-"))


const splitPhone = phone.split("-")

//.join(): 전달된 기준으로 붙여서 문자열로 리턴함
console.log(splitPhone.join(""))
console.log(splitPhone.join("*"))



const hangle = "가나다라마바사"
console.log(hangle.split("").join(","))


//.replace(찾을 값, 바꿀 값) : 처음만 대체되다 , return 타입
const food ="마라탕"
const replaceFood = food.replace("탕","샹궈")

console.log(replaceFood)
//.replaceAll(찾을 값, 바꿀 값) : 모두 대체되다
const note ="내가 그린 기린, 너가 그린 기린"
const replaceNote =note.replaceAll("기린","zoo")
console.log(replaceNote)

//.push() : 값을 추가 (새로운 길이를 리턴)
const arr5 = new Array(5).fill(0)
console.log(arr5.length)
console.log(arr5.push(10))
console.log(arr5.length)

//.concat() : 여러개의 배열을 합쳐서 새로운 배열로 리턴해주는 매서드
const arr6 = ["홍길동", "고길동", "둘리"]
const arr7 = ["김철수", "고희동"]

const arr8 = arr6.concat(arr7)
console.log(arr8)

console.log("============================================")
// ----------------------------------------------------------------------------------------------------------
//.pop() : 마지막 값을 삭제하고 그 값을 반환하는 메서드
const removedE1 = arr8.pop()
console.log(removedE1)
console.log(arr8)

//.unshift(): 새로운 값을 배열의 만 앞에 추가한 후 추가된 배열의 길이를 리턴하는 메서드
const arr9 = [10,20,30,40,50]
const newLength = arr9.unshift(60) //추가된 배열의 길이
console.log(arr9)

console.log("============================================")
//.shift() :배열의 맨 앞의 값을 삭제하고, 삭제한 값을 반환해주는 메서드
const removedfirstE1 = arr9.shift()
console.log(removedfirstE1)
console.log(arr9)

console.log("============================================")
//.slice(시작 인덱스, 종료 인덱스) : 시작 인덱스부터 종료 인덱스까지 값을 잘라서 얕은 복사 후 배열을 리턴한다
// -->slice(start?: number, end?: number): number[]  -->  마지막 값은 표함하지 않음
const arr10 = [10,20,30,40]
const arr11 = arr10.slice(1,3)
const arr12 = arr10.slice(3) // end 값을 전달하지 않으면 끝까지
const arr13 = arr10.slice(-2) // 뒤에서 두번째부터 끝까지
const arr14 = arr10.slice(-4,-2) // 뒤에서 4번째부터 2번째 까지
console.log(arr11)
console.log(arr12)
console.log(arr13)
console.log(arr14)


console.log("============================================")
//.splice(인덱스, 지울 개수, ...추가할 값):
// 인덱스 부터 지울 개수만큼 지우고, 그 값을 리턴한다.
//또한 추가할 값이 있으면 원본 배열에 해당 인덱스부터 값을 추가한다.
// 수정
const arr15 = Array.of(10,20,30,40,50)
console.log(arr15.splice(1,3,100,200,300)) // 지우는 것
console.log(arr15) // 지우고 추가됨
console.log(arr15.splice(2,1,3000)) // 지우는 것
console.log(arr15) // 지우고 추가됨

console.log("============================================")


//.sort:정렬
const arr16 = [100,150,15,200,650,700,25,40];
arr16.sort((a,b) => a-b)  // 오름차순
arr16.sort((a,b) => b-a)  // 내림차순
//콜백함수:() => {필요시 return a}
//콜백함수:() => a 
// 중괄호&&리턴 키워드를 생략시 통째로 return 값
console.log(arr16)
const newArr1 = new Array()
for(let i = 0; i < 10; i++){
  newArr1.push((i + 1) * 10)
}

// console.log(newArr1)

// .forEach((data, index, array) => {})
// 배열을 순차적으로 접근하여, 데이터, 인덱스, 배열의 값을 매개변수로 받는다.
// 비즈니스 로직만 수행하고 리턴은 하지 않는다.
// 따라서 배열의 반복문이다

 newArr1.forEach((num, i, arr) => {
   console.log("data", num)
   console.log("index", i)
   console.log("array", arr)
 })

 console.log(newArr1)
 newArr1.forEach((num, i, arr) => {
   arr[i] = num + 100
 })
 console.log(newArr1)
 [ 10, 20, 30, 40, 50, 60, 70, 80, 90, 100 ]

// let result = 0
// newArr1.forEach((num, i, arr) => {
//   result += num
// })
// console.log(result)

// newArr1.forEach((_, i) => {
//   console.log(i)
// })
