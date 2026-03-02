document.getElementById("btn").addEventListener("click", calculateAge);

function calculateAge(){

    const dob = document.getElementById("dob").value;
    const result = document.getElementById("result");

    // Empty check
    if(dob === ""){
        result.innerHTML = "⚠ Please select your birth date";
        return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    // Future date check
    if(birthDate > today){
        result.innerHTML = "⚠ Birth date cannot be in future";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if(days < 0){
        months--;
        let lastMonthDays = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += lastMonthDays;
    }

    if(months < 0){
        years--;
        months += 12;
    }

    result.innerHTML = `${years} Years ${months} Months ${days} Days`;
}