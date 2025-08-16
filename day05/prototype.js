// 추상화
// 프로토 타입
// 함수로 선언하여 사용한다. 반드시 대문자로 시작한다.
function User(email, password, name, age){
  // this: 자기 자신의 주소값을 가지고 있는 변수
  // 선언하지 않아도 자동으로 할당된다.
  this.email = email;
  this.password = password;
  this.name = name;
  this.age = age

  // 공통적인 값(함수 또는 변수)을 한 번에 정의할 때
  this.print = () => { console.log(name)}
}

const user1 = new User("ksh1234", "1234", "김세환", 20);
user1.print()
const user2 = new User("hgd", "453", "홍길동", 30);
user2.print()
const user3 = new User("lss", "1234", "이순신", 40);
user3.print()

