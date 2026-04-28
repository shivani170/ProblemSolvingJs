const arr = [1, 2, 3, 4, 5, 6],
  k = 4;

const firstTwoMultipleWindow = (nums, k) => {
  let res = [];
  for (let i = 0; i <= nums.length - k; i++) {
    let m = arr[i];
    for (let j = 0; j < k; j++) {
      m = arr[i + j] * arr[i + j + 1];
      break
    }
    res.push(m);
  }
  console.log(res);
};
firstTwoMultipleWindow(arr, k);


i=0, j=0, m=2, res=[]
