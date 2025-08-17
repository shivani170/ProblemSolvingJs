

// https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/description



// [2639. Find the Width of Columns of a Grid]
// Input: grid = [[1],[22],[333]]
// Output: [3]
// Explanation: In the 0th column, 333 is of length 3

const grid = [[1],[22],[333]]

for (i=0; i<grid.length; i++){
    let _output  = ''
    for(j=0; j<grid[i].length; j++){
      const _str =  grid[i][j]
    //   console.log(_str)
        _output = _str.toString().length
    }
    console.log('_output', _output)
}



const arr = [1,2,3,4,6, 5]
let maxNum = 0

for(i=0; i<arr.length-1; i++){
    if (arr[i] > arr[i+1]){
        maxNum=arr[i]
    }
    else{
        maxNum=arr[i+1]
    }
}
console.log(maxNum)