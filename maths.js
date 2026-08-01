function Add(a,b){
    return a+b;
}
module.exports=Add;

function calculator(a, b, operator) {
    if (operator == "+") {
        return a + b;
    } else if (operator == "-") {
        return a - b;
    } else if (operator == "*") {
        return a * b;
    } else if (operator == "/") {
        return a / b;
    } else {
        return "Invalid operator";
    }
}

console.log(calculator(10, 5, "+")); // 15
console.log(calculator(10, 5, "-")); // 5
console.log(calculator(10, 5, "*")); // 50
console.log(calculator(10, 5, "/")); // 2
module.exports=calculator;


function Subtraction(num1,num2) 
{
console.log("Subtraction  of",num1,num2,"is",num1-num2);
}
Subtraction(90,3);
module.exports=Subtraction;



function Subtraction(a,b){
    return a-b;
}
module.exports=Subtraction;
