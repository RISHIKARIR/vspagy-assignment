let searchinput = document.querySelector("#searchbox");

const cards = document.querySelectorAll(".main-card");




searchinput.addEventListener("input", () => {
  const search = searchinput.value.toLowerCase();

  cards.forEach(card => {
    const name = card.querySelector(".name").innerText.toLowerCase();

    if (name.includes(search)) {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
});





cards.forEach(card => {
  card.addEventListener("click", () => {
      const name = card.dataset.name;
    const referral = card.dataset.referral;
    const completed = card.dataset.completed;
    localStorage.setItem("advisorName", name);
    localStorage.setItem("totalReferral", referral);
    localStorage.setItem("completedReferral", completed);

    window.location.href = "detail.html";
  });
});


