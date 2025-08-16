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

let result = ""
let pass = ""; // 0, false

// 4. 평균을 비교한다. 조건 3개 -> if문 사용!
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
result = `${name}님의 총점은 ${total}점, 평균은 ${average}점, ${pass}`;
console.log(result)