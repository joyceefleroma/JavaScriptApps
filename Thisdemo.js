//This Keyword
const empInfo = {
    eFirstName : "Joycee",
    eLastName : "Fleroma",
    Fullname : function () {
        return this.eFirstName + " " + this.eLastName; 
       },
};
console.log(empInfo.Fullname());