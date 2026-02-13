// ========================================
// MORE MENU DROPDOWN
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const moreMenuBtn = document.getElementById('moreMenuBtn');
    const moreMenu = document.getElementById('moreMenu');
    const linkProfileBtn = document.getElementById('linkProfile');
    const shareProfileBtn = document.getElementById('shareProfile');
    const notificationBtn = document.getElementById('notification');
    
    // Toggle menu on button click
    moreMenuBtn.addEventListener('click', function(e) {
        e.preventDefault();
        moreMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.more-menu-container')) {
            moreMenu.classList.remove('active');
        }
    });
    
    // Link Profile functionality
    linkProfileBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const profileLink = window.location.href;
        navigator.clipboard.writeText(profileLink).then(() => {
            alert('Profile link copied to clipboard! 📋\n\n' + profileLink);
            moreMenu.classList.remove('active');
        }).catch(() => {
            alert('Profile link: ' + profileLink);
            moreMenu.classList.remove('active');
        });
    });
    
    // Share Profile functionality
    shareProfileBtn.addEventListener('click', function(e) {
        e.preventDefault();
        const profileLink = window.location.href;
        const shareText = "Check out my portfolio! I'm a developer specializing in full-stack web development.";
        
        if (navigator.share) {
            navigator.share({
                title: 'Zyrus Marc Portfolio',
                text: shareText,
                url: profileLink
            }).catch(err => console.log('Error sharing:', err));
        } else {
            // Fallback for browsers that don't support native share
            alert('Share this profile:\n\n' + profileLink);
        }
        moreMenu.classList.remove('active');
    });
    
    // Notification functionality
    notificationBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Profile Notification', {
                body: 'You are viewing Zyrus Marc\'s Portfolio! 🎉',
                icon: '🔔'
            });
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission().then(permission => {
                if (permission === 'granted') {
                    new Notification('Profile Notification', {
                        body: 'You are viewing Zyrus Marc\'s Portfolio! 🎉',
                        icon: '🔔'
                    });
                }
            });
        } else {
            alert('🔔 Notification enabled! You will receive updates about this portfolio.');
        }
        moreMenu.classList.remove('active');
    });
});

// ========================================
// DARK MODE / LIGHT MODE TOGGLE
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.querySelector('.theme-icon');
    const htmlElement = document.documentElement;
    
    // Check for saved theme preference or default to 'light'
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Apply the saved theme
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        themeIcon.textContent = '☀️';
    } else {
        document.body.classList.remove('dark-mode');
        themeIcon.textContent = '🌙';
    }
    
    // Theme toggle button click event
    themeToggle.addEventListener('click', function() {
        // Add rotation animation
        themeIcon.style.transform = 'rotate(360deg)';
        
        document.body.classList.toggle('dark-mode');
        
        // Update icon and save preference
        if (document.body.classList.contains('dark-mode')) {
            themeIcon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        } else {
            themeIcon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        }
        
        // Reset rotation for next click
        setTimeout(() => {
            themeIcon.style.transform = 'rotate(0deg)';
        }, 600);
    });
});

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
