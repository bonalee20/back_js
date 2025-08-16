//객체:{}
const user = {
  name:"홍길동"
}
//let 쓰면 안된다.

//객체화: 추상화한 것은 앞글자가 대문자 , (): 프로토파입 만드는 기능
//const user2 = new Object();
//const rabbit = new Animal();

//let - 주소를 재할당 시킬 수 있는 키워드
//상수 - 주소를 재할당 시킬 수 없는 키워드

//const를 사용하는 이유
//heap에 할당된 arr1(배열)의 주소값을 재할당 시키면,
// 참조중인 모든 값을 일어버린다.
//따라서 객체레퍼런스(Object,Array, ...) 타입의 변수를 재할당 시키면 안 된다.

//=================================================================================================
//const user1 = {
//  name:"홍길동",
//  age:20,
//}
//console.log(user1.name)
//console.log(user1[name])

// 객체가 가지고 있는 key:value = 포로터피 (property)
// key:value 구조는 하나의 map 



//.(점 연산자): 주소값에 접근하는 연산자 (~안에)
//대괄호 접근법: Object ["keyName"]
//규칙성이 있을 때 사용하는 접근법
//key name 이 변수명일 떄 사용하는 접근법



// 빠른 for문, 항상된 for문
// for ~in(index-> in)
// for ~of(값)

//순서가 있는 자료 구조에서 사용할 수 있다.
// for(let 변수 of 객체){}

const hobbies =["코딩", "공부", "복습"]
for(let hobby of hobbies){
  console.log(hobby)
}
for(let hobby in hobbies){
  console.log(hobby)
}


// 객체는 순서가 없어서 for~of 문법을 사용할 수 없다
// 단 내부에서 관리하는 index가 있어서,
//  for ~in 문법을 사용할 수 있다.