const nums = [2, 5, 1, 7, 10];
const k = 14;
// Longest Sub array with sum less than k
const LongestSubArray = (arr) => {
  let l = 0;
  let r = 0;
  let maxSubLen = 0;
  let sum = 0
  while (r < arr.length) {
    sum = sum + arr[r];
    while (sum <= k) {
      maxSubLen = Math.max(sum, r - l + 1);
    }
    if (sum > k) {
      sum = sum - arr[l];
      l++;
    }
      r++;
  }
};
LongestSubArray(nums);

((l = 0), (r = [0, 1, 2, 3]), (sum = [2, 7, 8, 16]), (maxSubLen = 3));
((l = 1), (r = [0, 1, 2, 3]), (sum = [2, 7, 8, 16]), (maxSubLen = 3));
((l = 1), (r = [3,4]), (sum = [14, 24]), (maxSubLen = 3));
((l = 2), (r = [4]), (sum = [19]), (maxSubLen = 3));


