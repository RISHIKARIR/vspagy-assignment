const advisorName = document.getElementById("advisorName");
const referral = document.getElementById("referralCount");
const completed = document.getElementById("completedCount");
const toast = document.getElementById("toast");

advisorName.textContent = localStorage.getItem("advisorName");
referral.textContent = localStorage.getItem("totalReferral");
completed.textContent = localStorage.getItem("completedReferral");

const inputs = document.querySelectorAll(".contact-input");
const updateBtn = document.getElementById("updateBtn");

const regex = /^[6-9][0-9]{9}$/;



inputs.forEach(input => {
  input.addEventListener("input", e => {
    e.target.value = e.target.value.replace(/[^0-9]/g, "");
  });
});
updateBtn.addEventListener("click", () => {
  let allValid = true;

  inputs.forEach(input => {
    const card = input.closest(".contact-card");
    const errorText = card.querySelector(".error-text");
    const value = input.value.trim();

    card.classList.remove("error");
    errorText.classList.add("hidden");

    if (!regex.test(value)) {
      card.classList.add("error");
      errorText.classList.remove("hidden");
      allValid = false;
    }
  });

  if (!allValid) return;

  toast.classList.remove("hidden");

  setTimeout(() => {
    toast.classList.add("hidden");
    window.location.href = "home.html";
  }, 2000);
});