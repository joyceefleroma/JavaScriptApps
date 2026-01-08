//validation logic
function validate(){
    //request data gathering logic
    let user_name = document.getElementById("usrname").value;
    let password = document.getElementById("pass").value;
    let confirm_password = document.getElementById("cnfpass").value;
    let mobile_no = document.getElementById("mobile").value;
    let email = document.getElementById("email").value;
    let dob = new Date(document.getElementById("dob").value);//parsing string into date
    let address = document.getElementById("address").value;
    let degree = document.getElementById("qualification").value;
    let gender = document.querySelector('input[name="Gender"]:checked');
    let skills = document.getElementById("Skills");
    let sskills = Array.from(skills.selectedOptions).map(Option =>Option.value);
    let shift = document.querySelector('input[name="shift"]:checked');
    let resume = document.getElementById("resume");

    let regex = /[a-z][A-Z]/;//regular expression;
    let mbregex = /[0-9]{10}/;
    let emailregex = /[a-zA-z0-9_]+@gmail.com/;
    let today = new Date();
    //validation logic
    if(user_name == ""){
        alert("Please enter username.");
        return false;
    }
    if(password == ""){
        alert("please enter password.");
        return false;
    }
   
    if(password.length<8 || password.length>12){
        alert("password should be minimum 8 characters and maximum 12 characters");
        return false;
        
    }
    if(!regex.test(password)){
        alert("password should be combination of alpha(small letters,capital letters)");
        return false;
    }
    if(confirm_password != password){
        alert("password not matched");
        return false;
    }
    if(!gender){
        alert("please select a gender");
        return false;
    }
     if(mobile_no ==""){
        alert("please enter mobile number");
        return false;
    }
    // if(mobile_no.length <10){
    //     alert("mobile number should be 10 digits");
    //     return false;
    // }
    if(!mbregex.test(mobile_no)){
        alert("Mobile number should contain only 10 digits");
        return false;
    }
    if(email ==""){
        alert("please enter email");
        return false;
    }
    if(!email.includes(".com")){
        alert("enter valid email");
        return false;
    }
    if(!emailregex.test(email)){
        alert("email should include only alphanum & '_' and domain should be gmail");
        return false;
    }
    if(dob==""){
        alert("Please select a  date of birth");
        return false;
    }
    if(dob > today){
        
        alert("select a valid DOB");
        return false;
    }
    if(address == ""){
        alert("Enter your address");
        return false;
    }
    if(degree ==""){
        alert("Select a valid degree");
        return false;
    }
    if(sskills.length==0){
        alert("select skills");
        return false;
    }
    if(!shift){
    alert("select your preffered shift");
    return false;
    }
    if(resume.files.length==0){
        alert("Upload your resume");
        return false;
    }
    return true;



}