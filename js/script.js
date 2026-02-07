document.addEventListener('DOMContentLoaded', function () {
    // 1. Smooth scroll function
    window.scrollToSection = function(id) {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
    }

    // 2. Counter animation
    function animateCounter(id, target, duration = 1200) {
        const element = document.getElementById(id);
        if (!element) return;
        let start = 0;
        const increment = target / (duration / 16);

        function update() {
            start += increment;
            if (start >= target) {
                element.textContent = target.toLocaleString();
            } else {
                element.textContent = Math.floor(start).toLocaleString();
                requestAnimationFrame(update);
            }
        }
        update();
    }

    // --- RUN COUNTERS ---
    // Change "beaches" to "beaches-counter" to fix the visibility issue
    animateCounter("garbage", 19240);
    animateCounter("workers", 3200);
    animateCounter("beaches-counter", 7); 
    animateCounter("days", 365);

    // 3. CHARTS - Optimized for compact dashboard view
    
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false, 
        plugins: {
            legend: { display: false }
        },
        scales: {
            y: { beginAtZero: true, grid: { display: false } },
            x: { grid: { display: false } }
        }
    };

    // Monthly Garbage Collection (Bar)
    new Chart(document.getElementById('monthlyChart'), {
        type: 'bar',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                data: [1300, 1050, 1350, 1550, 1700, 2250, 2500, 2100, 1850, 1550, 1200, 950],
                backgroundColor: '#1a73e8',
                borderRadius: 4
            }]
        },
        options: commonOptions
    });

    // Waste Composition (Doughnut)
    new Chart(document.getElementById('compositionChart'), {
        type: 'doughnut',
        data: {
            labels: ['Plastic', 'Organic Debris', 'Cloth & Textile', 'Glass & Metal', 'Other'],
            datasets: [{
                data: [42, 28, 12, 10, 8],
                backgroundColor: ['#1a73e8', '#34a853', '#f9ab00', '#46bdc6', '#9aa0a6']
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { boxWidth: 10, font: { size: 10 }, padding: 15 }
                }
            },
            cutout: '60%' 
        }
    });

    // Beach-wise Collection (Horizontal Bar)
    new Chart(document.getElementById('beachChart'), {
        type: 'bar',
        data: {
            labels: ['Juhu', 'Versova', 'Dadar', 'Girgaum', 'Mahim', 'Gorai', 'Aksa'],
            datasets: [{
                data: [4280, 3960, 3540, 2880, 2340, 1280, 960],
                backgroundColor: '#34a853',
                borderRadius: 4
            }]
        },
        options: {
            ...commonOptions,
            indexAxis: 'y',
            scales: {
                x: { beginAtZero: true, grid: { display: true, drawBorder: false } },
                y: { grid: { display: false } }
            }
        }
    });

    // Cleaning Drives (Line)
    new Chart(document.getElementById('drivesChart'), {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                data: [12, 10, 14, 15, 18, 22, 24, 20, 17, 14, 11, 9],
                borderColor: '#f9ab00',
                backgroundColor: '#f9ab00',
                tension: 0.4,
                pointRadius: 4,
                fill: false
            }]
        },
        options: commonOptions
    });
});