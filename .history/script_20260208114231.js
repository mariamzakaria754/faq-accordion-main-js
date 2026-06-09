const faqItems = document.querySelectorAll(".faq-item");
faqItems.forEach((item) => {
  const question = item.querySelector(".question");
  const answer = item.querySelector(".answer");
  const icon = item.querySelector(".icon");
  question.addEventListener("click", () => {
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.querySelector(".answer").style.display = "none";
        otherItem.querySelector(".icon").src = "./assets/images/icon-plus.svg";
      }
    });
        if (answer.style.display === "none") {
          answer.style.display = "block";
          icon.src = "./assets/images/icon-minus.svg";
        } else {
          answer.style.display = "none";
          icon.src = "./assets/images/icon-plus.svg";
        }
      }
    });
  });

