//WithOut Closure
let counter = 1;
const counterResult = () =>{
    let counter = 0;//Global Variable
    counter+=1;
    return counter;
};
console.log(counterResult());
console.log(counterResult());
console.log(counterResult());
