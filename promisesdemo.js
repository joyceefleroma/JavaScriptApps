//Promises logic
const movierating = new Promise((resolve, reject)=>{
let rating = 4.5;
if (rating>4){
    resolve("Good Movie");
}else{
    reject("Boss Waste of Our Time");
    }
});
//call promises
movierating.then((result)=>{
    console.log(result);
}).catch((result)=>{
    console.log(result);
});

