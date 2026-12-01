productExceptSelf = (nums) => {
  let output = [];

  let totalProduct = 1;
  for (let i = 0; i < nums.length; i++) {
    totalProduct *= nums[i];
  }

  console.log(totalProduct)
  for (let j = 0; j < nums.length; j++) {
    output.push(totalProduct / nums[j]);
  }
  return output;
};
const nums = [1, 2, 4, 6];

console.log(productExceptSelf(nums));

// let i=0;1 j=0,1 elm=1
// let i=0;1 j=1,2 elm=2
