const maxArea = (heights) => {
    let maxHeight = 0
    for (let i=0; i < heights.length; i++ ){
        for (let j=i + 1; j < heights.length; j++ ){
            let height = Math.min(heights[i], heights[j])

            let width = j - i

            let area = height * width
            if(area > maxHeight){
                maxHeight = area
            }
        }
    }
            return maxHeight
}

const height = [1,7,2,5,4,7,3,6]
console.log(maxArea(height))

// Dry Run:
// i=0; j=1; diff= 1; maxHeight= 1
// i=0; j=2; diff= 1; maxHeight= 1
// i=0; j=3; diff= 1; maxHeight= 1
// i=0; j=4; diff= 1; maxHeight=1
// i=0; j=5; diff= 1; maxHeight=1
// i=0; j=6; diff= 1; maxHeight=1
// i=0; j=7; diff= 1; maxHeight=1

// i=1; j=2; diff= 2; maxHeight= 2
// i=1; j=3; diff= 5; maxHeight= 5
// i=1; j=4; diff= 4; maxHeight=1
// i=1; j=5; diff= 1; maxHeight=1
// i=1; j=6; diff= 1; maxHeight=1
// i=1; j=7; diff= 1; maxHeight=1


