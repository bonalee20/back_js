// 1~100
const arr = new Array(100)
  .fill(0)
  .map((_, i) => i + 1)
  .filter((n) => n % 5 === 0)
  .map((n) => ("" + n).split("").join("*"))
  .map((str) => str.includes("*") ? str : str + "*")
  .map((str) => str.replaceAll("*", ""))
  .reduce((prev, str) => +prev + +str)
  .toString()
  .split("")
  .slice(1, 3)

console.log(arr)
