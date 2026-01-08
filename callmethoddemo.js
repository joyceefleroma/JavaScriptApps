//Call Method
const pInfo = {
    pDetails : function (rating,price) {
        return this.pId + " " + this.pName + " " + rating + " " + price;   
    },
};
const product = {
    pId : 2006,
    pName : "VIVO",
};
//call Method
console.log(pInfo.pDetails.call(product,5,200000));