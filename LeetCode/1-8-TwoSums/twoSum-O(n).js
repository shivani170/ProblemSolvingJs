// const message = [10, 20, 30, 40] // Try edit me
// const target = 50;

// const textMap = new Map() // {}
// message.forEach((num, i) => textMap.set(num, i))

// console.log(textMap) // { 10 => 0, 20 => 1, 30 => 2, 40 => 3 }

// const findPair = () => {
// for(let i = 0; i < message.length; i++){ // i = 0
//   const num2 = target - message[i] // 40
//   if(textMap.has(num2)){
//     return [i, textMap.get(num2)]
//   }
// }
// return null
// }


// // Log to console
// console.log(findPair())




const message = [10, 20, 30, 40] // Try edit me
const target = 50;
// const textMap = new Map() // {}
// message.forEach((num, i) => textMap.set(num, i))
const findPair = () => {
const textMap = new Map() // {}
for(let i = 0; i < message.length; i++){ // i = 0
  const num2 = target - message[i] // 40
  if(textMap.has(num2)){
    return [textMap.get(num2),i]
  }
  textMap.set(message[i], i)
}
return null
}


// Log to console
console.log(findPair())