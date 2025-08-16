// 마트에 등록되지 않은 고객이 3명이다.
// 고객별 정보는 다음과 같다.
function Market(){

}

function User(name, age, point){
  this.name = name
  this.age = age
  this.point = point
  this.printName = () => {
    console.log(name)
  }
}

// 1)
// 이름: 홍길동
// 나이: 30
// 포인트: 3500

// 2)
// 이름: 이순신
// 나이: 22
// 포인트: 0

// 3)
// 이름: 장보고
// 나이: 66
// 포인트: 9500

const market = new Market();
const user1 = new User("홍길동", 30, 3500)
const user2 = new User("이순신", 22, 0)
const user3 = new User("장보고", 66, 9500)

const users = {
  user1 : user1,
  user2 : user2,
  user3 : user3,
}

for(let user in users){
  market[user] = users[user]
}

for(let user in market){
  console.log(market[user].name)
  console.log(market[user]["point"])
}

// 객체에 key값이 없으면 값을 추가
market.test = "값"
// 객체에 key값이 있으면 값을 수정
market.test = "테스트2"
console.log(market.test)

//////////////////---------------------------------------------///////////////////////

function User(name, age, point){
  // this: 자기 자신의 주소값을 가지고 있는 변수
  // 선언하지 않아도 자동으로 할당된다.
  this.name = name;
  this.age = age;
  this.point = point;

  this.printName = () => { console.log(name)}

}
//객체 만들기
const user11 = new User("홍길동", "30", 3500);
const user22 = new User("이순신", "22", 0);
const user33 = new User("장보고", "66", 9909);
const market = new Market();


market.users = {
  user1:user1
  user1:user2

}