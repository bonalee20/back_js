// async await  데이터 요청
// 
//
// 데이터 요청 후 리턴 타입?
//  요청: fetch 
//  응답: (responce)  =  promise 타입
// 전체 데이터===> responce 
// 데이터는 문자열 json

//promise((성공, 실패) => {})
// 성공은 resolve에 데이터 넣음 =>.then
// 실패   reject에 데이터 넣음 =>.catch
//요청은 fetch =""
//.then(() => ) : then 안에 화살표함수
//
// 
const getComments = async () =>{
  const responce = await fetch("https://jsonplaceholder.typicode.com/comments")
  const comments = awair responce.json()
  return comments
  console.log(comments)
}

const comments = getComments()
comments
  .then(function)