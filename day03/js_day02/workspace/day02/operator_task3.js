// 알고리즘
// 1. 이름과, 점수를 받는다.
// 2. 점수가 90점 보다 큰 지 확인한다.
// 3. 90점 보다 크다면 A 아니라면 한 번 더 검사한다.
// 4. 80점 보다 크다면 B 아니라면 한 번 더 검사한다.
// 5. 70점 보다 크다면 C 아니라면 한 번 더 검사한다. 
// 6. 60점 보다 크다면 D 아니라면 낙제 된다

let name = "홍길동"
let score = 90
let a = "A"
let b = "B"
let c = "C"
let d = "D"
let x = "낙제"
let grade = score >= 90 ? a
  : score >= 80 ? b 
    : score >= 70 ? c 
      : score >= 60 ? d : x
      
// 예상 콘솔 출력 결과)
// ex) 홍길동, 67점, D

let result = name + ", " + score + ", " + grade;
result = `${name}, ${score}, ${grade}`
// 템플릿 리터럴(Template Literals)
// 문자열 내에서 변수를 사용할 수 있는 문법(ES6)
// `${변수명}님 환영합니다.`
console.log(result)

