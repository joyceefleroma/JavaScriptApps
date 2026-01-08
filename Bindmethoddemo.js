//Bind Method
const movieInfo  = {
    movieDetails : function(){
        return this.heroName + " " + this.villanName;
    },
};
const pushpa = {
    heroName : "AlluArjun",
    villanName : "Fahad Fassal",
};
let result = movieInfo.movieDetails.bind(pushpa)
console.log(result());