const s = "cadbzabcd";

const WithoutRepeatingLongestSubOptimized = () => {
  let maxLength = 0;
  let longest = "";
  let l = 0;
  let r = 0;
  let seen = new Set();

  while (r < s.length) {

    while(seen.has(s[r])) {
      set.delete(s[l]);
      l++;
    }
    seen.add(s[r]);

    // update result
    if (r - l + 1 >= maxLength) {
      maxLength = r - l + 1;
      longest = s.slice(l, r + 1);
    }
    r++;

    console.log(longest);

    return longest;
  }
};
WithoutRepeatingLongestSubOptimized();

const WithoutRepeatingLongestSub = () => {
  let maxLength = 0;
  let longest = "";

  for (let i = 0; i < arr.length; i++) {
    let seen = new Set();
    for (let j = i; j < arr.length; j++) {
      if (seen.has(arr[j])) {
        break;
      }
      seen.add(arr[j]);
      // update result
      if (j - i + 1 > maxLength) {
        maxLength = j - i + 1;
        longest = arr.slice(i, j + 1);
      } else {
        break;
      }
    }
    console.log(longest);

    return longest;
  }
};
// WithoutRepeatingLongestSub();

//   let hashMap = new Map();
//   let maxLength = 0;
//   let longestSub = [];

//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i; j < arr.length; j++) {
//       let subString = [];
//       const getVal = hashMap.get(arr[j]);
//       hashMap.set(arr[j], (getVal || 0) + 1);

//       if (hashMap.has(arr[j])) {
//         hashMap.set(arr[j], getVal - 1);

//         if (getVal === 0) {
//           hashMap.delete(arr[i]);
//         }
//         break;
//       } else {
//         subString.push(arr[j]);
//         maxLength = Math.max(maxLength, j - i + 1);

//         if (longestSub.length < subString.length) {
//           longestSub.push(subString);
//         }
//       }
//     }
//     console.log(longestSub.join(""));
//     return (maxLength, longestSub);
//   }
// };
// WithoutRepeatingLongestSub();
// const s = [c,a,d,b,z,a,b,c,d];

// ((i = 0), (j = 0), (hasMap = {c : 1}));
