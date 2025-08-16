// 구조분해 할당 = 비구조할당, 비구조화할당, 비구조화
const [one, two, three, four] =[1,2,3,4]
const numbers = [1,2,3,4]


// 객체 비구조화
const user = {
  id : 1,
  name : "홍길동",
  address : "서울시 역삼동",
  phone: "010-0000-0000"
}

const {name, address}=user
//객체는 순서 상관 없음


const getUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")
  const users = await response.json()
  return users
}

getUsers()
  .then((user) =>{
    //const[ firstUser ] = users
    //const{name} = firstUser
    //console.log(name)
    user.map((user) => {
      return user.address.city
    })

  })
  .then(consol.log)
  .catch((err) =>{
    console.log(err)
  })