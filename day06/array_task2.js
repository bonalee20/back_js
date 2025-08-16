// 브론즈
// 1. 1~10까지 누적합 구하기
let result = new Array(10)
  .fill(0)
  .map((_,i) => + i +1)
  .reduce((pre, next, i, arr) => pre + next, ) //10000 = 초기값

console.log(result)


// 2. 1~50까지 담고, 홀수만 다시 배열에 담은 후 출력하기
const arr2 = new Array(50)
  .fill(0) 
  .map((_,i) => i +1) // 1~50 담는 코드
  .filter((num, i, arr) => {return num %2 ===1}) //
console.log(arr2)

// 3. 1~50까지 짝수만 배열에 담고 배열 안에 값에 3을 곱한 후 변경된 값을 출력하기

const threetime = i

const arr3 = new Array(50)
  .fill(0) 
  .map((_,i) => i +1)
  .filter((num, i, arr) => {return num %2 ===0})
  .map((_,i) => i*3)
console.log(arr3)

