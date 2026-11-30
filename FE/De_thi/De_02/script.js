const form = document.querySelector("#commentForm");

form.addEventListener("submit", function (event) {
  let email = document.getElementById("email").value.trim();
  let rating = document.getElementById("rating").value.trim();
  let comment = document.getElementById("comment").value.trim();

  if (email === "" || rating === "" || comment === "") {
    event.preventDefault();
    alert("Vui long nhap day du thong tin");
    return;
  }
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    event.preventDefault();
    alert("Email khong hop le");
    return;
  }

  if (isNaN(rating)) {
    event.preventDefault();
    alert("Rating phai la so");
    return;
  }

  alert("Gui form thanh cong");
});
