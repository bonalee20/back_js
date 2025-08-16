function timeForToday(dateTime){
  const today = new Date()
  const date = new Date(dateTime)
  let gap = Math.floor((today.getTime() - date.getTime()) / 1000 / 60)
  console.log(gap)
}

console.log(timeForToday("2025-07-30 16:00:00"))