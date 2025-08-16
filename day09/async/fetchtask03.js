// "email": "Eliseo@gardner.biz",
// https://jsonplaceholder.typicode.com/comments

// 조건: async await 문법으로 함수를 만든 후 사용
// 1. fetch로 데이터를 요청 후 전체 데이터를 출력
// 2. comments 데이터 중에서 email만 가져와서 출력
// 3. 가져온 이메일 중 아이디만 가져와서 출력
// Eliseo@gardner.biz -> Eliseo
// 4. 가져온 아이디 중 10개만 가져와서 출력


const getComments = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/comments")
  if(!response.ok) return new Error(`${response.status} error`)
  const comments= await response.json()
  if(!comments.length) return new Error("comments Data Not Found Error")
  return comments
  console.log(comments)
}


// 2. comments 데이터 중에서 email만 가져와서 출력 배열 안에 객체 =>


// 3. 가져온 이메일 중 아이디만 가져와서 출력
getComments()
  .then((comments) => comments.map((todo) => todo.email))
  .then((emails) => emails.)
  .then(console.log)
  .catch(console.error)



// "email": "Eliseo@gardner.biz",
// https://jsonplaceholder.typicode.com/comments

// 조건: async await 문법으로 함수를 만든 후 사용
// **1. fetch로 데이터를 요청 후 전체 데이터를 출력
// 데이터 요청의 리턴타입: Promise

const getComments = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/comments")
  const comments = await response.json()
  return comments
}

// 2. comments 데이터 중에서 email만 가져와서 출력
// 3. 가져온 이메일 중 아이디만 가져와서 출력
// Eliseo@gardner.biz -> Eliseo
// 4. 가져온 아이디 중 10개만 가져와서 출력
// 다 푼 사람만!
// 5. 아이디의 모든 글자 개수의 총 합을 출력
// ex) ['abcd', 'efgh']
// 결과 8

const comments = getComments()
comments
  .then(function(comments){
    // 배열의 안에 데이터를 변경: .map()
    const emailArr = comments.map((comment) => comment.email)
    return emailArr
  })
  .then((emailArr) => emailArr.map((email) => email.split("@")[0]))
  .then((emails) => emails.slice(0, 10))
  .then((emails) => emails.map((email) => email.length))
  .then((lengths) => lengths.reduce((pre, cur) => pre + cur))
  .then(console.log)
  .catch()