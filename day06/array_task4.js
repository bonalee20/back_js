// 골드 8교시
// 1. 1~10까지 배열에 담고 값이 5보다 크다면 값을 2배로 변경 후 출력하기
// .from(): 유사 배열 객체 -> 배열
// const arr1 = Array
//   .from({length : 10}, (value, key) => key + 1)
//   .map((num) => num > 5 ? num * 2 : num)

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
