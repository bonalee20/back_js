// 플레티넘
// 배열의 메서드 사용
// 1. 한글을 숫자로 변경
// "일이삼사" -> 1234
const changeNumber = (hangles) => {
  const hangle = "공일이삼사오육칠팔구"
  return +hangles.split("").map((c) => hangle.indexOf(c)).join("")
}

console.log(changeNumber("일이삼사"))

// 2. 숫자를 한글로
// 1234 -> "일이삼사"
const changeHangle = (numbers) => {
  const hangle = "공일이삼사오육칠팔구"
  const strNumbers = "" + numbers
  return strNumbers.split("").map((n) => hangle[n]).join("")
}

console.log(changeHangle(1234))