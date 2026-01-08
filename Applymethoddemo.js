//Apply Method Demo
const sInfo = {
   sDetails : function(qualification,branch){
    return this.sId + " " + this.sName + " " + qualification + " " +  branch;
   },
};
const details ={
    sId : "23FE1A05N7",
    sName : "Joycee Fleroma",
};
console.log(sInfo.sDetails.apply (details,["Btech","CSE"]));
