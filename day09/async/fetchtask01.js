// https://jsonplaceholder.typicode.com/users
// zipcode만 모두 출력

// 성공한 데이터: resolve -> .then()
// 실패한 데이터: reject -> .catch()

// const handleResponse = (response) => {
//     if(!response.ok){
//       throw new Error(`${response.status} Data response Error`)
//     }
//     return response.json()
//   }

// fetch("https://jsonplaceholder.typicode.com/users")
//   .then(handleResponse)
//   .then((users) => users.map((user) => user.address.zipcode))
//   .then((zipcodes) => console.log(zipcodes))
//   .catch((err) => {
//     console.error(err)
//   })


// const getFetch = () => {
//   return fetch("https://jsonplaceholder.typicode.com/users")
//   .then(handleResponse)
//   .then((users) => users.map((user) => user.address.zipcode))
//   .catch((err) => {
//     console.error(err)
//   })
// }

// 리턴타입: Promise
// getFetch()
//   .then(console.log)

// ES8(async await)
async function getZipcode(){
  const response = await fetch("https://jsonplaceholder.typicode.com/users")
  const users = await response.json()
  return users
}

// const getZipcode = async () => {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users")
//   const users = await response.json()
//   return users
// }

getZipcode()
  .then((data) => console.log(data))
