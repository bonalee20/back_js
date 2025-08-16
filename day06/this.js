// 함수
function User1(){
  this.name = this.name;
  this.age = this.age;
  this.printName = () =>{
    console.log(this.name)
  }
}

const User1 = new User1("홍길동", 20)
console.log(User1.name)



//화살표 함수
const User2 = (name, age) => {
  this.name = this.name;
  this.age = this.age;
  this.printName = () =>{
    console.log(this.name)
  }
}

const User2 = new User1("장보고", 20)
console.log(User2.name)

