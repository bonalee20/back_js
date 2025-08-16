// error 객체 프로퍼티
// name 
// - 예외 이름, 정의되지 않은 변수 때문에 발생한 예외라면
// "ReferenceError"가 이름이 된다.
// 객체 instanceof 타입
// 객체가 해당 타입인지 확인 후
// 타입과 일치하면 true
// 타입과 일치하지 않으면 false
// typeof(값): 값의 타입을 확인하고, 문자열로 반환

try {
  oooo
}catch (error){
  console.log(error.name)

  if(error instanceof ReferenceError){
  console.log("문법 오류")
  }else if(error instanceof TypeError){
    console.log("0으로 나눌 수 없습니다.")
  }

}finally{
// 외부 연결하는 소스 등 반드시 종료해야하는 로직
}

// 비동기 함수
// setTimeout: 몇 초 뒤에 실행
//  setInterval: 몇 초 마다 실행(인터벌 함수)
// clearInterval: 인터벌 함수 종료

set setTimeout(() => {
  console.log("3초 뒤에 실행!")
},3000)

setInterval(() =>{
  console.log("퇴근")
  //노드 실행 종료 =>crtl + c 
})

