const s = "AAABBCCD"
const k = 2

// Longest Repeating Character Replacement at most k times 

export const LongestRepeatingCharReplacement = () => {
  let l = 0
  let r = 0
  let map = new Map()
  let maxFreq = 0
  let maxLen = 0

  while(r < s.length){
    map.set(s[r], (map.get(s[r]) || 0) + 1)
    maxFreq = (Math.max(maxFreq, (map.get(s[r]) )))
    while((r - l + 1) - maxFreq > k ){
        map.set(s[l], map.get(s[l]) - 1)
        l++
    }
    maxLen = Math.max(maxLen, r - l + 1)
    r++
  }
  console.log(maxLen)
}
LongestRepeatingCharReplacement()
