const getMaxSum = (arr, subArrayCount) => {
  let maxSum = -1;
  let subArray = [];

  for (let i = 0; i < arr.length; i++) {

    let sum = 0
    for (let i = 0; i < subArrayCount; i++) {
        sum += arr[i]
    }
    
    if (sum > maxSum) {
      maxSum = sum;
      subArray = []
      subArray.push(arr[i]);
      subArray.push(arr[i + 1]);
      subArray.push(arr[i + 2]);
    }
  }
  return subArray
};
// drive code
const arr = [2, 3, 5, 2, 9, 7, 1];
const output = getMaxSum(arr, 3);
console.log(output);
