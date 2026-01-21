// WhatsApp Booking Form Submission
document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const eventDate = document.getElementById('eventDate').value;
            const location = document.getElementById('location').value;
            const message = document.getElementById('message').value;
            
            // Get selected services
            const services = [];
            const buffetCheckbox = document.getElementById('buffet');
            const weddingCheckbox = document.getElementById('wedding');
            const corporateCheckbox = document.getElementById('corporate');
            const chefCheckbox = document.getElementById('chef');
            
            if (buffetCheckbox && buffetCheckbox.checked) services.push(buffetCheckbox.value);
            if (weddingCheckbox && weddingCheckbox.checked) services.push(weddingCheckbox.value);
            if (corporateCheckbox && corporateCheckbox.checked) services.push(corporateCheckbox.value);
            if (chefCheckbox && chefCheckbox.checked) services.push(chefCheckbox.value);
            
            // Validate required fields
            if (!name || !phone || !eventDate || !location) {
                alert('Please fill in all required fields (marked with *)');
                return;
            }
            
            // Format date for display
            const formattedDate = new Date(eventDate).toLocaleDateString('en-GB', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Create WhatsApp message
            let whatsappMessage = `*New Catering Booking Request*%0A%0A`;
            whatsappMessage += `*Name:* ${name}%0A`;
            whatsappMessage += `*Phone:* ${phone}%0A`;
            whatsappMessage += `*Event Date:* ${formattedDate}%0A`;
            whatsappMessage += `*Location:* ${location}%0A`;
            
            if (services.length > 0) {
                whatsappMessage += `*Services Needed:* ${services.join(', ')}%0A`;
            }
            
            if (message.trim() !== '') {
                whatsappMessage += `*Additional Info:* ${message}%0A`;
            }
            
            whatsappMessage += `%0A_This booking request was sent via the Eldoret Catering website_`;
            
            // Open WhatsApp with pre-filled message
            // Replace with your actual WhatsApp number (remove + or country code)
            const phoneNumber = '254712345678';
            const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
            window.open(whatsappUrl, '_blank');
            
            // Reset form after submission
            bookingForm.reset();
            setMinDate(); // Reset the min date
        });
    }
    
    // Set minimum date for event date (today)
    function setMinDate() {
        const eventDateInput = document.getElementById('eventDate');
        if (eventDateInput) {
            const today = new Date().toISOString().split('T')[0];
            eventDateInput.min = today;
            
            // Set default date to 7 days from now
            const defaultDate = new Date();
            defaultDate.setDate(defaultDate.getDate() + 7);
            const defaultDateFormatted = defaultDate.toISOString().split('T')[0];
            eventDateInput.value = defaultDateFormatted;
        }
    }
    
    // Initialize date restrictions
    setMinDate();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update URL without jumping
                history.pushState(null, null, targetId);
            }
        });
    });
    
    // Add active class to navigation links on scroll
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavOnScroll() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`a[href="#${sectionId}"]`);
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight && navLink) {
                navLink.classList.add('active');
            } else if (navLink) {
                navLink.classList.remove('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavOnScroll);
    
    // Add hover effect to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Form input validation styling
    const formInputs = document.querySelectorAll('.form-control');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim() === '' && this.hasAttribute('required')) {
                this.style.borderColor = '#C41E3A';
            } else {
                this.style.borderColor = '#ddd';
            }
        });
        
        input.addEventListener('input', function() {
            if (this.value.trim() !== '') {
                this.style.borderColor = '#1A472A';
            }
        });
    });
    
    // Initialize current year in footer copyright
    const currentYear = new Date().getFullYear();
    const copyrightElement = document.querySelector('.copyright p');
    if (copyrightElement) {
        copyrightElement.innerHTML = copyrightElement.innerHTML.replace('2023', currentYear);
    }
    
    // Social media icon hover effects
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.1)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});