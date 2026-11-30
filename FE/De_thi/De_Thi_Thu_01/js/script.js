// coding implementation
const form = document.querySelector(".frmorder");

form.addEventListener("submit", function (event) {
  let fullname = document.getElementById("fullname").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let email = document.getElementById("email").value.trim();
  let quantity = document.getElementById("quantity").value.trim();

  if (fullname === "" || phone === "" || email === "" || quantity === "") {
    event.preventDefault();
    alert("Vui long nhap day du thong tin");
    return;
  }

  let phoneRegex = /^0\d{9}$/
  if (!phoneRegex.test(phone)) {
    event.preventDefault();
    alert("Phone phai la 10 chu so");
    return;
  }

  if (isNaN(quantity) || Number(quantity) <= 0) {
    event.preventDefault();
    alert("So luong phai la so lon hon 0");
    return;
  }

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    event.preventDefault();
    alert("Email khong hop le");
    return;
  }

  alert("Gui form thanh cong");
});
// end coding implementation
