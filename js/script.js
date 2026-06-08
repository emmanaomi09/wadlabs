//function definition
/**
 * A function that calculates the area of a rectangle
 * @param {int} height 
 * @param {int} width 
 * @returns {int} area 
 */
function calculateArea(height, width)
{
    if(height == null)
    {
        console.log("Height is missing")
    }
    else if(width == null)
    {
        console.log("Width is missing")
    }
    else
    {
        let area = height * width
        return area
    }
    //console.log(" function calculateArea")
    //alert("Function called/executed");

    let area = height * width
    return area 
    //console.log(" function calculateArea")
    //alert("Function called/executed");
}
//return a value is NOT printing out
// execution - called 
console.log(calculateArea(20, 3))
console.log(calculateArea(20)) // width is missing
console.log(calculateArea()) // height is missing

//function expression
const add = function(number_1, number_2)
{
    return number_1 + number_2
}
console.log( add(4, 2))

//arrow functions
const multiply = (x, y) => x * y;

console.log(multiply(2, 3));