function twoSum(nums, target){
    for(let i = 0; i < nums.length; i++){
        for(let j = i + 1; j < nums.length; j++){
            if(nums[i] + nums[j] === target){
                return [i,j]
            }
        }
    }
        return false
}
const arr1 = [1,2,3,4,5,6,78,9]
console.log(twoSum(arr1, 3))


function twoSum(nums, target){
    const mapArr = new Map()
    for(let i = 0; i < nums.length; i++){
        mapArr.set( nums[i], i)
       const newVal = target - nums[i]
       if(mapArr.has(newVal)){
        return i, nums[i]
       }else {
        false
       }
    }
}
const arr2 = [1,2,3,4]
// console.log(twoSum(arr2, 3))
