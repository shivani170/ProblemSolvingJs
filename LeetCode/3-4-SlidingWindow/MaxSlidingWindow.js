// Sliding window max
// You are given an array of integer nums, there is a sliding window of size k,
// which is moving from very left to very right.
// - You can only see the k numbers in the window
// - Each time sliding window moves right by one position
const maxSlidingWindow = (nums, k) => {
  let left = 0;
  let maxNum = 0;
  const slidingWindow = [];
  for (let right = left + 1; right < k; right++) {
    if (nums[right] > nums[left]) {
      maxNum = nums[right];
    }
    ++left;
  }
slidingWindow.push(maxNum);

  console.log(slidingWindow);
};

const nums = [1, 3, -1, -3, 5, 3, 6, 7];
const k = 3;
maxSlidingWindow(nums, k);

// Dry Run
left = 0, right = 1, maxNum = 3, slidingWindow = [3]
left = 1, right = 2, maxNum = 3, slidingWindow = [3]
