document.addEventListener("DOMContentLoaded", () => {
    const themeToggleBtn = document.getElementById("theme-toggle");
    const statusToggleBtn = document.getElementById("toggle-status-btn");
    const statusText = document.getElementById("status-text");
    const statusIndicator = document.getElementById("status-indicator");

    // 1. استرجاع الوضع الليلي المحفوظ
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        if (themeToggleBtn) themeToggleBtn.textContent = "الوضع النهاري ☀️";
    }

    // 2. تبديل الوضع الليلي عند الضغط - هذا اللي يحرك كل شي
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
            const isDark = document.body.classList.contains("dark-mode");
            themeToggleBtn.textContent = isDark ? "الوضع النهاري ☀️" : "الوضع الليلي 🌙";
            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }

    // 3. تبديل حالة التعلم
    let isAvailable = true;
    if (statusToggleBtn) {
        statusToggleBtn.addEventListener("click", () => {
            isAvailable = !isAvailable;
            if (isAvailable) {
                statusText.textContent = "متاح للتعلم";
                statusIndicator.className = "dot available";
            } else {
                statusText.textContent = "مشغول حالياً";
                statusIndicator.className = "dot busy";
            }
        });
    }
});
