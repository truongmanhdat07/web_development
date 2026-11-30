// coding implementation
const form = document.querySelector(".frmbook");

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

  let phoneRegex = /^0\d{9}$/;
  if (!phoneRegex.test(phone)) {
    event.preventDefault();
    alert("So dien thoai phai la day 10 so bat dau bang 0");
    return;
  }

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    event.preventDefault();
    alert("Email khong hop le");
    return;
  }

  if (
    isNaN(quantity) ||
    !Number.isInteger(Number(quantity)) ||
    Number(quantity) <= 0 ||
    Number(quantity) > 10
  ) {
    event.preventDefault();
    alert("So luong phai la so nguyen tu 1 den 10");
    return;
  }

  alert("Gui form thanh cong");
});
// end coding implementation
