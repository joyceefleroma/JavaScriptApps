const studentDetails = () => {
    console.log("Studnet Info");
    setTimeout(() => {
        let rollNumber = [1,2,3,4];
        console.log(rollNumber);
        setTimeout((rollNum) => {
            const data = {
                sname:"Joycee",
                qualification:"BTech"
            };
            console.log(`name is ${data.sname} 
                qualification ${data.qualification}
                rollNumber ${rollNum}`);
        },2000,rollNumber[1]);
    },2000);
};
studentDetails();