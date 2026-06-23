let greenBtn = document.getElementById("greenBtn");

greenBtn.addEventListener("click", function (event) {
    event.preventDefault();

    let isValid = true;


    let firstname = document.getElementById("firstname");

    if (firstname.value.length < 1) {
    firstname.style.borderColor = "Red";
        firstname.placeholder = "Input FirstName";
        isValid = false;
        
}
else {
    firstname.style.borderColor = "Green";
}

// LastName Code

let lastname = document.getElementById("lastname");

if (lastname.value.length < 1) {
    lastname.placeholder = "Input LastName";
    lastname.style.borderColor = "Red";
    isValid = false;
}
else{
    lastname.style.borderColor = "Green";
};


// email code

let emailid = document.getElementById("emailid");

if (emailid.value.includes("@")) {
   emailid.style.borderColor="Green";
    emailid.placeholder = "Input valid Email address";
    

    
}
else{
   emailid.placeholder = "Input valid Email address";
    emailid.style.borderColor = "Red";
    isValid = false;
};

// QueryType code

let supportid = document.getElementById("supportid");
let supportinput = document.getElementById("supportinput");
    let generalid = document.getElementById("generalid");
    
    
    if (!supportid.checked && !generalid.checked) {

    supportid.addEventListener("change", () => {
        supportinput.style.borderColor = "green"
        
    });
        
        generalid.addEventListener("change", () => {
    generalid.style.borderColor = "green"
    })
        
    isValid = false;
}

// general code
    
   


let messageid = document.getElementById("Messageid");

if (messageid.value.length < 1) {
    messageid.placeholder = "Enter a message";
    isValid = false;
    
    
}
else{
    messageid.style.borderColor="Green";
};

// inputconsent code

let checkbox = document.getElementById("checkbox");

// checkbox.addEventListener("change", () => {
//     window.alert("go ahead and submit")
    // })
    
    if (!checkbox.checked) {
    isValid = false;
}
    
    
    // Final Submission Button
    if (isValid) {
    let signupid = document.getElementById("signupformid");
    signupid.classList.add("disappearform");

    let thanksid = document.getElementById("thanksid");
    thanksid.classList.add("thanksdivappear");
}


})