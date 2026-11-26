
function initialise(){
    "use strict";
    const submitIntake = document.getElementById("contactForm");
    submitIntake.addEventListener("submit", submitHandler);
}

function submitHandler(event){
    "use strict";
    event.preventDefault();
    console.log(document.getElementById("email").value);
    console.log("Form Submitted");
}

window.onload = initialise;