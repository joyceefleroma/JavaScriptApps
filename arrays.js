//Arrays in js
//ways to create an Array
let p_names =["realme","vivo","Samsung","LG"];//literal syntax
let prices =new Array(20000,30000,50000,40000);//object syntax
//To get Array Values
console.log(p_names[2]);
for (let names of p_names)
{
    console.log(names);
}
//using for each method
let names =p_names.forEach(
    (val) => {
        console.log(val);
    }
)
//to add elements
//push method,unshift method,splice method
p_names.push("oneplus");
for (let names of p_names)
{
    console.log(names);
}
p_names.unshift("poco");
for (let names of p_names)
{
    console.log(names);
}
p_names.splice(2,0,"oppo","moto");
for (let names of p_names)
{
    console.log(names);
} 
//remove elements
//pop,shift,splice,(Delete operations)
p_names.pop();
for (let names of p_names)
{
    console.log(names);
}
p_names.shift();
for (let names of p_names)
{
    console.log(names);
}
p_names.splice(2,1);
for (let names of p_names)
{
    console.log(names);
}
//delete p_names [3];
//for (let names of p_names)
//{
  //  console.log(names);
//}
//portion of an Array
//slice method
console.log(p_names.slice(2,4));
console.log(p_names.slice(-4,-2));
//To Search
//index of,last index of,includes,find (Methods)
console.log(p_names.indexOf("realme"));
//sort method
console.log(p_names.sort());
console.log(p_names.reverse());
//Array Advance Methods(ES6)
//reduce
let sum = prices.reduce((total,value)=>{
    return total+value;
});
console.log(sum);
//map
let offerprice = prices.map((value)=>
{
    return value-5000;
})
console.log(offerprice);
//To concate
let p_names1 = ["moto","poco"];
console.log(p_names.concat(p_names1));
//spread Operator
let brands =[...p_names,...p_names1];



