// ========================================
// MESSAGE BUTTON - ACTIVATE CONTACT TAB
// ========================================

const messageBtn = document.querySelector('.btn-message');
if (messageBtn) {
    messageBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Find the contact tab button and activate it
        const tabs = document.querySelectorAll('.tab');
        const tabContents = document.querySelectorAll('.tab-content');
        
        tabs.forEach((tab, index) => {
            if (tab.getAttribute('data-tab') === 'contact') {
                // Remove active from all
                tabs.forEach(t => t.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active to contact tab
                tab.classList.add('active');
                document.getElementById('contact-tab').classList.add('active');
                
                // Scroll to contact section
                setTimeout(() => {
                    document.getElementById('contact-tab').scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }, 100);
            }
        });
    });
}

// ========================================
// TAB FUNCTIONALITY
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            
            // Show corresponding tab content
            const tabType = tab.getAttribute('data-tab');
            const contentId = tabType + '-tab';
            const content = document.getElementById(contentId);
            if (content) {
                content.classList.add('active');
            }
        });

        // Set first tab as active by default
        if (index === 0) {
            tab.classList.add('active');
            const tabType = tab.getAttribute('data-tab');
            const contentId = tabType + '-tab';
            const content = document.getElementById(contentId);
            if (content) {
                content.classList.add('active');
            }
        }
    });
});

// ========================================
// SMOOTH SCROLLING & NAVIGATION
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// FORM SUBMISSION
// ========================================

const contactFormElement = document.querySelector('.contact-form form');
if (contactFormElement) {
    contactFormElement.addEventListener('submit', function (e) {
        e.preventDefault();
        
        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const message = this.querySelector('textarea').value;

        // Simple validation
        if (name && email && message) {
            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            this.reset();
        } else {
            alert('Please fill in all fields.');
        }
    });
}
