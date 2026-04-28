// function ContainsDuplicate(arr) {
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] === arr[j]) {
//         return "Its having duplicate";
//       }
//     }
//   }
//   return "Its unique";
// }

// input = [1, 2, 3, 1];
// console.log(ContainsDuplicate(input));

// [
//     0 : '1',
//     1 : '2',
//     2 : '3',
//     3 : '1'
// ]

// function ContainsDuplicate(arr) {
//   const orgLength = arr.length;

//   const newSet = new Set(arr);
//   const newSetLength = newSet.size;

//   if (orgLength === newSetLength) {
//     return "It has no duplicate";
//   } else {
//     return "It has Duplicate value";
//   }
// }

// input = [1, 2, 3, 4];
// console.log(ContainsDuplicate(input));

// function ContainsDuplicate(arr) {
//   let newSet = new Set();
//   for (let i = 0; i < arr.length; i++) {
//     console.log(`processing ${arr[i]}`)
//     if (!newSet.has(arr[i])) {
//       newSet.add(arr[i]);
//     } else {
//       return `${arr[i]} is repeating`;
//     }
//   }
//   return 'It has no duplicate'
// }

// input = [1, 2, 1, 4];
// console.log(ContainsDuplicate(input));


function ContainsDuplicate(arr) {
  let newMap = new Map();
  for (let i = 0; i < arr.length; i++) {
    console.log(`processing ${arr[i]}`)
    console.log(newMap)

    if (!newMap.has(arr[i])) {
      newMap.set(arr[i]);
    } else {
      return `${arr[i]} is repeating`;
    }
  }
  return 'It has no duplicate'
}

input = [1, 2, 1, 4];
console.log(ContainsDuplicate(input));

