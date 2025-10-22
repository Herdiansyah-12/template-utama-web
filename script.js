document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    let particles = [];
    const numParticles = 100;
    
    // Atur ukuran canvas
    canvas.width = width;
    canvas.height = height;

    // Objek Partikel
    function Particle(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        // Gunakan gradien warna ungu/biru
        this.color = `hsl(${Math.random() * 30 + 240}, 100%, 50%)`; 
    }

    // Metode untuk menggambar partikel
    Particle.prototype.draw = function() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }

    // Metode untuk memperbarui posisi partikel
    Particle.prototype.update = function() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Batas, agar partikel tidak keluar terlalu jauh dari layar
        if (this.x > width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > height || this.y < 0) this.speedY = -this.speedY;

        this.draw();
    }
    
    // Inisialisasi Partikel di Sisi Kanan Tengah
    function init() {
        particles = [];
        for (let i = 0; i < numParticles; i++) {
            // Tempatkan partikel di area tertentu (Sisi Kanan)
            let x = width * 0.6 + Math.random() * (width * 0.3); 
            let y = height * 0.3 + Math.random() * (height * 0.4);
            particles.push(new Particle(x, y));
        }
    }
    
    // Hubungkan Partikel (Meniru Jaringan)
    function connect() {
        let opacityValue = 1;
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                // Hitung jarak antara dua partikel
                let distance = ((particles[a].x - particles[b].x) ** 2) + ((particles[a].y - particles[b].y) ** 2);
                
                // Jika jarak dekat, tarik garis
                if (distance < (width/10) ** 2) {
                    opacityValue = 1 - (distance / ((width/10) ** 2));
                    ctx.strokeStyle = `rgba(75, 108, 183, ${opacityValue * 0.5})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Loop Animasi Utama
    function animate() {
        requestAnimationFrame(animate);
        ctx.clearRect(0, 0, width, height); // Bersihkan frame sebelumnya
        
        connect();
        
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
        }
    }
    
    // Handle resize
    window.addEventListener('resize', function() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        init();
    });

    // Jalankan
    init();
    animate();
});