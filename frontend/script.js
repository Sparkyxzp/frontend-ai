document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    const password = document.getElementById('password');
    const confirmPassword = document.getElementById('confirm_password');
    const errorBox = document.getElementById('errorBox');
    const modal = document.getElementById('successModal');

    form.addEventListener('submit', (e) => {
        e.preventDefault(); // หยุดการ Refresh หน้า

        let errorMessage = "";

        // ล้างสถานะสีแดงเดิม
        password.classList.remove('invalid');
        confirmPassword.classList.remove('invalid');

        // 1. ตรวจสอบความยาว (ต้องไม่น้อยกว่า 7)
        if (password.value.length < 7) {
            errorMessage = "❌ รหัสผ่านต้องมีความยาวอย่างน้อย 7 ตัวอักษร";
            password.classList.add('invalid');
        } 
        // 2. ตรวจสอบว่ารหัสผ่านตรงกันไหม
        else if (password.value !== confirmPassword.value) {
            errorMessage = "❌ รหัสผ่านไม่ตรงกัน กรุณาตรวจสอบอีกครั้ง";
            confirmPassword.classList.add('invalid');
        }

        // แสดงผล
        if (errorMessage !== "") {
            errorBox.innerText = errorMessage;
            errorBox.style.display = 'block';
        } else {
            errorBox.style.display = 'none';
            modal.style.display = 'flex'; // แสดง Pop-up สำเร็จ
            form.reset(); 
        }
    });

    // ล้างสีแดงเมื่อพิมพ์ใหม่
    [password, confirmPassword].forEach(input => {
        input.addEventListener('input', () => {
            input.classList.remove('invalid');
            if (password.value.length >= 7) {
                errorBox.style.display = 'none';
            }
        });
    });
});

// ฟังก์ชันเปลี่ยนหน้าไป Login
function goToLogin() {
    window.location.href = 'login.html'; 
}