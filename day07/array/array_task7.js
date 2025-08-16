// 다이아
// 배열의 메서드
// 1. 연속되는 글자의 개수 중 가장 많이 반복되는 글자 찾기
// 단, 같은 횟수라면 제일 먼저 들어오는 값을 리턴한다.
// 예상 출력결과
// 제일 많이 반복되는 글자 : a
// 횟수 : 3
"abbcccdddaa"
const findMaxRex = (content) => {
  const input = content.split("")
  const result = input.reduce((prev, char, i, arr) => {
    // 무엇을 해야할까?
    if(char === arr[i - 1 === -1 ? 0 : i - 1]){
      prev.currentCount++
    } else{
      prev.currentCount = 1;
      prev.currentChar = char
    }

    if(prev.currentCount > prev.maxCount){
      prev.maxCount = prev.currentCount;
      prev.maxChar = prev.currentChar;
    }

    return prev
  }, {
    currentChar: "",
    currentCount: 0,
    maxChar: "",
    maxCount: 0
  })

  return result
}


const result = findMaxRex("abcccddeaddddadwefda");
console.log(`제일 많이 반복되는 글자 : ${result.maxChar}\n횟수 : ${result.maxCount}`)