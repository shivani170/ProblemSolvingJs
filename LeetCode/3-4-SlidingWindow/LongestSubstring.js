const a = "geeks";

const findLongestSubstring = (subStr) => {
  let maxLength = 0;
  const newSubArr = subStr.split(""); // ["g", "e", "e", "k", "s"]

  for (let left = 0; left < newSubArr.length; left++) {
    const res = [newSubArr[left]];

    for (let right = left + 1; right < newSubArr.length; right++)
      if (!res.includes(newSubArr[right])) {
        res.push(newSubArr[right]);
      } else {
        break;
      }

    if (maxLength < res.length) {
      maxLength = res.length;
    }
  }
  console.log(maxLength);
  return maxLength;
};
findLongestSubstring(a);

// ((i = 0), (left = 0), (right = 1), (maxLength = 2));
// res = [g,e];
// ((i = 0), (left = 0), (right = 2), (maxLength = 2));
// res = [g, e];
// ((i = 2), (left = 2), (right = 3), (maxLength = 2 ));
// res = [e, k];
// ((i = 2), (left = 2), (right = 4), (maxLength = 3));
// res = [e, k, s];

// ((i = 1), (j = 0), (maxLength = 3));


const findLongestSubstringSet = (str) => {
  if (!str || str.length === 0) return 0;

  const seen = new Set();
  let left = 0;
  let maxLength = 0;

  for (let right = 0; right < str.length; right++) {
    const char = str[right];

    while (seen.has(char)) {
      seen.delete(str[left]);
      left++;
    } 

    seen.add(char);
    maxLength = Math.max(maxLength, right - left + 1);
  }

  console.log(maxLength); // or return maxLength
  return maxLength;
};

// Example call:
findLongestSubstringSet("geeks"); // prints and returns 3 ("geks")