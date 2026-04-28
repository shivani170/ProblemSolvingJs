const arr = [-8, 2, 3, -6, 1],
  k = 2;
const firstNegativeWindow = (nums, k) => {
  let res = [];
  for (let i = 0; i <= nums.length - k; i++) {
    let found = false;
    for (let j = 0; j < k; j++) {
      if (arr[i + j] < 0) {
        res.push(arr[i + j]);
        found = true;
        break;
      }
    }
    if (!found) {
      res.push(0);
    }
  }
  console.log(res);
};
firstNegativeWindow(arr, k);
