const str = "No lemon, no melon"

const validPalindrome = (str) => {
    let newStr = str.toLowerCase().replace(/[^a-z0-9]/g, "").split(" ").join("")
    let totalLen = newStr.length
    let median = Math.floor(totalLen / 2);
    console.log(newStr)

    const firstHalf = newStr.substring(0, median)
    let secondHalf = ""


    for(let i = totalLen - 1; i > median; i--){
        secondHalf += newStr[i]
    }

    if(totalLen % 2 !== 1 ){
        secondHalf.slice(1)

    }
    console.log("first", firstHalf) 
    console.log("second",secondHalf)

    return firstHalf === secondHalf
}

console.log(validPalindrome(str))