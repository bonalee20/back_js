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
// function addTo10(){
//   let result = 0
//   for(let i = 0; i < 10; i++){
//     result += i + 1
//   }
//   return result
// }

// console.log(addTo10())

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
// function getCountByFoundText(content, c){
//   let count = 0;
//   for(let i = 0; i < content.length; i++){
//     // content[i] === c && count++
//     content.charAt(i) === c && count++
//   }
//   return count
// }

// let count = getCountByFoundText("간장공장공장장 간공장장", "장")
// console.log(count)

// .indexOf(찾을 문자): 찾을 문자의 첫 번째로 만나는 문자의 인덱스를 반환하는 함수
// "캣닢에 취해있는 고고양이".indexOf("고")

// 골드
// 1. 1~n까지 홀수만 출력해주는 함수
// function printOdd(count){
//   for(let i = 0; i < count; i++){
//     let value = i + 1;
//     if(value % 2 === 1) {console.log(`홀수: ${value}`)}
//   }
// }

// printOdd(15)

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
// function reverseString(content){
//   let str = ""
//   for(let i = 0; i < content.length; i++){
//     str += content.charAt(content.length - 1 - i)
//   }
//   return str
// }

// console.log(reverseString("apple"))

// 골드2
// 1. 값을 2개 전달 받아서, 큰 값과 작은 값을 알려주는 함수 
// function getMinMax(num1, num2){
//   // early return -> 방어코드
//   if(num1 === num2) { return -1; }

//   if(num1 > num2){
//     return `작은 값: ${num2}, 큰 값: ${num1}`;
//   }else{
//     return `작은 값: ${num1}, 큰 값: ${num2}`;
//   }
// }

// 2. 무작위로 값(0,1)을 넘길 때 1의 개수와 0의 개수를 알려주는 함수
// ex) myFunc(0, 0, 1, 1, 0, 0, 1, 0, 1, 1)
// 출력예시: 0의 개수 5개, 1의 개수 5개
// 가변인자 (rest parameter): ...
// function getZeroCountAndOneCount(...number){
//   let oneCount = 0;
//   let zeroCount = 0;
//   for(let i = 0; i < number.length; i++){
//     // 누적합
//     oneCount += number[i]
//     // number[i] && oneCount++
//     // if(number[i]){
//     //   oneCount++
//     // }else{
//     //   zeroCount++
//     // }
//   }
//   return `0의 개수 ${number.length - oneCount}, 1의 개수: ${oneCount}`
// }

// const result2 = getZeroCountAndOneCount(0, 0, 1, 1, 0, 0, 1, 0, 1, 1)
// console.log(result2)

// 3. 입력받은 3개의 정수중 짝수만 모두 더해주는 함수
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


// 플레티넘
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

// parseInt(): 정수로 변환
// parseFloat(): 실수로 변환

// 2. 입력한 값이 정수인지 실수인지 알려주는 함수
// ex) myFun(1.7)
// 출력예시: 실수
// ex) myFun(3)
// 출력예시: 정수
// 단, 1.0은 정수로 판단한다.
// const checkInteger = (num) => {
//   let numString = "" + num
//   let isIncludesDot = false;
//   let isFloat = false;
//   let isDotNextNumberIndex = 0;
  
//   for(let i = 0; i < numString.length; i++){
//     if(numString.charAt(i) == "."){
//       // . 을 포함하고 있는 여부
//       isIncludesDot = true

//       // . 다음의 인덱스를 저장한다.
//       isDotNextNumberIndex = i + 1;
//     }
//   }

//   // .뒤에 있는 숫자들을 모두 검사해서 0보다 큰 지 검사
//   for(let i = isDotNextNumberIndex; i < numString.length; i++){
//     if(numString[i] > 0){
//       isFloat = true
//     }
//   }

//   // .뒤에 숫자가 0보다 크고, .을 포함하고 있으면 실수
//   // 아니면 정수
//   if(isIncludesDot && isFloat){
//     return "실수입니다"
//   }else {
//     return "정수입니다"
//   }
// }

// console.log(checkInteger(145))


// 값 % 1 나머지가 없으면 정수
// const checkInteger2 = (num) => {
//   return num % 1 === 0 ? "정수" : "실수"
// }

// checkInteger2(10.3)

// // 강제 형변환
// const checkInteger3 = (num) => {
//   return parseInt(num) === num ? "정수" : "실수"
// }

// checkInteger3(10.3)
// console.log("형변환", parseInt(17.9))

// 시작
// 다이아
// 1. 한글을 정수로 바꿔주는 함수 ("일공이사" -> "1024")
const changeToInteger = (hangle) => {
  let hangles = "공일이삼사오육칠팔구"
  let result = ""

  for(let i = 0; i < hangle.length; i++){
    result += hangles.indexOf(hangle.charAt(i))
  }
  return result
}

console.log(changeToInteger("일공이사"))

// const changeToInteger2 = (hangle) => {
//   let result = "";

//   for(let i = 0; i < hangle.length; i++){
//     switch(hangle.charAt(i)){
//     case "공":
//       result += 0
//       break;
//     case "일":
//       result += 1
//       break;
//     case "이":
//       result += 2
//       break;
//     case "삼":
//       result += 3
//       break;
//     case "사":
//       result += 4
//       break;
//     case "오":
//       result += 5
//       break;
//     case "육":
//       result += 6
//       break;
//     case "칠":
//       result += 7
//       break;
//     case "팔":
//       result += 8
//       break;
//     case "구":
//       result += 9
//       break;
//     default:
//       return "잘못된 입력값";
//     }
//   }
//   return result
// }

// console.log(changeToInteger("일공이사"))

// 2. 정수를 한글로 바꿔주는 함수 ("1024" -> "일공이사")
const changeToHangle = (number) => {
  let stringNumber = String(number)
  let hangles = "공일이삼사오육칠팔구"
  let result = ""
  for(let i = 0; i < stringNumber.length; i++){
    result += hangles.charAt(stringNumber.charAt(i)); 
  }
  return result
} 

console.log(changeToHangle("1024"))


