// coding implementation
    const form = document.querySelector(".frmtrial");

    form.addEventListener("submit", function(event){
        let fullname = document.getElementById("fullname").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let email = document.getElementById("email").value.trim();
        let sessions = document.getElementById("sessions").value.trim();

        if(fullname === "" || phone === "" || email === "" || sessions === ""){
            event.preventDefault();
            alert("Vui long nhap day du thong tin");
            return;
        }

        let phoneRegex = /^0\d{9}$/;
        if(!phoneRegex.test(phone)){
            event.preventDefault();
            alert("Sdt phai la 1 day so 10 s0 bat dau bang 0");
            return;
        }

        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if(!emailRegex.test(email)){
            event.preventDefault();
            alert("Email khong hop le");
            return;
        }

        if(isNaN(sessions) || !Number.isInteger(Number(sessions)) || Number(sessions) < 1 || Number(sessions) > 7){
            event.preventDefault();
            alert("So buoi phai la so nguyen tu 1-7");
            return;
        }

        alert("Gui form thanh cong");
    })

// end coding implementation
