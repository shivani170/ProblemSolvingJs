const maxArea = (heights) => {
  let left = 0;
  let right = heights.length - 1;
  let maxHeight = 0;

  while (left < right) {
    let height = Math.min(heights[left], heights[right]);
    let width = right - left;

    let area = height * width;

    maxHeight = Math.max(maxHeight, area);

    if (heights[left] < heights[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxHeight;
};

const height = [1, 7, 2, 5, 4, 7, 3, 6];
console.log(maxArea(height));
