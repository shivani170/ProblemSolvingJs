/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
const topKFrequent = (nums, k) => {
  let output = [];
  const sortedNums = [...nums].sort((a, b) => b - a);
  for (let i = 0; i < nums.length; ) {
    let count = 1;
    for (let j = i + 1; j < nums.length; j++) {
      if (sortedNums[i] === sortedNums[j]) {
        count++;
      } else {
        break;
      }
    }
     output.push({
        num: sortedNums[i],
        count,
      });
      i += count; // it will reduce duplication

  }
  return output.sort((a,b) => b.count - a.count ).slice(0, k).map((item) => item.num);

};

const nums = [1, 2, 3, 3, 3, 8, 10, 10];
const k = 3;

console.log(topKFrequent(nums, k));
