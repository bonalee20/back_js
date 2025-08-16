// https://jsonplaceholder.typicode.com/users
// 데이터를 fetch로 요청 후 city를 가져와서
// 모두 대문자로 바꾸고, 알파벳 중 A의 총 개수를 세서 콘솔에 출력하기
// 힌트: 문자열 메서드 중 알파벳을 대문자로 바꾸는 메서드가 존재합니다. 찾아서 사용!
// .toUpperCase()

const getUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")
  const users= await response.json()
  return users
}

getUsers()
  .then((users) => users.map((user) => user.address.city))
  .then((citys) => citys.map((city) => city.toUpperCase()))
  .then(console.log)
  .catch(console.error)

  ////

// https://jsonplaceholder.typicode.com/users
// 데이터를 fetch로 요청 후 city를 가져와서
// 모두 대문자로 바꾸고, 알파벳 중 A의 총 개수를 세서 콘솔에 출력하기
// 힌트: 문자열 메서드 중 알파벳을 대문자로 바꾸는 메서드가 존재합니다. 찾아서 사용!
// .toUpperCase(): 문자열에서 대문자로 변환하는 메서드

const getUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")
  const users = await response.json()
  return users
}

// getUsers()
//   .then((users) => users.map((user) => user.address.city))
//   .then((citys) => citys.filter((city) => city.includes("A") || city.includes("a")))
//   .then((aCitys) => aCitys.join("").toUpperCase())
//   .then((aCitys) => aCitys.split("").filter((c) => c === 'A').length)
//   .then(console.log)
//   .catch(console.err)

getUsers()
  .then((users) => users.map((user) => user.address.city))
  .then((citys) => citys.join("").toUpperCase())
  .then((citysString) => citysString.split("A").length - 1)
  .then(console.log)
  .catch(console.err)

// 정답: 5




