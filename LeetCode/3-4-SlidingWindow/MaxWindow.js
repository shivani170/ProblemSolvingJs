const arr = [1,2,3],
  k = 2;


const firstNegativeWindow = (nums, k) => {
  let res = [];
  for (let i = 0; i <= nums.length - k; i++) {
    let max = arr[i]
    for (let j = 0; j < k; j++) {
      if (arr[i + j] > max) {
         max = arr[i + j]
      }
       max
    }
    res.push(max)
  }
  console.log(res);
};
firstNegativeWindow(arr, k);
