const input = document.querySelector("input[name='name']")
const p = document.querySelector("p")
const p.innerText=

//keypress 한글 인식 안 됨
console.log(input)
input.addEventListener("keydown",(e) => {
  console.log(e)
  //if(e.key === 'Enter'){
//
  //}

  p.innerText = e.key
} )


// 1. 사용자가 입력 후 Enter를 누르면, 입력한 값을 모두 p태그에 내용으로 추가한다.
// 만약 "핑크"라고 입력 후 엔터를 누르면 글자색(p)을 "핑크"로
// 만약 "블루"라고 입력 후 엔터를 누르면 글자색(p)을 "블루"로 변경

input.addEventListener("keydown",(e) => {
  let value = e.target.value
  console.log(e)
  p.innerText = e.key
  console.log(p.innerText)
  if(p.innerText === "핑크"){
    p.style.color = "pink"
  }
} )

