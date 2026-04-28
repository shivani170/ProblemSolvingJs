const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
// Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

const deepEqual = (m1, m2) => {
  if (m1.size !== m2.size) return false;
  for (let [key, value] of m1) {
    if (!m2.has(key) || m2.get(key) !== value) {
      return false;
    }
  }
  return true;
};

const isAnagram = (s, t) => {
  const arr1 = s.split("");
  const arr2 = t.split("");
  const map1 = new Map();
  const map2 = new Map();

  for (let i = 0; i < arr1.length; i++) {
    let count = 1;
    if (!map1.has(arr1[i])) {
      map1.set(arr1[i], count);
    } else {
      const getVal = map1.get(arr1[i]);
      map1.set(arr1[i], ++getVal);
    }
  }

  for (let j = 0; j < arr2.length; j++) {
    let count = 1;
    if (!map2.has(arr2[j])) {
      map2.set(arr2[j], count);
    } else {
      const getVal = map2.get(arr2[j]);
      map2.set(arr2[j], ++getVal);
    }
  }

  return deepEqual(map1, map2);
};

// ga-1
// const groupAnagram = (strs) => {
//   let parentArr = [];
//   const newMap = new Map();

//   for (let i = 0; i < strs.length; i++) {
//     console.log("newMap", newMap);

//     if (newMap.has(strs[i])) continue;

//     let childArr = [strs[i]];
//     newMap.set(strs[i], true);

//     for (let j = i + 1; j < strs.length; j++) {
//       if (!newMap.get(strs[j]) && isAnagram(strs[i], strs[j])) {
//         childArr.push(strs[j]);
//         newMap.set(strs[j], true);
//       }
//     }
//     parentArr.push(childArr);
//   }

//   console.log(parentArr);
// };

// ga-2

// const groupAnagram = (strs) => {
//   let parentArr = [];
//   let visited = new Array(strs.length).fill(false);

//   for (let i = 0; i < strs.length; i++) {
//      if (visited[i]) continue;

//     let childArr = [strs[i]];
//     visited[i] = true;

//     for (let j = i + 1; j < strs.length; j++) {
//       if (!visited[j] && isAnagram(strs[i], strs[j])) {
//         childArr.push(strs[j]);
//         visited[j] = true;
//       }
//     }
//     parentArr.push(childArr);
//   }

//   console.log(parentArr);
// };

// groupAnagram(strs);

// ga-3
const groupAnagram = (strs) => {
  const newMap = new Map();

  for (let i = 0; i < strs.length; i++) {
    let key = strs[i].split("").sort().join("");

    if (!newMap.has(key)) {
      newMap.set(key, []);
    }
    newMap.get(key).push(strs[i]);
  }
  const parentArr = Array.from(newMap.values());
  console.log(parentArr);
};

n is number of strings
m is the average length of a word
n * mlogm

n * m

groupAnagram(strs);

// i=0=>"eat" j=1=>"tea"
// i=0=>"eat" j=2=>"tan"
// i=0=>"eat" j=3=>"ate"
// i=0=>"eat" j=4=>"nat"
