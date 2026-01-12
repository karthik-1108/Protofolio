// Typewriter Effect
const typewriterText = ["B.Tech Student", "Web Developer", "Data Enthusiast", "Freelancer"];
let i = 0, j = 0;
let currentText = "";
let isDeleting = false;
const speed = 100;

function typeWriter() {
    const typewriter = document.getElementById("typewriter");
    if(i >= typewriterText.length) i = 0;
    let fullText = typewriterText[i];

    if(isDeleting) {
        currentText = fullText.substring(0, j--);
    } else {
        currentText = fullText.substring(0, j++);
    }

    typewriter.textContent = currentText;

    if(!isDeleting && j === fullText.length + 1) {
        isDeleting = true;
        setTimeout(typeWriter, 1000);
    } else if(isDeleting && j === 0) {
        isDeleting = false;
        i++;
        setTimeout(typeWriter, 500);
    } else {
        setTimeout(typeWriter, speed);
    }
}
typeWriter();

// Animate progress bars on scroll
window.addEventListener('scroll', () => {
    const skills = document.querySelectorAll('.progress');
    skills.forEach(skill => {
        skill.style.width = skill.getAttribute('style').split(':')[1];
    });

    // Fade-in sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if(rect.top < window.innerHeight - 100) {
            section.style.opacity = 1;
            section.style.transform = 'translateY(0)';
        }
    });
});

// Smooth scroll for navbar
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({ 
            behavior: 'smooth' 
        });
    });
});

// Chart.js Example
const ctx = document.getElementById('skillsChart');
const skillsChart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['HTML', 'CSS', 'JS', 'Python'],
        datasets: [{
            label: 'Skill Level',
            data: [90, 85, 80, 75],
            backgroundColor: '#00d8ff'
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: { beginAtZero: true, max: 100 }
        }
    }
});

// Contact Form Validation
const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if(name === "" || email === "" || message === "") {
        formMessage.textContent = "All fields are required!";
        formMessage.style.color = "red";
        return;
    }
    formMessage.textContent = "Message sent successfully!";
    formMessage.style.color = "green";
    form.reset();
});
