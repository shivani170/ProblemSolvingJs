const arr = [1, 1, 0, 1, 1, 0, 1];

//longest binary subarray replace at most k elements

const BinaryLongestSubArray = (arr, k) => {
  let maxLength = 0;
  let longestSub = [];
  let l = 0;
  let oddCount = 0;

  for (let r = 0; r < arr.length; r++) {
    if (arr[r] === 0) {
      oddCount++;
    }

    while (oddCount > k) {
      if (arr[l] === 0) {
        zeroCount--;
      }
      l++;
    }

    longestSub.push(arr[r]);
    maxLength = Math.max(maxLength, r - l + 1);
  }
  console.log(maxLength, longestSub);
};

BinaryLongestSubArray(arr, 2);
