
// 두 수를 더해서 출력하기
// const add = (num1, num2, callback) => {
//   callback(num1 + num2)
// }

// add(10, 20, (result) => {
//   console.log(result)
// })

// 1. 두 정수의 곱셉 결과를 출력
// const getMultipleBy2 = (num, callback) => {
//   callback(num * 2)
// }

// getMultipleBy2(10, (result) => {
//   console.log(result)
// })

// 2. 정수 하나를 받아서 홀수인지 짝수인지 확인 후 출력
// const checkOddOrEven = (num, callback) => {
//   callback(num % 2 === 0 ? "짝수" : "홀수")
// }

// checkOddOrEven(11, (isOddOrEven) => {
//   console.log(isOddOrEven)
// })


// 3. 
// 결제 상품 이름과 결제 상태(boolean)를 전달 받아서
// 결제 상태가 true라면 "결제완료"를 출력,
// 결제 상태라 false라면 "결제취소"를 출력
// const pay = (productName, state, callback) => {
//   callback(state ? `${productName} 결제완료` : `${productName} 결제취소`)
// }

// pay("에어컨", true, (paymentStatement) => {
//   console.log(paymentStatement)
// })

// 4.
// 두 정수의 값 중 작은 값을 반환하여 출력
// const getMin = (num1, num2, callback) => {
//   if(num1 == num2){
//     callback(-1)
//   }else if(num1 > num2){
//     callback(num2)
//   }else{
//     callback(num1)
//   }
// }

// getMin(10, 20, console.log)

// 기능3, 함수3
// 5. 정수 1개를 받아서 
// 짝수라면 *2
// 홀수라면 /2
// 를 연산한 후 출력
const checkOddOrEven2 = (num, callback) => {
  let isEven = num % 2 === 0 ? true : false;
  callback(num, isEven)
}

const getResult = (num, isEven, callback) => {
  callback(isEven ? num * 2 : num / 2)
}

checkOddOrEven2(11, (num, evenState) => {
  getResult(num, evenState, console.log)
})

