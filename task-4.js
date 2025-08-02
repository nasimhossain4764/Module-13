//-----01-----
const a = isNaN("11");
console.log(a);    //false

// The term "Type coercion"- means JavaScript will convert one data type to another automatically when needed. In JavaScript "11" is considered as a string but when we pass it to isNaN() function, the isNaN() converted the string as a number. That's why it shows false as output.


// ----02------
const b = isNaN(2 - 10);
console.log(b);     //false

// 2-10 = -8; which is a number. So, it will show false as output.


