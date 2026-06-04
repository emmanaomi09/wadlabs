let age = 20;
var course = "BBIT";
const university = "Strathmore";
//redeclaration
let age  = 25; // This will cause an error because 'age' has already been declared with 'let'
var course = "BBA"; // This will work because 'course' is declared with 'var', which allows redeclaration
const university = "Nairobi University"; // This will cause an error because 'university' has already been declared with 'const' and cannot be redeclared 

if(true){
    let time = "11:30am";
    var day = "4th";
    const year = "2026";
}
console.log(year);
console.log(day);
console.log(time);