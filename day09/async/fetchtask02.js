// async await 문법 사용
// https://jsonplaceholder.typicode.com/todos
// 1. todos의 데이터를 fetch로 요청 후 데이터 전체를 출력하기
// 2. todos의 데이터를 fetch로 요청 후 데이터 중 title로 변경해서 전체를 출력하기
// 3. todos의 데이터를 fetch로 요청 후 앞에서 5개의 타이틀만 가져오기
// 4. 5개 title을 제목: title 형태로 출력하기
// 5. completed가 완료된(true) todo만 조회후 모두 출력하기
// async 화살표 함수 async () => {}




//체이닝으로 사용하는 방법

async function getTodos(){
  const response = await fetch("https://jsonplaceholder.typicode.com/todos")
  // 
  const todos = await response.json()
  //
  return todos
  //console.log(todos) 1번

}




getTodos()
  .then((todos) => (todos.map((todo) => todo.title))
  .then((titles) => titles.splice(0,5))
  .then(console.log)
  .catch(console.error) // 참조형

  ///////////////////////////////////////////////////////////
// 


//async await 문법 사용
// https://jsonplaceholder.typicode.com/todos

// 1. todos의 데이터를 fetch로 요청 후 데이터 전체를 출력하기
// 상태코드, 요청시간, 요청경로, ... 
// .json()
// 1. 비동기 로직을 함수 스코프 내부에서 모두 처리하는 방법
// const getTitle = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/todos")
//   if(!response.ok) return new Error(`${response.status} error`)
//   const todos = await response.json()
//   if(!todos.length) return new Error("Todos Data Not Found Error")
//   const titles = await todos.map((todo) => todo.title)
//   return titles

// }

// getTitle()
// 2. 재사용성을 고려하여 최소 비동기 로직만 처리하고, 체이닝으로 사용하는 방법
const getTodos = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos")
  if(!response.ok) return new Error(`${response.status} error`)
  const todos = await response.json()
  if(!todos.length) return new Error("Todos Data Not Found Error")
  return todos
}

// 2. todos의 데이터를 fetch로 요청 후 데이터 중 title로 변경해서 전체를 출력하기
// 3. todos의 데이터를 fetch로 요청 후 앞에서 5개의 타이틀만 가져오기
// 4. 5개 title을 제목: title 형태로 출력하기
// getTodos()
//   .then((todos) => todos.map((todo) => todo.title))
//   .then((titles) => titles.slice(0, 5))
//   .then((titles) => titles.map((title) => `제목: ${title}`))
//   .then(console.log) // 참조형
//   .catch(console.error) // 참조형

// 5. completed가 완료된(true) todo만 조회후 모두 출력하기
getTodos()
  .then((todos) => todos.filter((todo) => todo.completed))
  .then((todos) => todos.slice(0, 10))
  .then((todos) => todos.map((todo) => todo.id))
  .then((ids) => ids.filter((id) => id % 2 == 1))
  .then((ids) => ids.map((id) => id + 100))
  .then((ids) => ids.reduce((prev, curr) => prev + curr))
  .then(console.log)
  .catch(console.error)