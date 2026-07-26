// Execute code once the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Create the Mouse Spotlight / Glow Effect element
    const cursorLight = document.createElement('div');
    cursorLight.id = 'cursor-light';
    document.body.appendChild(cursorLight);

    document.body.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        document.body.style.setProperty('--mouse-x', `${mouseX}px`);
        document.body.style.setProperty('--mouse-y', `${mouseY}px`);
    });

    // 2. PDF Modal Controls
    const modal = document.getElementById('pdfModal');
    const closeBtn = document.querySelector('.close-btn');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    // Close modal when clicking outside of the modal content
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 3. Smooth Scroll Navigation and Exact Header Offset Fix
    const navLinks = document.querySelectorAll('nav ul li a');
    const sections = document.querySelectorAll('section');
    const header = document.querySelector('header');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');

            // Home එක සඳහා (පිටුවේ උඩටම Scroll කිරීම)
            if (targetId === '#home' || targetId === '#') {
                e.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }

            // අනෙකුත් Sections සඳහා Header Height එක මැන හරියටම Align කිරීම
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    e.preventDefault();
                    
                    const headerHeight = header ? header.offsetHeight : 80;
                    const sectionPosition = targetSection.offsetTop - headerHeight - 10;

                    window.scrollTo({
                        top: sectionPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // 4. Scroll වෙද්දී Active Link එක Highlight වීම
    window.addEventListener('scroll', () => {
        let current = 'home';
        const headerHeight = header ? header.offsetHeight : 80;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - headerHeight - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        // පිටුවේ උඩම සිටින විට Active Link එක Home කිරීම
        if (window.scrollY < 100) {
            current = 'home';
        }

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href') === `#${current}`) {
                a.classList.add('active');
            }
        });
    });
});

// Function to open the PDF Modal
function openPdfModal(e) {
    e.preventDefault();
    document.getElementById('pdfModal').style.display = 'flex';
}

// 5. Add shadow to Header on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    
    if (window.scrollY > 20) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 6. EmailJS Contact Form Handler
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Page refresh වීම නතර කරයි

    const btn = document.getElementById('submit-btn');
    btn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';

    // EmailJS හරහා Email එක යැවීම
    emailjs.sendForm('service_dilshanco', 'template_8am1o3e', this)
        .then(function() {
            alert('Message Sent Successfully! ❤️');
            btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
            document.getElementById('contact-form').reset(); // Form එක හිස් කරයි
        }, function(error) {
            alert('Failed to send message... Please try again.');
            console.log('FAILED...', error);
            btn.innerHTML = 'Send Message <i class="fa-solid fa-paper-plane"></i>';
        });
});