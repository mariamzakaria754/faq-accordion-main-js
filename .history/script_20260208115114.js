const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const question = item.querySelector(".question");
  const answer = item.querySelector(".answer");
  const icon = item.querySelector(".icon");

  question.addEventListener("click", () => {
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
        otherItem.querySelector(".icon").src = "./assets/images/icon-plus.svg";
      }
    });
    // افتح / اقفل السؤال الحالي
    item.classList.toggle("active");

    if (answer.style.display === "none") {
      answer.style.display = "block";
      icon.src = "./assets/images/icon-minus.svg";
    } else {
      answer.style.display = "none";
      icon.src = "./assets/images/icon-plus.svg";
    }
  };);
});
