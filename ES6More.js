//multiline strings 
//backtick
let desc = `Vignan's Lara Institute of Technology & Science (VLITS) 
is a private engineering college in Vadlamudi
 Guntur District, Andhra Pradesh, established in 2007, 
 known for quality technical education under the Vignan Group`;
 console.log(desc);
 //string Interpolation
 let Firstname="Joycee";
 let Lastname="Vanja";
 console.log(`${Firstname} ${Lastname}`);
 //Array Destructing
 let pnames=["Realme","LG","Vivo"];
 let [Brand1,Brand2,Brand3] = pnames;
 console.log(Brand1);
 console.log(Brand2);
 console.log(Brand3);
 //object destructing
 const movieinfo={
    moviename:"Bhahubali",
    director:"Rajamouli",
    producer:"Shobhu",
 };
 let {moviename,director,producer}=movieinfo;
 console.log(moviename);
console.log(director);
console.log(producer);
