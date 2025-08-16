//const promise = new Promise((resolve, reject) =>{
 // 동기         = 비동기
const promise = new Promise((resolve, reject) =>{
  const check = ture;
  if(true){
    resolve("성공")
  }else{
  reject("실패") 
  }
})

console.log(promise)
//동기     ( 비동기 )

promise.then()
/////////// 성공

let syncResult =""
promise
  .then((result) => {
    syncResult = result
    // 비동기 = 동기  => 그래서 합류가 불가능
})
  .catch((err) =>{
    console.log(err)
})
////////////////실패