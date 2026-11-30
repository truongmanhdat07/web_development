// coding implementation
const form = document.querySelector(".frmbooking");

form.addEventListener("submit", function (event) {
  let fullname = document.getElementById("fullname").value.trim();
  let phone = document.getElementById("phone").value.trim();
  let email = document.getElementById("email").value.trim();
  let guests = document.getElementById("guests").value.trim();

  if (fullname === "" || phone === "" || email === "" || guests === "") {
    event.preventDefault();
    alert("Vui long nhap day du thong tin");
    return;
  }

  let phoneRegex = /^0\d{9}$/;
  if (!phoneRegex.test(phone)) {
    event.preventDefault();
    alert("So dien thoai phai la 1 day gom 10 so");
    return;
  }

  let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    event.preventDefault();
    alert("Email khong hop le");
    return;
  }

  if (
    isNaN(guests) ||
    Number(guests) <= 0 ||
    Number(guests) > 20 ||
    !Number.isInteger(Number(guests))
  ) {
    event.preventDefault();
    alert("1 <= so nguoi <= 20");
    return;
  }

  alert("Gui form thanh cong");
});

// end coding implementation
