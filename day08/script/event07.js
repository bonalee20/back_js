const input = document.getElementById("attach")
const thumbnail = document.querySelector("div.image")
const cancel = document.querySelector("div.cancel")

input.addEventListener("change", (e) => {
  console.log(e)
  const reader = new FileReader()
  //.readAsDataURL = 파일 객체**** 0번째 방
  reader.readAsDataURL(e.target.files[0])

  reader.onload = (e) =>{
    const path = e.target.result

    if(path.includes("image")){
      thumbnail.style.backgroundImage = `url(${path})`
      cancel.style.display = "block"
    }else{
      thumbnail.style.backgroundImage ="url('../images/add.png')"
    }

  }
})

cancel.addEventListener("click",(e) =>{
  thumbnail.style.backgroundImage = "url('../images/add.png')"
  input.value ="";
  e.target.style.display= "none";
})