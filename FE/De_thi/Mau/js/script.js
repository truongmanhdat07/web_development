// coding implementation
const form = document.querySelector(".frmcomment form");

form.addEventListener("submit", function (event) {
  let email = document.getElementById("email").value.trim();
  let comment = document.getElementById("com").value.trim();
  let rate = document.getElementById("rate").value.trim();

  if (email === "" || comment === "" || rate === "") {
    alert("Vui long nhap day du thong tin");
    event.preventDefault();
    return;
  }
  if (isNaN(rate) || Number(rate) <= 0) {
    alert("Rate phai la 1 so nguyen");
    event.preventDefault();
    return;
  }
  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert("Email khong dung dinh dang");
    event.preventDefault();
    return;
  }

  alert("Gui form thanh cong");
});

// end coding implementation
