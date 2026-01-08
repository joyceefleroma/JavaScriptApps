//call Back Function as Anonymous function
let prices = [20000,30000,50000,40000];
const newPrices = prices.map((val)=>{
    return val-5000;
});
console.log(newPrices);
//call back function with name
function sample() {
    console.group("Hi");
}
function demo(callback){
    return callback;
}
demo(sample());
