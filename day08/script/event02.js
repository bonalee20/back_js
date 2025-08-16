const button = document.querySelector("button")
const id = document.querySelector("input[name='id']")
const idResult = document.querySelector("#id-result")
const password = document.querySelector("input[name='password']")
const passwordResult = document.querySelector("#password-result")
const form = document.querySelector("form")
console.log("form",form)
console.log("name이 id인 input",form.id)

console.log(button)
console.log(id)
console.log(password)
button.addEventListener("click", (e)=>{
  console.log("id: ", id.value)
  if(!id.value){
    idResult.innerText = "아이디를 입력하세요"
    idResult.style.color = "red"
    return 
  }


  console.log("password: ", password.value)
  idResult.innerText = "멋진 아이디이네요"
  idResult.style.color = "blue"

  if(!password.value){
    passwordResult.innerText = "비밀번호를 입력하세요"
    passwordResult.style.color = "red"
    return 
  }

  passwordResult.innerText = "멋진 비밀번호이네요"
  passwordResult.style.color = "blue"

  form.submit()
  
})