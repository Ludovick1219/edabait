document.addEventListener("DOMContentLoaded", function () {
  const minusButtons = document.querySelectorAll(".fa-minus-circle");
  const plusButtons = document.querySelectorAll(".fa-plus-circle");
  const deleteButtons = document.querySelectorAll(".fa-trash-alt");
  const likeButtons = document.querySelectorAll(".fa-heart");

  plusButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Find the quantity input near this button
      const quantityInput = this.parentElement.querySelector(".quantity");
      let currentValue = parseInt(quantityInput.innerText);
      quantityInput.innerText = currentValue + 1;

      updateTotalPrice(); // Update total whenever quantity changes
    });
  });

  minusButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const quantityInput = this.parentElement.querySelector(".quantity");
      let currentValue = parseInt(quantityInput.innerText);

      if (currentValue > 1) {
        quantityInput.innerText = currentValue - 1;
        updateTotalPrice();
      }
    });
  });

  deleteButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove the entire cart item (the parent card/div)
      this.closest(".cart-item").remove();
      updateTotalPrice();
    });
  });

  likeButtons.forEach((heart) => {
    heart.addEventListener("click", function () {
      // Toggle the 'liked' class which turns the heart red
      this.classList.toggle("liked");
    });
  });

  function updateTotalPrice() {
    let total = 0;

    document.querySelectorAll(".cart-item").forEach((item) => {
      // Get price (remove "$" and convert to number)
      const priceText = item.querySelector(".price").innerText;
      const price = parseFloat(priceText.replace("$", ""));

      const quantity = parseInt(item.querySelector(".quantity").innerText);

      total += price * quantity;
    });

    document.querySelector("#total").innerText = total.toFixed(2);
  }

  updateTotalPrice();
});
