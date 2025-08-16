const cheakboxs = document.querySelectorAll("input[name='hobby]")
const p = document.querySelector("#result")

//cheakboxs.forEach((cheak) =>{
//  cheakboxs.addEventListener("click", (e) => {
//    if(e.target.cheaked){
//      p.innerText+=e.target.value
//    }else{
//      p.innerText = p.innerText.replace(value,"")
//    }
//  })
//})
NodeList.prototype.filter = Array.prototype.filter;
cheakboxs.forEach((cheak) =>{
  cheakboxs.addEventListener("click", (e) => {
    if(e.target.cheaked){
      p.innerText+=e.target.value
      const strong = document.createElement("strong")
    }else{
      const strong = document.querySelectorAll("#result strong")
      con
    }
  })
})