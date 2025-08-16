//fetch API ( 내장 API ) 데이터를 요청하는 코드
//          상수로 쓰인 아래 백앤드 유알랠
// * fetch(BACKEND_URL, options)






// resource = 데이터이다 취득할려는 리소스의 url을 담는 객체
//json 는 그냥 문자열
//json : 문자열을 자바스크립트이 객체로 변환
//      외부 데이터의 자료형 포멧을 자바스크립트의 자료형으로 변환
//// 데이터 요청 함수 axios( 외부 라이브러리 )
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {response.json})
  .then((data) => console.log(data))
  .catch((err) => {console.error(err)})
