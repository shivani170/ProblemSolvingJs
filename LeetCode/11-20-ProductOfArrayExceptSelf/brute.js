
productExceptSelf = (nums) => {
let output = []
for(let i = 0; i < nums.length; i++){
    let product = 1
    for(let j = 0; j < nums.length; j++){
        if(i === j){
            continue
        }else{
            product *= nums[j]
        }
    }
    output.push(product)
}
return output
}
const nums = [1,2,4,6]
// output = [ 48, 24, 12, 8 ]


console.log(productExceptSelf(nums));

// let i=0;1 j=0,1 elm=1
// let i=0;1 j=1,2 elm=2
