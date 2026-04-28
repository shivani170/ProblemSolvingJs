// Given a string s, find the length of the longest substring without duplicate characters.
const s = "abcabcbb";
// Output: 3

const longestSubstring = (str) => {
  const arr = str.split("");
  let maxLength = 0;

  for (let i = 0; i < arr.length; i++) {
    let maxVal = [arr[i]];

    for (let j = i + 1; j < arr.length; j++) {
      if (maxVal.includes(arr[j])) break;
      maxVal.push(arr[j]);
    }
    if (maxVal.length > maxLength) {
      maxLength = maxVal.length;
    }
  }
  console.log(maxLength);
};

longestSubstring(s);

// i = 0=>"a", maxVal=["a"], j=1=>"b", maxVal=["a","b"]
// i = 0=>"a", maxVal=["a","b"], j=2=>"c", maxVal=["a","b","c"]

// i = 1=>"b", maxVal=["b"], j=2=>"c", maxVal=["b","c"]
// i = 1=>"b", maxVal=["b", "c"], j=3=>"a", maxVal=["b","c","a"]
