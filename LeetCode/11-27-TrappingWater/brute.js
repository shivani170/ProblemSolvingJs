const trappingWater = (height) => {
  let total = 0;
  for (let i = 0; i < height.length; i++) {
    let leftMax = 0;
    let rightMax = 0;
    for (let left = 0; left <= i; left++) {
      if (height[left] > leftMax) {
        leftMax = Math.max(leftMax, height[left]);
      }
    }
    for (let right = height.length - 1; right >= i; right--) {
      if (height[right] > rightMax) {
        rightMax = Math.max(rightMax, height[right]);
      }
    }
    total += Math.min(rightMax, leftMax) - height[i];
  }
  return total;
};
const height = [0, 2, 0, 3, 1, 0, 1, 3, 2, 1];
console.log(trappingWater(height));
