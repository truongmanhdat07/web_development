// coding implementation
const form = document.querySelector(".frmorder");

form.addEventListener("submit", function(event){
    let fullname = document.getElementById("fullname").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let email = document.getElementById("email").value.trim();
    let weight = document.getElementById("weight").value.trim();

    if(fullname === "" || phone === "" || email === "" || weight === ""){
        event.preventDefault();
        alert("Vui long nhap day du thong tin");
        return;
    }

    let phoneRegex = /^0\d{9}$/;
    if(!phoneRegex.test(phone)){
        event.preventDefault();
        alert("So dien thoai gom 10 so bat dau bang so 0");
        return;
    }
    
    let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!emailRegex.test(email)){
        event.preventDefault();
        alert("Email khong hop le");
        return;
    }

    if(isNaN(weight) || !Number.isInteger(Number(weight)) || Number(weight) < 1 || Number(weight) > 50){
        event.preventDefault();
        alert("Trong luong phai la so nguyen tu 1 - 50");
        return;
    }

    alert("Gui form thanh cong");
})

// end coding implementation
