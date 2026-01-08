const bubblegame = new Promise((resolve, reject)=>{
const randomnumber =Math.floor(Math.random()*10)+1;
if (randomnumber >= 4){
    resolve("Good Movie");
}else
{
    reject("Not A Good Movie Time Waste");
}
});
bubblegame.then((result)=>{
    console.log(result);
}).catch((result)=>{
    console.log(result);
});
