const validPalindrome = (str) => {
    const newStr = str.toLowerCase().replace(/[^a-z0-9]/g, "")

    let left = 0
    let right = newStr.length - 1

    while(left < right){

        if(newStr[left] !== newStr[right]){
            return false
        }

        left++
        right--
    }
    return true
}

console.log(validPalindrome("No lemon, no melon"))