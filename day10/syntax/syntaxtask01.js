// 10분
// 나이가 19살 이상이면 "출입", 미만이면 "출입 불가"
// 나이가 홀수라면 "홀수", 짝수라면 "짝수"
// 나이가 16살이라면 "당첨", 그 외는 "꽝"
// 콘솔에 출력하기
// 구조분해할당 문법 사용
const age = 10
const [lucky, unLucky, pass, notPass, odd, even] = ["당첨", "꽝", "출입", "출입 불가", "홀수", "짝수"]
const results = [
  age === 16 ? lucky : unLucky,
  age >= 19 ? pass : notPass,
  age % 2 === 1 ? odd : even
]

const result = results.reduce((prev, cur, i) => {
  if(i >= 1){
    prev += `, ${cur}`
  }else {
    prev += cur
  }
  return prev
}, `나이는: ${age}, `)

console.log(result)

