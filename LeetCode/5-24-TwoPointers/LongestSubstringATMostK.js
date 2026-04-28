const s = "aaabbccd";
const k = 2;
const LongestSubstringATMostK = () => {
  let l = 0;
  let r = 0;
  let maxLen = 0;
  let hashMap = new Map();
  let longest = "";

  while (r < s.length) {
    hashMap.set(s[r], (hashMap.get(s[r]) || 0) + 1);

    while (hashMap.size > k) {
      hashMap.set(s[l], hashMap.get(s[l]) - 1);

      if (hashMap.get(s[l]) === 0) {
        hashMap.delete(s[l]);
      }
      l++;
    }

    if (r - l + 1 > maxLen) {
      longest = s.slice(l, r + 1);

      maxLen = Math.max(maxLen, r - l + 1);
    }
    r++;
  }
  console.log(maxLen, longest);
};
LongestSubstringATMostK()
