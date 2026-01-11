
let number = document.querySelector("input");
let form = document.querySelector(".Login-form");
let error = document.querySelector("#error");





number.addEventListener("input",(e)=>{
  e.target.value = e.target.value.replace(/[^0-9]/g, "");
  console.log("Inputting");
})



form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const value = number.value;

  const isValid = /^[6-9][0-9]{9}$/.test(value);
    
  if(!isValid){
        error.classList.remove("hidden");

        return;
    }else{
        error.classList.add("hidden");
        localStorage.setItem("contact",value);
        window.location.href = "otp.html";
    }

})








verify.addEventListener("click",()=>{
    console.log(haveotp);
    // if(haveotp==""){
    //     alert("Please enter a valid otp");
    //     return;
    // }






})



















