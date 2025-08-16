// 배열의 메서드
// 문자열을 반대로 출력하기
// "apple" -> "elppa"
// 1. .reverse() 사용
"apple".split("").reverse().join("")
 console.log("apple".split("").reverse().join(""))

const arr17 = ['a','p','p','l','e']
 console.log(arr17.reverse())

// 2. .reduce() 사용
console.log("apple".split("").reduce((prev, curr) => curr + prev))
