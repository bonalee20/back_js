// if문
// 90점 이상 A
// 80점 이상 B 
// 70점 이상 C
// 60점 이상 D
// 60점 미만 과락
// 다중 조건식
let score = 33
let grade = "";

if(score >= 90){
  grade = "A";
}else if(score >= 80){
  grade = "B";
}else if(score >= 70){
  grade = "C";
}else if(score >= 60){
  grade = "D";
}else{
  grade = "과락";
}

console.log(grade)
