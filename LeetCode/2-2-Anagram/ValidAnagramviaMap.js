// Brute force
// const validAnagram = (str1, str2) => {
//     const set1 = str1.split('').sort().join()
//     const set2 = str2.split('').sort().join()
//     if (set1 === set2){
//         return 'It is valid anagram'
//     } else{
//         return 'Invalid'
//     }
// }

// console.log(validAnagram(s,t))

/*************  ✨ Windsurf Command 🌟  *************/
// /**
//  * Checks if two strings are valid anagrams
//  * @param {string} str1 - The first string
//  * @param {string} str2 - The second string
//  * @returns {string} - 'It is valid anagram' if the strings are anagrams, 'Invalid' otherwise
//  */
// const validAnagram = (str1, str2) => {
//     // Create a map for the first string
//     const map1 = new Map();
//     for (const char of str1) {
//         if (map1.has(char)) {
//             map1.set(char, map1.get(char) + 1);
//         } else {
//             map1.set(char, 1);
//         }
//     }

//     // Create a map for the second string
//     const map2 = new Map();
//     for (const char of str2) {
//         if (map2.has(char)) {
//             map2.set(char, map2.get(char) + 1);
//         } else {
//             map2.set(char, 1);
//         }
//     }

//     // Check if the two maps are equal
//     if (JSON.stringify([...map1]) === JSON.stringify([...map2])) {
//         return 'It is valid anagram';
//     } else {
//         return 'Invalid';
// }
// }
// console.log(validAnagram(s,t))

const s = "shivani";
const t = "shivain";

// map = {
//   s: 1,
//   h: 1,
// };

const validAnagramViaMap = (str1, str2) => {
  const map1 = new Map();
  const arr1 = str1.split("");
  for (let i = 0; i < arr1.length; i++) {
    let count = 1;
    if (!map1.has(arr1[i])) {
      //initially
      map1.set(arr1[i], count);
    } else {
      count = map1.get(arr1[i]);
      map1.set(arr1[i], ++count);
    }
  }

  const map2 = new Map();
  const arr2 = str2.split("");
  for (let j = 0; j < arr2.length; j++) {
    if (!map2.has(arr2[j])) {
      map2.set(arr2[j], 1);
    } else {
      let getValue = map2.get(arr2[j]);
      map2.set(arr2[j], ++getValue);
    }
  }

  console.log("map1", map1);
  console.log("map2", map2);

  if (map1.size !== map2.size) return false;
  for (let [key, value] of map1) {
    if (!map2.has(key) || map2.get(key) !== value) {
      return false;
    }
  }
  return true;
};
console.log(validAnagramViaMap(s, t));
