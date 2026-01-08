//event logic
function Sample(){
    alert("Hi");
}
let btnvalue =document.getElementById("demo");
btnvalue.addEventListener("click",Sample);
function Sample1(){
    alert("Hello");
}
let btnvalue1 =document.getElementById("demo1");
btnvalue1.addEventListener("click",Sample1);

let headervalue = document.getElementById("joy");
const mousehover =()=>{
    headervalue.style.color ="blue";
};
const mouseout =()=>{
    headervalue.style.color ="red";
};
headervalue.addEventListener("mouseover",mousehover);
headervalue.addEventListener("mouseout",mouseout);

let inputvalue = document.getElementById("ip");
let pvalue=document.getElementById("p1");
const inputlogic =() =>{
    let uservalue=inputvalue.value;
    pvalue.textContent=uservalue;
};
inputvalue.addEventListener("input",inputlogic);
