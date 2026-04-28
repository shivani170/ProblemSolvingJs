const arr = [1,2,3],
  k = 2;


const firstNegativeWindow = (nums, k) => {
  let res = [];
  for (let i = 0; i <= nums.length - k; i++) {
    let min = arr[i]
    for (let j = 0; j < k; j++) {
      if (arr[i + j] < min) {
         min = arr[i + j]
      }
       min
    }
    res.push(min)
  }
  console.log(res);
};
firstNegativeWindow(arr, k);
