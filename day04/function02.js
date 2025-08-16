// 즉시 실행함수(익명함수)
// ()()
// (function(){
//   console.log("나 정말 바로 실행됐어?😎")
// })()

// 화살표 함수(ES6)
// function a(매개변수1, ...){}
// const a = (매개변수1, ...) => {}

// 브론즈
// ※출력이라는 단어가 없다면, 모두 값을 반환한다.
// 1. 어떤 값을 받으면 어떤 값을 출력해주는 함수
// function showMessage(value){
//   console.log(value)
// }

// showMessage('엄살쟁이!😎')

// 2. 3개의 정수를 받아서 3개를 모두 빼주는 함수
// const subtract = (num1, num2 = 0, num3 = 0) => {
//   if(!num2 || !num3){
//     return "3개의 정수를 모두 입력하세요."
//   }
//   return num1 - num2 - num3
// }

// console.log(subtract(10, 30))

// 3. 1~10까지 모두 출력해주는 함수
// function printTo10(){
//   for(let i = 0; i < 10; i++){
//     console.log(i + 1)
//   }
// }

// printTo10()

// 4. 1~10까지 모든 값을 더해주는 함수
function addTo10(){
  let result = 0
  for(let i = 0; i < 10; i++){
    result += i + 1
  }
  return result
}

console.log(addTo10())

// 실버*
// 1. 홍길동을 n번 출력해주는 함수

// 홍길동 이라는 값을 저장한다
// 사용자의 선택에 의해 출력 횟수가 지정된다.
// function printHong(count){
//   let hong = "홍길동"
//   // count: 사용자가 입력한 횟수
//   for(let i = 0; i < count; i++){
//     console.log(hong)
//   }
// }

// printHong(10)

// 2. 사용자의 이름을 n번 출력해주는 함수
// function printNameToCount(name, count){
//   for(let i = 0; i < count; i++){
//     console.log(name)
//   }
// }

// printNameToCount("이영서", 3)

// 3. 문자열을 입력받고 원하는 문자의 개수를 찾아주는 함수
// ex) apple, p
// 예상 출력결과: 2
// .length : 문자열의 길이를 구하는 메서드

// "abcdefg" -> "a" + "b" + "c" + "d" + .. "g"
// 1. 사용자가 입력한 문자열 만큼(문자의 개수만큼) 반복문 수행
// 0부터 1씩 증가한다 -> 반복문(for문) -> 사용자가 입력한 문자열 길이만큼
// 같은지 아닌지 비교한다.
// 같으면 개수를 센다.
// 다르면 continue 다음으로(break를 사용하면 멈추니까 사용할 수 없다.)
// 찾은 개수를 반환한다(retrun)
// .charAt(인덱스): 문자열에서 해당 인덱스의 값을 반환해주는 메서드
function getCountByFoundText(content, c){
  let count = 0;
  for(let i = 0; i < content.length; i++){
    // content[i] === c && count++
    content.charAt(i) === c && count++
  }
  return count
}

let count = getCountByFoundText("간장공장공장장 간공장장", "장")
console.log(count)

// .indexOf(찾을 문자): 찾을 문자의 첫 번째로 만나는 문자의 인덱스를 반환하는 함수
// "캣닢에 취해있는 고고양이".indexOf("고")

///////////골드/////////////////////////////////////////////////////////////////////////////////////
// 1. 1~n까지 홀수만 출력해주는 함수
function printOdd(count){
  for(let i = 0; i < count; i++){
    let value = i + 1;
    if(value % 2 === 1) {console.log(`홀수: ${value}`)}
  }
}

printOdd(15)

// 2. 0~n까지 모두 더해주는 함수
// function getTotal(count){
//   let total = 0;
//   for(let i = 0; i < count; i++){
//     total += i + 1
//   }
//   return total
// }

// let result = getTotal(105)
// console.log(result)

// 3. 문자열을 입력받고 모든 문자를 뒤집어주는 함수
// ex) 입력: "apple"
// 출력: "elppa"
function reverseString(content){
  let str = ""
  for(let i = 0; i < content.length; i++){
    str += content.charAt(content.length - 1 - i)
  }
  return str
}

console.log(reverseString("apple"))

///////골드2////////////day04///////////////////////////////////////////////////////////////

//1. 값을 2개로 전달 받아서, 큰 값과 작은 값을 알려주는 함수 -> num1-num2가 음수면 1번 크다
//-- 매개변수 2개
//-- 매개 변수를 비교하는 함수 
// early return = 예외 조건식 먼저 = 방어 코드
function showBignum(num1,num2){
  if(num1 === num2){return;}

  if(num1-num2>0){
  console.log(`${num1}이 ${num2}보다 크다`)
  }
else{
  console.log(`${num1}이 ${num2}보다 작다`)
}
}
showBignum(1,3)


// 2. 무작위로 값(0,1)을 넘길 때 1의 개수와 0의 개수를 알려주는 함수
// ex) myFunc(0, 0, 1, 1, 0, 0, 1, 0, 1, 1)
// 출력예시: 0의 개수 5개, 1의 개수 4개

//-- 무작위로 값을 매개변수로-> 어떻게 전체 개수를 찾을 수 있까? = 가변인자 rest parameter
//-- 함수를 통해 0과 1의 개수를 각각 알았다. -> 전체개수 에서 0 개수를 빼다?
//-- 출력을 한다. `0의 개수 ${zeros}개, 1의 개수 ${ones}개
function getZeroCountOneCount(...numbers){
  console.log(numbers)
}




// 3. 입력받은 3개의 정수중 짝수만 모두 더해주는 함수
//-- if문을 통해 3개 정수 중 짝수 찾기
//-- sum 을 통해 누적
//-- 함수로 감싸기
function addEven(...number){
  let sum=0;
  if(num1%2==0){
    sum+=num1
  }
  console.log(sum)
}
addEven(4,2,8)




/ 플레티넘
// 1. 입력한 문자열의 중복을 모두 제거해주는 함수
// ex) abcabcabcd -> abcd
// function removeRepeat(content){
//   let removedRepeatString = "";
//   for(let i = 0; i < content.length; i++){
//     let isRepeat = false;
//     for(let j = 0; j < removedRepeatString.length; j++){
//       if(removedRepeatString.charAt(j) === content.charAt(i)){
//         isRepeat = true
//       }
//     }
//     if(!isRepeat){
//       removedRepeatString += content.charAt(i)
//     }
//   }
//   return removedRepeatString
// }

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

//-----------------------------------------------------------------------------------------------
// 1. 한글을 정수로 바꿔주는 함수 ("일공이사" -> "1024")
// 2. 정수를 한글로 바꿔주는 함수 ("1024" -> "일공이사")
