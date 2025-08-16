// 인트로 10분
// 1. 1부터 10까지
// for(let i = 0; i < 10; i++){
//   let result = i + 1
//   console.log(result)
// }

// 2. 이름을 5번 호출하기
// let name = "홍길동"
// for(let i = 0; i < 5; i++){
//   // let name = "홍길동"
//   console.log(name)
// }

// 브론즈 12분
// 1. 1~10중 5를 제외하고 출력
// i === 5 continue
// for(let i = 0; i < 10; i++){
//   if(i + 1 === 5){
//     continue;
//   }else{
//     console.log(i + 1)
//   }
// }

// 2. 10~1을 출력하기
// for(let i = 10; i > 0; i--){
//   console.log(i)
// }
// for(let i = 0; i < 10; i++){
//   console.log(10 - i)
// }

// 3. 1~100까지 짝수만 출력하기
// for(let i = 0; i < 100; i++){
//   let even = (i + 1) % 2 === 0
//   if(even){
//     console.log(i + 1)
//   }
// }

// for(let i = 0; i <= 100; i+=2){
//   console.log(i)
// }

// for(let i = 0; i <= 50; i++){
//   if(i == 0) { continue; }
//   console.log(i * 2)
// }

// 재도전!
// 1. 1~10까지 반복 후 4,5,6만 출력하기
// for(let i = 1; i <= 10; i++){
//   if(i === 4 || i === 5 || i === 6){
//     console.log(i)
//   }
// }

// 2. 1~7까지 반복후 이름을 7번 출력하기
// let name = "홍길동"
// for(let i = 0; i < 7; i++){
//   console.log(name)
// }

// 3. 1~100까지 반복 후 10의 배수만 출력하기
// for(let i = 0; i < 100; i++){
//   let value = i + 1
//   let isMultipleOfTen = value % 10 === 0;
//   if(isMultipleOfTen){
//     console.log(value)
//   }
// }

// 실버
// 1. 0~9까지 반복 후 "12345678910" 출력하기
// let result = "";
// for(let i = 0; i < 10; i++){
//   result += (i + 1)
// }
// console.log(result)

// 2. 1~10까지 반복 후 i 값이 홀수면 "홀수", 짝수면 "짝수"를 출력하기
// for(let i = 0; i < 10; i++){
//   let result = (i + 1) % 2 === 1 ? "홀수" : "짝수"
//   console.log(result)
// }

// 3. 1~20까지 중 3의 배수 출력하기
// for(let i = 0; i < 20; i++){
//   let isMultipleOfThree = (i + 1) % 3 === 0;
//   if(isMultipleOfThree){
//     console.log(i + 1)
//   }
// }

// 4. 1~100까지 누적합 구하기
// let result = 0;
// for(let i = 0; i < 100; i++){
//   result += (i + 1);
// }
// console.log(`1~100까지의 합: ${result}`)

// 5. 1~100까지 홀수만 모두 더해서 출력하기
// let oddTotal = 0
// for(let i = 0; i < 100; i++){
//   let value = i + 1
//   let isOdd = value % 2 === 1
//   if(isOdd){
//     oddTotal += value
//   }
// }
// console.log(oddTotal)

// 6. 1~77까지 수 중 홀수의 개수 구하기
// let count = 0;
// for(let i = 0; i < 77; i++){
//   let value = i + 1;
//   let isOdd = value % 2 === 1;
//   // count += isOdd
//   isOdd && count++
// }
// console.log(count)

// 골드
// 1. 1~10까지 제곱값 구하기
// for(let i = 0; i < 10; i++){
//   let value = i + 1;
//   console.log(value * value)
// }

// 2. 1~5까지 반복 후 아래 결과를 출력
// true, false, true, false, true
// let result = "";
// for(let i = 0; i < 5; i++){
//   let value = i + 1;
//   let isOdd = value % 2 === 1;
//   result += isOdd
//   if(i == 4){
//     break
//   }
//   result += ", "
// }

// console.log(result)

// 3. 1~20중 10~15까지를 제외하고 출력하기 
// for(let i = 0; i < 20; i++){
//   let value = i + 1;
//   let condition = 10 <= value && value <= 15;
//   if(condition){ continue; }
//   console.log(value)
// }

// 플레티넘
// 1. 1~100까지 홀수만 더한 값과, 짝수만 더한 값의 차이를 구하기
// let oddTotal = 0;
// let evenTotal = 0;

// for(let i = 0; i < 100; i++){
//   let value = i + 1
//   let isOdd = value % 2 === 1
//   if(isOdd){
//     oddTotal += value
//   }else {
//     evenTotal += value
//   }
// }

// let result = `홀수의 총합: ${oddTotal}, 짝수의 총합: ${evenTotal}, 차이: ${evenTotal - oddTotal}`;
// console.log(result)

// 2. "012340123401234" 출력하기
// let result2 = "" 
// for(let i = 0; i < 15; i++){
//   result2 += i % 5
// }
// console.log(result2)

// 3. 1~5까지 반복 후 "00001" 출력하기 
// let result = ""
// for(let i = 0; i < 5; i++){
//   if(i === 4){
//     result += 1;
//     break
//   }
//   result += 0
// }

// console.log(result)


// 마스터 (별 찍기)
//     *
//    ***
//   *****
//  *******
// *********
let result = "";
for(let i = 0; i < 5; i++){
  let value = (i + 1) * 2 - 1;
  let rowResult = "";

  for(k = 0; k < 5 - i; k++){
    rowResult += " "
  }

  for(let j = 0; j < value; j++){
    rowResult += "*"
  }
  
  if(i === 4) {
    result += rowResult
    break;
  }
  
  result += rowResult + "\n"
}

console.log(result)

