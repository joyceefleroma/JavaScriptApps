//Asyncawait logic
const movierating = () => {
   return new Promise((resolve,reject) =>{
    let rating = 3.5;
    if (rating >=4 ){
        resolve("Good Movie");
    }else{
        resolve("Bad Movie-Waste of our Time");
    }
});
}
//How to call Promise with Asyncawait
const movieresult = async() =>{
    try {
       const result = await movierating();
       console.log(result);
    }
    catch(error){
        console.log("error");
    }
};
movieresult();