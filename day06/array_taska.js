// 브론즈
// 1. 1~10까지 누적합 구하기
const total = new Array(10)
  .fill(0)
  .map((_, i) => i + 1)
  .reduce((prev, current) => prev + current)
console.log(total)

// 2. 1~50까지 담고, 홀수만 다시 배열에 담은 후 출력하기
const arr1 = new Array(50)
  .fill(0)
  .map((num, i) => i + 1)
  .filter((num) => num % 2 === 1)

for(let odd of arr1){
  console.log(odd)
}

// 3. 1~50까지 짝수만 배열에 담고 배열 안에 값에 3을 곱한 후 변경된 값을 출력하기
const arr2 = new Array(50)
  .fill(0)
  .map((num, i) => i + 1)
  .filter((num) => num % 2 === 0)
  .map((num) => num * 3)
  .forEach((num) => {console.log(num)})

// 배열의 메서드
// 문자열을 반대로 출력하기
// "apple" -> "elppa"
// 1. .reverse() 사용
console.log("apple".split("").reverse().join(""))

// 2. .reduce() 사용
console.log("apple".split("").reduce((prev, curr) => curr + prev))