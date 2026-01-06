function calculateAge(){
    let bob = document.getElementById("bob").value;

    if(bob ===""){
    document.getElementById("result").innerHTML = "Please enter your date of birth";
    return;
    }
    let birthDate = new Date(bob);
    let today = new Date();

    let ageYears = today.getFullYear() - birthDate.getFullYear();
    let ageMonth = today.getMonth() - birthDate.getMonth();
    let ageDays = today.getDate() - birthDate.getDate();

    if(ageDays < 0){
        ageMonth--;
        ageDays += new Date(today.getFullYear(), today.getMonth(), 0).getDate();

    } 
    if(ageMonth < 0){
        ageYears--;
        ageMonth += 12;
    }
    

    document.getElementById("result").innerHTML = `You are ${ageYears} years, ${ageMonth} months, and ${ageDays} days old.`;    
}