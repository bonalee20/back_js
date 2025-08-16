// 문자열(string) + 정수(number)
// 자동 형변환 : 정수가 문자열로 , 논리로
console.log(10+"20") //연결
console.log(!20)  //boolean
console.log(10/3) // 정수 -> 실수

//  연산 - 문자열에서 정수로 하는 법 단항을 이항으로
console.log(10+ +"20")


//강제 형변환 
//타입명()  -> ex
console.log(Number("10"))
console.log(String(10))
console.log(Boolean("10"))
console.log(Number("ㄱ")) // not a number