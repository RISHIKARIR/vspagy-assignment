
let verify = document.querySelector(".verify");
let haveotp = document.querySelectorAll(".otp-box");
let input = document.querySelector("input");
let otp_error = document.querySelector("#error-otp")



let contact = document.querySelector(".contact-no");


contact.innerHTML = localStorage.getItem("contact");


// haveotp.forEach((element,index) => {

//     element.addEventListener("input",(e)=>{
//         console.log(e.target.value);
//     })
    
// });


input.addEventListener("input",(e)=>{
  e.target.value = e.target.value.replace(/[^0-9]/g, "");
 
})



verify.addEventListener("click",(e)=>{
    e.preventDefault();

    for(let i = 0;i<haveotp.length;i++){
        if(!haveotp[i].value){
            otp_error.classList.remove("hidden");
            return;
        }
           
        
    }

     otp_error.classList.add("hidden");
     window.location.href = "home.html";
})
