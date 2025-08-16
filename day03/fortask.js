// 재도전!
// 1. 1~10까지 반복 후 4,5,6만 출력하기
for (let i=1;i<=10;i++){
  if (i ===4 || i === 5|| i ===6){
    console(i)
  }
}


// 2. 1~7까지 반복후 이름을 7번 출력하기
let name = "홍길동"
for(let i = 0; i < 7 ; i++)


// 3. 1~100까지 반복 후 10의 배수만 출력하기
for (let i= 0;i<100 ; i++ )
  let value i +1 
  let isMultilpleofTen= (i+1) % 10 === 0;





// 실버
// 1. 0~9까지 반복 후 "12345678910" 출력하기
let result = "";
for(let i = 0; i < 10; i++) {
    console.log(i)
    result += (i+1)
}
console.log(result)

// 2. 1~10까지 반복 후 i 값이 홀수면 "홀수", 짝수면 "짝수"를 출력하기
for(let i = 0; i < 10;++i){
  if(i%2===0){
    console.log("홀수")
  }
  else{
    console.log("짝수")
  }
}




// 3. 1~20까지 중 3의 배수 출력하기
for(let i = 1; i < 20;++i){
  if(i%3===0){
    console.log(i)
  }
}

// 4. 1~100까지 누적합 구하기
let sum = 0;
for(let i = 1; i <= 100; i++) {
    sum += i
    // console.log(sum);
}
console.log(sum)



// 5. 1~100까지 홀수만 모두 더해서 출력하기
let add = 0;
for(let i = 1; i<=100; i += 2) {
   add += (i+1)
}
console.log(add)

// 6. 1~77까지 수 중 홀수의 개수 구하기
let count = 0;
for(let i = 0; i <= 77; i++) {
    if(i % 2 === 1) {
        count++
    }
}
console.log(count  + "개")
//------------------------------------------------------------------------
//1. 1~10까지 제곱값 구하기
let double = 0;
for (let i = 1; i <= 10;i++){
  double = i*i;
  console.log(double)
}
// 2. 1~5까지 반복 후 아래 결과를 출력
// true, false, true, false, true
let result = " ";
for(let i = 0; i < 10; i++) {
    result += i
    let isOdd = value %2===1;
    result += isOdd
    if(i=4){
      break
    }
    result +=", "
}
console.log(result)


for(let i = 0; i < 6; i++) {
  if(i % 2 === 0){
    
  }else if(i%2===1){

  }
console.log(bool)


// 3. 1~20중 10~15까지를 제외하고 출력하기 
//// *** 자바에서 < 연산 2개 동시에 안 됨 && 이용


// 골드
// 1. 1~10까지 제곱값 구하기
// 2. 1~5까지 반복 후 아래 결과를 출력
// true, false, true, false, true
// 3. 1~20중 10~15까지를 제외하고 출력하기 

// 플레티넘
// 1. 1~100까지 홀수만 더한 값과, 짝수만 더한 값의 차이를 구하기
// 1-100 반복한다
// 홀수만 3


// 2. "012340123401234" 출력하기 
// 3. 1~5까지 반복 후 "00001" 출력하기 

// 마스터 (별 찍기)
//     *
//    ***
//   *****
//  *******
// *********
for (let i = 0; i<5;){
  let value = i + 1;
  console
}