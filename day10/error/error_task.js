const name = "김꽃잎"

try{
  if(name.includes("꽃")){
    throw new Error("이름에 꽃은 들어갈 수 없어")
  }
} catch(error){
  //console.log(error.name)
  //console.log(error.message)
  console.log("not founded") // 에러 발생 함수가 여럿일 때 확인 어렵
}


//****  */
try{
  const getUsers = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/users")
  const users= await response.json()
  return users
  }
} catch(error){
  console.log(error.name)
  console.log(error.message)
  console.log("getTodos 함수 오류")
}