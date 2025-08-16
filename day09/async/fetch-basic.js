// https://jsonplaceholder.typicode.com/users
// zipcode만 모두 출력

// 성공한 데이터: resolve -> .then()
// 실패한 데이터: reject -> .catch()

const handleResponse = (response) => {
    if(!response.ok){
      throw new Error(`${response.status} Data response Error`)
    }
    return response.json()
  }

fetch("https://jsonplaceholder.typicode.com/users")
  .then(handleResponse)
  .then((users) => users.map((user) => user.address.zipcode))
  .then((zipcodes) => console.log(zipcodes))
  .catch((err) => {console.error(err)})