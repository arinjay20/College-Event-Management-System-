document.addEventListener("DOMContentLoaded", () => {
    
    // Sidebar Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const sidebar = document.getElementById("sidebar");
    
    menuToggle.addEventListener("click", () => {
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle("mobile-open");
        } else {
            sidebar.classList.toggle("collapsed");
        }
    });

    // Handle Resize to clean up classes
    window.addEventListener("resize", () => {
        if (window.innerWidth > 768) {
            sidebar.classList.remove("mobile-open");
        } else {
            sidebar.classList.remove("collapsed");
        }
    });

    // Menu Item Active State
    const navItems = document.querySelectorAll(".nav-links li:not(.section-title)");
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");
        });
    });

    // Grafest Countdown Timer (Target: April 15, 2026 00:00:00)
    const countDownDate = new Date("Apr 15, 2026 00:00:00").getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance < 0) {
            document.getElementById("countdown").innerHTML = "<h3 style='color: var(--primary-red)'>Grafest is Live!</h3>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const mins = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const secs = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("mins").innerText = mins.toString().padStart(2, '0');
        document.getElementById("secs").innerText = secs.toString().padStart(2, '0');
    };

    // Initial call
    updateCountdown();
    // Setup Interval
    setInterval(updateCountdown, 1000);
});
