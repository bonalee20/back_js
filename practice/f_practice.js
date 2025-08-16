// 다시 풀기 ---------------------------------------------------------------------///

// 3. 문자열을 입력받고 모든 문자를 뒤집어주는 함수
// 문자의 인덱스를 값을 저장하고 ->for문과 변수에 저장
// 반대로 출력
function reverseString(content) {
  let str = ""
  for(let i=0;i<content.length;i++){
    str += content.charAt(content.length - 1 - i)
  }
  return str
}
console.log(reverseString("apple"))


// // 골드2
// // 1. 값을 2개 전달 받아서, 큰 값과 작은 값을 알려주는 함수 
// // 함수 ( a,b ) ->   큰값 변수, 작은 값 변수 비교 
// function findBigSmall(num1, num2){
//   let bignum1 = num1>num2
//   if(bignum1){
//     return(`${num1} 더 크다`)
//   }else if(num1<num2){
//     return(`${num2} 더 크다`)
//   }else{
//     return("값이 같습니다.")
//   }
// }

// let answer = findBigSmall(11,22)
// console.log(answer)


// 3. 입력받은 3개의 정수중 짝수만 모두 더해주는 함수

function addEven(...numbers){
  console.log(typeof numbers)
  let total = 0
  for(let i=0;i<numbers.length;i++){
    if(numbers[i]%2===0){
      total +=numbers[i]
    }
  }
  return total
}
console.log(addEven(2,3,4))

// function getEvenTotal(...numbers){
//   let evenTotal = 0
//   for(let i = 0; i < numbers.length; i++){
//     // if(true 또는 false로 취급되는 값){}
//     if(numbers[i] % 2 == 0){
//       evenTotal += numbers[i]
//     };
//   }
//   return evenTotal
// }

// let result3 = getEvenTotal(11, 15, 20)
// console.log(result3)


const getFull = (lastName+firstName, callback) => {
  callback(lastName+firstName)
}
getFullName("lee","youngseo", (fullname)=>{
  console.log(fullname)
} )