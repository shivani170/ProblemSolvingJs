class Solution {
  /**
   * @param {number[]} nums
   * @param {number} target
   * @return {number[]}
   */
  twoSum(nums, target) {
    if(!nums.length) return "Array is empty";
    let output = [];
    let match = false;
    for (let i = 0; i < nums.length; i++) {
      for (let j = i + 1; j < nums.length; j++) {
        if (nums[i] + nums[j] === target) {
          output.push(i);
          output.push(j);
          match = true;
          break;
        }
      }
      if (match) break;
    }
    if(!match) return "Sum is not equivalent to target";
    return output;
  }
}
const nums = [2, 1, 11, 15];
const target = 9;
const solution = new Solution();
console.log(solution.twoSum(nums, target));
