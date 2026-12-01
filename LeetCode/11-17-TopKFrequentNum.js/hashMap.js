const topKFrequent = (nums, k) => {
  let map = new Map();
  for (let num of nums ) {
    if(!map.has(num)) {
    map.set(num, 0)
    }
    map.set(num, map.get(num) + 1)
  }
  return Array.from(map.entries()).sort((a,b) => b[1] - a[1]).slice(0,k).map(([num,]) => num)

};

const nums = [1, 2, 3, 3, 3, 8, 10, 10, 4];
const k = 2;

console.log(topKFrequent(nums, k));