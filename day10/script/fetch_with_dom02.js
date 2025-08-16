const wrap = document.querySelector(".wrap")

const getUsers = async () => {
  const response = await fetch("https://randomuser.me/api/?results=10")
  const users = await response.json()
  return users.results
}

getUsers()
  .then((users) => users.map((user) => user.picture.large))
  .then((urls) => {
    urls.forEach((url, i) => {
      const imgTag = `<img src="${url}" alt="${i+1}번째 이미지" />`
      wrap.innerHTML += imgTag
    })
  })
  .then(console.log)
  .catch(console.error)