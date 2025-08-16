for(let i = 0; i < 5;i++){
  if(i==3){
    continue;
  }
  console.log(i)

}

// 5번을 반복해서  i 4일 때 종료
for(let i = 0; i < 5;++i){
  if(i==3){
    continue;
  }
  console.log(i)

}
// let 이  밖에 있어야 하는 이유 -> 반복문에서 불필요하게 반복됨
// 브론즈
//1. 1~10 중 5를 제외하고 출력
for(let i = 1; i < 11;++i){
    if(i==5){
    continue;
  }
  console.log(i)
}
//혹은
for(let i = 0 ; i < 10; i ++){
  if(i + 1 === 5){
    continue
  }
  else{
    console.log(i+1)
  }
}

//2. 10~1 을 출력//
for(let i = 10; i > 0 ;i--){
  console.log(i)
}

 // i-- 를 안 하는 이유 사람은 -- 보다 ++ 가 편합
for(let i = 0; i <= 10 ; i++){
  console.log(10-i)
}

//3. 짞수
for(let i= 0; i <= 100 ;i++){
  if(i%2===0){
    console.log(i)
  }
}

for(let i= 2; i <= 100 ;i+=2){
  console.log(i)
}

//재도전
//실버
// 실버
// 1. 0~9까지 반복 후 "12345678910" 출력하기
for(let i =0; i < 10 ; i++){
  console()
}
// 2. 1~10까지 반복 후 i 값이 홀수면 "홀수", 짝수면 "짝수"를 출력하기

// 3. 1~20까지 중 3의 배수 출력하기
// 4. 1~100까지 누적합 구하기
// 5. 1~100까지 홀수만 모두 더해서 출력하기
// 6. 1~77까지 수 중 홀수의 개수 구하기