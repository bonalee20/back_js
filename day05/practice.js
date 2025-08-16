//함수//





// 골드2
// 1. 값을 2개 전달 받아서, 큰 값과 작은 값을 알려주는 함수 
function showBigSmallnum (num1,num2){
  if (num1===num2){
    return 
  }
  if(num1>num2){
    console.log(`${num1}이 ${num2}보다 크다`)
  }else{
    console.log(`${num1}이 ${num2}보다 작다`)
  }
}
showBigSmallnum(99,90)
// 2. 무작위로 값(0,1)을 넘길 때 1의 개수와 0의 개수를 알려주는 함수
// ex) myFunc(0, 0, 1, 1, 0, 0, 1, 0, 1, 1)
function countZeroAndOne(...number){
  let zerocount=0;
  let onecount =0;
  for(let i=0;i<number.length;i++){
    oneCount +=number[i]
  }
  console.log(sum)
}
countZeroAndOne(0,0,0,1)

// 출력예시: 0의 개수 5개, 1의 개수 4개
// 3. 입력받은 3개의 정수중 짝수만 모두 더해주는 함수
//-- if문을 통해 3개 정수 중 짝수 찾기
//-- sum 을 통해 누적
//-- 함수로 감싸기



//3. 문자열을 입력받고 원하는 문자의 개수를 찾아주는 함수

//// 플레티넘
////1. 입력한 문자열의 중복을 모두 제거해주는 함수
 ex) abcabcabcd -> abcd
 function removeRepeat(content){
   let removedRepeatString = "";
   for(let i = 0; i < content.length; i++){
     let isRepeat = false;
     for(let j = 0; j < removedRepeatString.length; j++){
       if(removedRepeatString.charAt(j) === content.charAt(i)){
         isRepeat = true
       }
     }
     if(!isRepeat){
       removedRepeatString += content.charAt(i)
     }
   }
   return removedRepeatString
 }

// let result4 = removeRepeat("abcabcabcd")
// console.log(result4)


// "문자열".includes(찾을 문자): 찾으면 true, 찾지 못하면 false
// function removeRepeat(content){
//   let removedRepeatString = "";
//   for(let i = 0; i < content.length; i++){
//     if(!removedRepeatString.includes(content.charAt(i))){
//       removedRepeatString += content.charAt(i)
//     }
//   }
//   return removedRepeatString
// }

// let result4 = removeRepeat("abcabcabcd")
// console.log(result4)


// 2. 입력한 값이 정수인지 실수인지 알려주는 함수
// ex) myFun(1.7)
// 출력예시: 실수
// ex) myFun(3)
// 출력예시: 정수

