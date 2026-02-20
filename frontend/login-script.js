document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const modal = document.getElementById('statusModal');
    const modalIcon = document.getElementById('modalIcon');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;

        // จำลองการตรวจสอบ (เปลี่ยนเป็น admin / 1234567 เพื่อทดสอบ)
        if (username === "admin" && password === "1234567") {
            showModal("✔️", "สำเร็จ", "ยินดีต้อนรับเข้าสู่ระบบ!", "#2ecc71");
        } else {
            showModal("❌", "ล้มเหลว", "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง", "#ff5e57");
        }
    });

    function showModal(icon, title, message, color) {
        modalIcon.innerText = icon;
        modalIcon.style.color = color;
        modalTitle.innerText = title;
        modalMessage.innerText = message;
        modal.style.display = 'flex';
    }
});

function closeModal() {
    document.getElementById('statusModal').style.display = 'none';
}