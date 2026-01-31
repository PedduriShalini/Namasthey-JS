let number = 0;

const countText = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");

incrementBtn.addEventListener("click", function () {
  number = number + 1;
  countText.innerHTML = "Count: " + number;
});

decrementBtn.addEventListener("click", function () {
  if (number === 0) {
    console.log("Counter cannot be less than 0");
  } else {
    number = number - 1;
    countText.innerHTML = "Count: " + number;
  }
});

