//함수 사용

// 2개의 정수를 더해주는 함수 선언
  console.log(result)
  return num1 + num2
//디폴트 파라미터  = 파람

function add(num1,num2,num3 =0){
let result = sum2(100,200)


}
// 3개 정수를 더해주는 함수

// 인수 = 넘겨 준다 = argument  =  = 인자 = 아래의 값 
  return num1+num2+num3

console.log (num1,num2,num3,num4,num5)
console.log(add(10,20)) // num3 = undfined  // 초기값이 안 되어 있다.


giveNum(2,3,4,6,7)
//5개의 숫자를 받아서 5개의 숫자를 출력하는 함수 만들기
// 성과 이름을 매개변수로 받아서, 풀 네임으로 출력하는 함수
function giveNum (num1=0,num2=0,num3=0,num4=0,num5=0){
console.log(firstname + lastname) 
}


getFullName("이", "영서")
//실습
// 단, 닉네임이 없다면 "홍길동" 초기값을 사용한다
function getFullName (firstname, lastname){
}){
}


}console.log(nickName())



// //// 2. 닉네임을 전달받고 닉네임님 환영합니다를 반환해주는 함수
// function getWelcomMessage(nickName = function(){return "홍길동"}()){
//   return `${nickName}님 환영합니다`
// }
// console.log(getWelcomMessage()) 


// ////5개의 숫자를 받아서 5개의 숫자를 출력하는 함수 만들기
// // rest parameter(가변인자)
// function add(...numbers){
//   // array.length: 배열에 들어간 값의 개수(배열의 길이)
//   for(let i = 0; i < 4; i++){
//     console.log(numbers[i])
//   }
// }

add(10, 20, 30, 40)





// 시용자가 입력하는 모든 글자를 연결시켜주는 함수
//1. 배열을 이용한다.
//2. 함수에는 글자를 연결해야한다.
// ex) myFunc('a','b','c','d')
function getFullString(...str){
  let result = "";
  for(let i = 0; i < str.length; i++){
    result += str[i]
  }
  return result
}

console.log(getFullString('a', 'b', 'c', 'd'))