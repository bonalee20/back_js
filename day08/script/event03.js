// 20분
// 화면 유효성 검사 실습
// id를 입력했을 때, 입력하지 않았을 때
// password를 입력했을 때, 입력하지 않았을 때
// 각각 유효성 검사 후 (blur)
// 모든 데이터 유효성 검사 완료 후 전송하기!
const form = document.querySelector("form")
const idResult = document.querySelector("#id-result")
const passwordResult = document.querySelector("#password-result")
const button = document.querySelector("button")

globalThis.flag = new Array(false, false)

form.id.addEventListener("blur", (e) => {
  if(!e.target.value){
    idResult.innerText = "아이디를 입력하세요."
    idResult.style.color = "red"
    globalThis.flag[0] = false
    return
  }
  
  globalThis.flag[0] = true
  idResult.innerText = "예쁜 아이디네요!😁"
  idResult.style.color = "blue"
})

form.password.addEventListener("blur", (e) => {
  if(!e.target.value){
    passwordResult.innerText = "비밀번호를 입력하세요."
    passwordResult.style.color = "red"
    globalThis.flag[1] = false
    return
  }
  
  globalThis.flag[1] = true
  passwordResult.innerText = "검증 완료!😎"
  passwordResult.style.color = "blue"
})

button.addEventListener("click", (e) => {
  if(globalThis.flag.filter((check) => check).length !== 2){
    return alert("아이디 또는 비밀번호를 확인하세요")
  }
  form.submit()
})