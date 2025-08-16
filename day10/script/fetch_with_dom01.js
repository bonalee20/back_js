const todolist = document.querySelector(".todo-list")

const getTodos = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos")
  const todos= await response.json()
  return todos
}
//1.-------------------innerHTML html 바로 작성
//getTodos
//  .then((todos) => todos.slice(0,30))
//  .then((todos) => todos.map((todo) => todo.title))
//  .then((titles) => titles.array.forEach(element => {
//    todoList.innerHTML += `<li>${title}`
//  }))

//2. ---------create => li 
getTodos
  .then((todos) => todos.slice(0,30))
  .then((todos) => todos.map((todo) => todo.title))
  .then((titles) => titles.array.forEach(element => {
    const li = document.createElement("li")
    li.innerText = title
    li.style.textDecoration = "underline"
    todoList.appendChild(li)



// -------------------------------------------------------
const todoList = document.querySelector(".todo-list")

// https://jsonplaceholder.typicode.com/todos
const getTodos = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos")
  if(!response.ok) return;
  const todos = await response.json()
  return todos
}

// 1. innerHTML을 이용한 태그 생성
getTodos()
  .then((todos) => todos.slice(0, 30))
  .then((todos) => todos.map((todo) => todo.title))
  .then((titles) => titles.forEach((title) => {
    todoList.innerHTML += `<li class='list'>${title}</li>`
  }))
  .catch(console.error)


  
// 2. .createElement(), .appendChild()
// getTodos()
//   .then((todos) => todos.slice(0, 30))
//   .then((todos) => todos.map((todo) => todo.title))
//   .then((titles) => titles.forEach((title) => {
//     const li = document.createElement("li")
//     li.innerText = title
//     li.classList.add("list") // 권장
//     todoList.appendChild(li)
//     // li.style.textDecoration = "underline"
//     // li.setAttribute("class", "list list2") // 권유하지 않는 방법
//     // li.setAttribute("style", "color:red;") // 권유하지 않는 방법
//   }))
//   .catch(console.error)