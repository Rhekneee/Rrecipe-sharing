/*
document.addEventListener('DOMContentLoaded', () => {
    const toggleMenuButton = document.querySelector('.toggleMenu');
    toggleMenuButton.addEventListener('click', toggleMenu);
  });
  */
  
 function toggleMenu() {
    const toggleMenu = document.querySelector('.toggleMenu');
    const navigation = document.querySelector('.navigation');
    navigation.classList.toggle('active');
    toggleMenu.classList.toggle('active');
}

  function validateLoginForm() {
    const usernameInput = document.querySelector('input[name="username"]');
    const passwordInput = document.querySelector('input[name="password"]');
    const errorNotification = document.getElementById('errorNotification');
    const successNotification = document.getElementById('successNotification');

    if (!usernameInput.value || !passwordInput.value) {
        errorNotification.style.display = 'block';
        successNotification.style.display = 'none';
    } else {
        // Perform login logic (e.g., send data to server)
        // Assuming login is successful for demonstration purposes
        successNotification.style.display = 'block';
        errorNotification.style.display = 'none';
        setTimeout(() => {
          successNotification.style.display = 'none';
      }, 2000);
    }
}
// Contact form - only add listener if form exists
const contactform = document.querySelector('.contact-form');
if (contactform) {
	const container = document.querySelector('.container');
	contactform.addEventListener('submit', (event) => {
		event.preventDefault();

		// Add validation logic here
		const nameInput = document.querySelector('#name'); // Replace with your actual input field IDs
		const emailInput = document.querySelector('#email'); // Replace with your actual input field IDs

		if (nameInput && emailInput && (nameInput.value.trim() === '' || emailInput.value.trim() === '')) {
			if (container) {
				container.innerHTML = '<p>Please fill in all required fields.</p>';
			}
			return; // Prevent form submission
		}

		// If validation passes, proceed with form submission
		if (container) {
			container.innerHTML = '<p>Thanks for your message. <br /> I\'ll respond to you shortly</p>';
		}

		// Reset the form fields after submission
		contactform.reset();
	});
}

// Social container buttons - only add listeners if elements exist
const connectbtn = document.querySelector('.connect-btn');
const crossbtn = document.querySelector('.cross-btn');
const socialcontainer = document.querySelector('.social-container');

if (connectbtn && socialcontainer) {
	connectbtn.addEventListener('click', () => {
		socialcontainer.classList.toggle('visible')
	});
}

if (crossbtn && socialcontainer) {
	crossbtn.addEventListener('click', () => {
		socialcontainer.classList.remove('visible')
	});
}

// Instagram Modal Functions
function openModal(imageSrc) {
    const modal = document.getElementById('instagramModal');
    const modalImg = document.getElementById('modalImage');
    modal.style.display = 'block';
    modalImg.src = imageSrc;
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeModal() {
    const modal = document.getElementById('instagramModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Close modal when pressing Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeModal();
    }
});

// Hero Carousel Functionality
let currentSlideIndex = 0;
let slideInterval;

function updateBackgroundImage(slide) {
    const bgImage = slide.getAttribute('data-bg');
    const container = slide.querySelector('.container');
    if (container && bgImage) {
        // Encode spaces and special characters in the URL
        const encodedBgImage = bgImage.replace(/\s/g, '%20');
        container.style.background = `url("${encodedBgImage}"), var(--cl-4--)`;
        container.style.backgroundRepeat = 'no-repeat';
        container.style.backgroundPosition = 'right center';
        container.style.backgroundSize = 'contain';
        // Ensure consistent height for all containers
        container.style.minHeight = '500px';
        container.style.height = '500px';
    }
}

function showSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (!slides || slides.length === 0) return;
    
    // Calculate new index
    if (index >= slides.length) {
        currentSlideIndex = 0;
    } else if (index < 0) {
        currentSlideIndex = slides.length - 1;
    } else {
        currentSlideIndex = index;
    }
    
    // Hide all slides
    slides.forEach((slide) => {
        slide.classList.remove('active');
    });
    
    // Show current slide and update background
    const currentSlide = slides[currentSlideIndex];
    if (currentSlide) {
        currentSlide.classList.add('active');
        updateBackgroundImage(currentSlide);
    }
    
    // Update dots
    dots.forEach((dot, i) => {
        if (i === currentSlideIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function changeSlide(direction) {
    showSlide(currentSlideIndex + direction);
    resetSlideInterval();
}

function currentSlide(index) {
    showSlide(index - 1);
    resetSlideInterval();
}

function resetSlideInterval() {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 5000); // Auto slide every 5 seconds
}

// Initialize carousel
function initCarousel() {
    // Set initial background for all slides
    const slides = document.querySelectorAll('.hero-slide');
    
    if (slides.length === 0) {
        console.error('No slides found!');
        return;
    }
    
    // Set background images for all slides immediately
    slides.forEach((slide, index) => {
        updateBackgroundImage(slide);
        // Also ensure container has proper styling
        const container = slide.querySelector('.container');
        if (container) {
            container.style.backgroundRepeat = 'no-repeat';
            container.style.backgroundPosition = 'right center';
            container.style.backgroundSize = 'contain';
        }
    });
    
    // Ensure first slide is active
    showSlide(0);
    
    // Start auto-sliding
    resetSlideInterval();
    
    // Pause on hover
    const heroCarousel = document.querySelector('.hero-carousel');
    if (heroCarousel) {
        heroCarousel.addEventListener('mouseenter', () => {
            if (slideInterval) {
                clearInterval(slideInterval);
            }
        });
        
        heroCarousel.addEventListener('mouseleave', () => {
            resetSlideInterval();
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCarousel);
} else {
    // DOM is already loaded
    initCarousel();
}

