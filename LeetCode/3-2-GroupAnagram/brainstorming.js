const strings = ["eat", "tea", "tan", "ate", "nat", "bat"];
// Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

// Approach 1: sortedArray
// Approach 2: map
// 1. iterate over array of string
// 2. keep the sorted element as an Key
// 3. If string doesn't exist in the map, push the key and the string as value
// 4. If key exist then Push the string in the existing key

const groupAnagram = (strs) => {
  const map = new Map();
  for (let str of strs) {
    key = str.split("").sort().join();
    if (!map.has(key)) {
      map.set(key, []);
    }
    map.get(key).push(str);
  }
  return Array.from(map.values());
};

console.log(groupAnagram(strings));
