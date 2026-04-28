// Time Complexity: O(n)

const arr = [5, 2, 9, 1, 7]
const target = 7

const linearSearch = (arr, target) => {
    for(let i = 0; i < arr.length; i++){
        if(arr[i] === target){
            console.log(i)
        }
    }
}

linearSearch(arr, target)