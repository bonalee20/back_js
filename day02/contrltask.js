// //알고리즘
// //이름과 점수를 받는다
// // 총점을 구한다
// //평균을 구한다
// // 점수를 비교한다 조건문 3개, IF 문 사용
// // 이름 :
// // 국어 점수:
// // 수학 점수:
// // 영어 점수:
// // 과학 점수:
// let name = "홍길동"
// let scoreK = 33
// let scoreM = 0
// let scoreE = 98
// let scoreS = 33

// // if ~ else문 사용
// // 평균과 총점 구하기
// // 평균이 60점 초과 합격
// // 평균이 60점이면 재시험
// // 평균이 60점 미만이면 불합격

// let scoreT= scoreE+ scoreK+scoreM+scoreS
// let score = scoreT/4

// if (score>60){
//   grade ="합격"
// }else if(score==60){
//   grade ="재시험"
// }else{
//   grade="불합격"
// }

// const result1 = name + "님은 총점은 " + scoreT + "점은, 평균은" + score + "점은 " + grade + "입니다." 
// console.log(result1)

// // 예상 출력 결과
// // ex) 홍길동님의 총점은 OO점, 평균은 OO점, 합격입니다.

``
// 알고리즘
// 1. 이름과 점수를 받는다.
let name = "홍길동";
let korScore = 70;
let mathScore = 80;
let engScore = 10;
let scScore = 55;

// 2. 4개의 점수를 모두 더한다. (총점)
let total = korScore + mathScore + engScore + scScore

// 3. 모두 더한 값을 4로 나눈다. (평균)
let average = total / 4
let pass = "";

// 4. 평균을 비교한다. 조건 3개 -> if문 사용!
let result = `${name}님의 총점은 ${total}점, 평균은 ${average}점, ${pass}`
if(average > 60){
  pass = "합격입니다";
}else if(average == 60){
  pass = "재시험입니다";
}else if(average < 60){
  pass = "불합격입니다"
}else{
  result = "잘못 입력하셨습니다."
}

// 예상 출력 결과
// ex) 홍길동님의 총점은 OO점, 평균은 OO점, 합격입니다.
console.log(result)