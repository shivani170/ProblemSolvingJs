const maxArea = (heights) => {
  let total = 0;
  let left = 0;
  let right = heights.length - 1;

  let leftMax = 0;
  let rightMax = 0;

  while (left < right) {
    if (heights[left] < heights[right]) {
      if (heights[left] >= leftMax) {
        leftMax = heights[left];
      } else {
        total += leftMax - heights[left];
      }
      left++;
    } else {
      if (height[right] >= rightMax) {
        rightMax = height[right];
      } else {
        total += rightMax - height[right];
      }
      right--;
    }
  }
  return total;
};
const height = [0, 2, 0, 3, 1, 0, 1, 3, 2, 1];
console.log(maxArea(height));

// left=0, leftMax=0, right=0, rightMax=9, heights[left]=0, heights[leftMax]=0, heights[right]=1, heights[rightMax]=0
