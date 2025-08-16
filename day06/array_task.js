
// .forEach() 실습
// 1. 1~10까지 배열에 담고 1~10까지 출력하기
const arr1 = new Array(10).fill(0)
arr1.forEach((num, i, arr) => {
  arr1[i] = i+1
  console.log(arr1[i])
})

// 2. "홍길동", "김철수", "김영희"를 배열에 담고 이름의 "님"을 붙여서 출력하기
const arr2 = Array.of("홍길동","김철수","김영희")
arr2.forEach((name) => {
  console.log(name+"님")
})

//3.10~1까지 배열에 추가한 후 3의 배수만 배열에 담아 출력하기
//arr3 = [10,9,8,7,6,5,4,3,2,1]

const arr3 = new Array(10).fill(0)
arr3.forEach((num,i,arr) => {
  arr[i] += arr.length - i 
})
console.log(arr3)
const isThree = (n) => n % 3 ===0
const isSort = (a, b) => a - b 
const newarr3 = arr3.filter(isThree).sort(isSort)
//const newarr3 = arr3.filter((num, i, arr) => {return num %3 ===0})
//console.log(newarr3)
//console.log(newarr3.sort((a, b) => a - b)) 

console.log(newarr3)


// .map(() => {})
// 배열의 값을 순차로 접근하여 콜백함수의 리턴된 값을 모아 **새로운 배열**로 반환
// 배열의 수정
// 매개변수가 1개라면 소괄호 생략이 가능하다.


const arr4 = new Array(10).fill(0).map((zero,i) => zero + i +1)
console.log(arr4)
