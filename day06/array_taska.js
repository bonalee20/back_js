// // 브론즈1
// // 1. 1~10까지 누적합 구하기
// const total = new Array(10)
//   .fill(0)
//   .map((_, i) => i + 1)
//   .reduce((prev, current) => prev + current)
// console.log(total)

// // 2. 1~50까지 담고, 홀수만 다시 배열에 담은 후 출력하기
// const arr1 = new Array(50)
//   .fill(0)
//   .map((num, i) => i + 1)
//   .filter((num) => num % 2 === 1)

// for(let odd of arr1){
//   console.log(odd)
// }

// // 3. 1~50까지 짝수만 배열에 담고 배열 안에 값에 3을 곱한 후 변경된 값을 출력하기
// const arr2 = new Array(50)
//   .fill(0)
//   .map((num, i) => i + 1)
//   .filter((num) => num % 2 === 0)
//   .map((num) => num * 3)
//   .forEach((num) => {console.log(num)})



// 실버 1 
// 1. 10, 20, 30, 40, 50 값을 넣고 내림차순 정렬 후 출력
// 2. 1~30까지 배열에 담고 홀수 값들만 *를 붙여서 출력
// 예상 출력 결과 1*3*5*7*9....
// 3. 2번의 결과값을 받아 "*"을 모두 제거한 후 배열로 담아
// 기존의 값을 2배로 변경 후 출력


// 골드1
// 1. 1~10까지 배열에 담고 값이 5보다 크다면 값을 2배로 변경 후 출력하기
// 2. 전화번호를 파라미터로 받아서 파싱하기
// 입력 예시) 010-1234-5678
// 출력 예시) 010-****-5678




////////////////////////////////////////////////////////////////
// 실버
// // 1. 10, 20, 30, 40, 50 값을 넣고 내림차순 정렬 후 출력
// // Array.of(10, 20, 30, 40, 50).sort((a, b) => b - a).forEach((n) => {console.log(n)})

// // 2. 1~30까지 배열에 담고 홀수 값들만 *를 붙여서 출력
// // 예상 출력 결과 1*3*5*7*9....
// const arr2 = new Array(30).fill(0).map((_, i) => i + 1).filter((n) => n % 2 === 1).join("*")
// console.log(arr2)

// // 3. 2번의 결과값을 받아 "*"을 모두 제거한 후 배열로 담아
// // 기존의 값을 2배로 변경 후 출력
// const arr3 = arr2.split("*").map((n) => n * 2).forEach((n) => {console.log(n)})


///////////////////////////////////////////////////////////////////////////////

// 골드
// 1. 1~10까지 배열에 담고 값이 5보다 크다면 값을 2배로 변경 후 출력하기
// .from(): 유사 배열 객체 -> 배열
//  const arr1 = Array
//    .from({length : 10}, (value, key) => key + 1)
//    .map((num) => num > 5 ? num * 2 : num)

// console.log(arr1)

// 2. 전화번호를 파라미터로 받아서 파싱하기
// 입력 예시) 010-1234-5678
// 출력 예시) 010-****-5678

// 알고리즘
// 1. 전화번호를 받는다.
const phone = "010-1234-5678"

// 2. "-"을 기준으로 자른다 .split("-") -> ["010", "1234", "5678"]
const phoneArray = phone.split("-")
console.log(phoneArray)

// 3. .map()을 사용해서 index가 1번이라면 값을 바꾼다. 
const parsedPhone = phoneArray.map((num, idx) => idx == 1 ? "*".repeat(4) : num)
console.log(parsedPhone)

// 4. 문자열로 다시 연결한다. .join("-")
const parsedPhoneNumber = parsedPhone.join("-")
console.log(parsedPhoneNumber)

// 5. 함수로 만든다.
const parsePhone = (콜) => {
  const phoneArray = phone.split("-")
  const parsedPhone = phoneArray.map((num, idx) => idx == 1 ? "*".repeat(4) : num)
  const parsedPhoneNumber = parsedPhone.join("-")
  return parsedPhoneNumber
}

console.log(parsePhone("010-7777-8888"))




