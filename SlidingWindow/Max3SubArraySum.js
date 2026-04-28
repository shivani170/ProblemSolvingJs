const getMax3SubArray = (arr, k) => {
  let maxSum = -Infinity;;
  for (let i = 0; i < arr.length; i++) {
    let sum = 0;
    for (let j = i; j < i + k; j++) {
      sum += arr[j];
    }
    if (sum > maxSum) {
      maxSum = sum;
    }
  }
  console.log(maxSum);
};

const arr = [5, 1, 3, 2, 11, 5, 7, 8];

getMax3SubArray(arr, 3);
