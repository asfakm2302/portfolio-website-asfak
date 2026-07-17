// Password System Logic
function checkPassword() {
    const enteredPassword = document.getElementById('portfolio-password').value;
    const correctPassword = "Asfak@2026"; // Aapka customized password
    const errorMsg = document.getElementById('error-message');

    if (enteredPassword === correctPassword) {
        document.getElementById('password-screen').style.display = 'none';
        document.getElementById('main-portfolio').style.display = 'block';
        
        // Trigger canvas rendering once content is visible
        resizeCanvas();
        animateStars();
    } else {
        errorMsg.style.display = 'block';
    }
}

// Enter Key Press support inside Login Box
document.getElementById('portfolio-password')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkPassword();
    }
});

// Starfield Background Engine
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let stars = [];
const numStars = 100;

function resizeCanvas() {
    if(canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
}

window.addEventListener('resize', resizeCanvas);

class Star {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * (canvas.width || window.innerWidth);
        this.y = Math.random() * (canvas.height || window.innerHeight);
        this.size = Math.random() * 2;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random();
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }
    draw() {
        ctx.fillStyle = `rgba(56, 189, 248, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

for (let i = 0; i < numStars; i++) {
    stars.push(new Star());
}

function animateStars() {
    if (document.getElementById('main-portfolio').style.display === 'none') return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    requestAnimationFrame(animateStars);
}

// Scroll Indicator Tracker
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Copy Email Function
function copyEmail() {
    const email = "asfakansari979298@gmail.com";
    navigator.clipboard.writeText(email).then(() => {
        alert("Success! Email address copied to clipboard: " + email);
    }).catch(err => {
        console.error('Failed to copy: ', err);
    });
}