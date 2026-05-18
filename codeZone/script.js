// const arr = [1,2,3,4,5]

// function sumOfTripledEvens(array){
//     return array.filter((num) => num % 2 === 0)
//     .map((num) => num * 3)
//     .reduce((sumOfTripledEvens, currentEven) => sumOfTripledEvens += currentEven)
// }
// let result = sumOfTripledEvens(arr)
// console.log(result)

let arr = [5, 3, 8, 1];
let sorted = arr.sort()
console.log(sorted)
console.log(sorted.indexOf(5))
function filterRangeInPlace(arr, a, b){
    let sortedArray = arr.sort();
    let indexOfA = sortedArray.indexOf(a)
    sortedArray.spl
    let indexOfB = sortedArray.indexOf(b)
    return arr.filter((num) => num >= a && num <= b )
  }

// let result = filterRange(arr, 1, 4)
// console.log(result)

