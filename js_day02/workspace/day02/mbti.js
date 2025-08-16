const enfpMessage = "공감능력 뛰어남"
const intjMessage = "융통성 부족"
const isfpMessage = "미룰 수 있을 때 까지 미룸"
const esfpMessage = "맘편하게 사는 편"
const istpMessage = "반항가 기질 예성"
const mbti = "istp"

switch(mbti){
  case "istp":
    console.log(istpMessage)
    break;

  case "enfp":
    console.log(enfpMessage)
    break;

  case "isfp":
    console.log(isfpMessage)
    break;

  case "esfp":
    console.log(esfpMessage)
    break;

  case "intj":
    console.log(intjMessage)
    break;

  default:
    break;
}

