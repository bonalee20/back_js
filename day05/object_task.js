const users = {
  user1 : {
    name: "홍길동",
    age: 20,
    point: 13000
  },
  user2 : {
    name: "장보고",
    age: 32,
    point: 17000
  },
  user3 : {
    name: "이순신",
    age: 28,
    point: 33000
  },
}

// 빠른 for문 사용
// 회원의 모든 포인트의 합을 출력하기
const getTotalPoint = (users) => {
  let totalPoint = 0
  for(let user in users){
    // for~in  반복한다 user1,user2, -> key값
    totalPoint += users[user].point
  }
  return totalPoint
}

console.log(getTotalPoint(users))

//
const getTotalName = (users) => {
 let totalName = ""
  for(let user in users){
    totalName += users[user].name
  }
  return totalName
}

console.log(getTotalName(users))


////////////////////////////
// 빠른 for ~ in 사용
// user의 이름을 모두 출력하기
// 단, 장보고는 장보고님으로 출력하기
const printAllUserNames = (users, callback) => {
  for(let user in users){
    let name = users[user]["name"];
    let result = name === "장보고" ? name + "님" : name;
    callback(result)
  }
}

printAllUserNames(users, console.log)
