const arr = [2, 3, 4, 10, 40, 49, 74, 80, 85, 90, 99];

// const binarySearch = (toSearch) => {
//   let l = 0;
//   let h = arr.length - 1;
//   let m;
//    while(h >= l) {
//     m = Math.floor((l + h) / 2);
//     if (arr[m] === toSearch) return m;
//     if (toSearch > arr[m]) {
//       l = m + 1;
//     } else {
//       h = m - 1;
//     }
//   }
//   return -1;
// };

// const result = binarySearch(74);

// console.log(result);

// let res 
// if (result === -1) {
//     res = "Unable to find the number";
// } else {
//     res = `Tha number is : ${arr[result]}`;
// }
// console.log(res)

// 1. 0+10/2 =  5 => 49 => l=0,h=10, mid=5
// 2. mid === binarySearch, mid > binarySearch, mid < binarySearch
// 3. l = 6, h= 11, m= 8
// 4. mid = 6 + 11 /2 => 8th => 85th
// 5. Compare 85 && binarySearch
// l = 6, h= 6, m= 6
// mid === binarySearch, mid > binarySearch, mid < binarySearch
// 6. low = mid = high = 6
// 7. 74 != 75
// 8. return -1





// List must be sorted
// Find the middle
// Compare middle with the target value
// If target < middle value => search left
// If target > middle => search right
// Repeat the the process until found the target

const binarySearch = () => {

}
binarySearch()