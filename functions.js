//rest Parameter
const printNumbers=(a,b,...c)=>
   {
    console.log(a);
    console.log(b);
    console.log(...c);
   }
printNumbers(10,20,30,40,50);
//default parameters
const sumNumbers = (a,b=20) =>
{
    console.log(a+b);
}
sumNumbers(20);
