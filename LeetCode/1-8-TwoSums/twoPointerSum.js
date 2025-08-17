class Solution {
  /**
   * @param {number[]} nums
   * @param {number} target
   * @return {number[]}
   */
  twoSum(nums, target) {
    if (!nums.length) return "Array is empty";
    const sortedArr = nums.sort()
    let leftPtr = 0;
    let rightPtr = nums.length - 1;


    while (leftPtr !== rightPtr) {
      if (sortedArr[leftPtr] + sortedArr[rightPtr] === target) {
        return true;
      }
      if (sortedArr[leftPtr] + sortedArr[rightPtr] < target) {
        leftPtr = leftPtr + 1;
      }
      if (sortedArr[leftPtr] + sortedArr[rightPtr] > target) {
        rightPtr = rightPtr - 1;
      }
    }
    return false;
  }
}
const nums = [2, 1, 11, 15];
const target = 13;
const solution = new Solution();
console.log(solution.twoSum(nums, target));
