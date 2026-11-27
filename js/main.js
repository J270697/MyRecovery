
function initialise(){
    "use strict";
    const submitIntake = document.getElementById("contactForm");
    submitIntake.addEventListener("submit", submitHandler);
}

function submitHandler(event){
    "use strict";
    event.preventDefault();
    const phone = document.getElementById("phone").value.trim();
    const phonePattern = /^04\d{8}$/;
    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const postcode = document.getElementById("postcode").value.trim();
    const postcodePattern = /^\d{4}$/;
    const feedback = document.getElementById("formFeedback");
    let valid = true;

    if(phonePattern.test(phone)){
        //console.log("Valid phone");
    } else {
        //console.log("Invalid phone")
        valid = false;
    }
    
    if(emailPattern.test(email)){
        //console.log("Valid email");
    } else {
        //console.log("Invalid email")
        valid = false;
    }

    if(postcodePattern.test(postcode)){
        console.log("Valid postcode");
    } else {
        //console.log("Invalid postcode")
        valid = false;
    }

    if(valid){
        feedback.textContent = "Your form is valid! This is a demonstration form.";
    } else {
        feedback.textContent = "Please correct the invalid fields before submitting.";
    }


}

window.onload = initialise;