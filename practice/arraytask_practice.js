// 브론즈
// // 1. 1~10까지 누적합 구하기
const total = new Array(10)
  .fill(0)
  .map((_,i)=>i=i+1)
  .reduce((prev,next,i,arr) => prev + next)
console.log(total)
// 2. 1~50까지 담고, 홀수만 다시 배열에 담은 후 출력하기
const fifty = new Array(50).fill(0)
fifty.forEach((num,i,arr) =>arr[i] = i+1)

let odd = num%2===1
const odds = fifty.filter((num) => num%2===1)
console.log(odds)

// // 3. 1~50까지 짝수만 배열에 담고 배열 안에 값에 3을 곱한 후 변경된 값을 출력하기

const 
