// Typewriter Effect - Optimized Version
document.addEventListener('DOMContentLoaded', function() {
    // Typewriter effect implementation - OPTIMIZED
    const typewriterElement = document.getElementById('typewriter');
    let animationFrameId = null;
    let lastTimestamp = 0;
    
    // Only initialize if element exists
    if (typewriterElement) {
        const texts = ['Full-Stack Web Developer', 'Frontend Specialist', 'Web Designer'];
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;
        let deletingSpeed = 50;
        let pauseTime = 1500;

        function typeWriter(timestamp) {
            if (!lastTimestamp) lastTimestamp = timestamp;
            const delta = timestamp - lastTimestamp;
            
            // Use requestAnimationFrame for better performance
            if (delta > typingSpeed) {
                lastTimestamp = timestamp;
                
                const currentText = texts[textIndex];
                
                if (isDeleting) {
                    // Deleting text
                    typewriterElement.textContent = currentText.substring(0, charIndex - 1);
                    charIndex--;
                    typingSpeed = deletingSpeed;
                } else {
                    // Typing text
                    typewriterElement.textContent = currentText.substring(0, charIndex + 1);
                    charIndex++;
                    typingSpeed = 100;
                }
                
                // Check if we've finished typing the current text
                if (!isDeleting && charIndex === currentText.length) {
                    // Pause at the end of typing
                    typingSpeed = pauseTime;
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    // Move to next text after deleting
                    isDeleting = false;
                    textIndex = (textIndex + 1) % texts.length;
                    typingSpeed = 500; // Pause before starting next text
                }
            }
            
            animationFrameId = requestAnimationFrame(typeWriter);
        }
        
        // Start the typewriter effect after a short delay
        setTimeout(() => {
            animationFrameId = requestAnimationFrame(typeWriter);
        }, 1000);
    }
    
    // Set current year in copyright
    const currentYearElement = document.getElementById('currentYear');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', function() {
                navLinks.classList.remove('active');
            });
        });
    }
    
    // Scroll to top functionality
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Throttled scroll event for better performance
        let scrollTimeout;
        window.addEventListener('scroll', function() {
            if (!scrollTimeout) {
                scrollTimeout = setTimeout(function() {
                    scrollTimeout = null;
                    if (window.pageYOffset > 300) {
                        scrollToTopBtn.style.opacity = '1';
                        scrollToTopBtn.style.visibility = 'visible';
                        scrollToTopBtn.style.transform = 'translateY(0)';
                    } else {
                        scrollToTopBtn.style.opacity = '0';
                        scrollToTopBtn.style.visibility = 'hidden';
                        scrollToTopBtn.style.transform = 'translateY(10px)';
                    }
                }, 10);
            }
        });
        
        // Initialize scroll to top button as hidden
        scrollToTopBtn.style.opacity = '0';
        scrollToTopBtn.style.visibility = 'hidden';
        scrollToTopBtn.style.transition = 'all 0.3s ease';
    }
    
    // Intersection Observer for card animations - OPTIMIZED
    const cards = document.querySelectorAll('.card, .skill-card');
    
    if (cards.length > 0) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const card = entry.target;
                    const delay = card.getAttribute('data-delay') || 0;
                    const progress = card.getAttribute('data-progress');
                    
                    setTimeout(() => {
                        card.style.animation = `fadeInUp 0.7s ease forwards`;
                        
                        // Animate progress ring for skill cards
                        if (progress) {
                            const progressFill = card.querySelector('.progress-fill');
                            if (progressFill) {
                                const degrees = (progress / 100) * 360;
                                setTimeout(() => {
                                    progressFill.style.transform = `rotate(${degrees}deg)`;
                                }, 300);
                            }
                        }
                    }, parseInt(delay));
                    
                    observer.unobserve(card);
                }
            });
        }, observerOptions);
        
        cards.forEach(card => {
            observer.observe(card);
        });
    }
    
    // Carousel functionality - WITH INFINITE LOOP
    const carouselTrack = document.getElementById('carouselTrack');
    const pricingCards = document.querySelectorAll('.pricing-card');

    // Only initialize carousel if elements exist
    if (carouselTrack && pricingCards.length > 0) {
        let currentIndex = 0;
        let autoSlideInterval;
        let isHovering = false;
        let isAnimating = false;
        let cardWidth = pricingCards[0].offsetWidth + 25;
        
        // Clone first and last cards for infinite loop
        const firstCardClone = pricingCards[0].cloneNode(true);
        const lastCardClone = pricingCards[pricingCards.length - 1].cloneNode(true);
        
        carouselTrack.appendChild(firstCardClone);
        carouselTrack.insertBefore(lastCardClone, pricingCards[0]);
        
        // Update pricingCards reference after cloning
        const allCards = document.querySelectorAll('.pricing-card');
        
        // Set initial position to show the first actual card (not clone)
        currentIndex = 1;
        
        // Initialize carousel
        function initCarousel() {
            updateCarousel();
            
            // Start auto-sliding
            startAutoSlide();
            
            // Add hover pause functionality
            carouselTrack.addEventListener('mouseenter', function() {
                isHovering = true;
                pauseAutoSlide();
            });
            
            carouselTrack.addEventListener('mouseleave', function() {
                isHovering = false;
                startAutoSlide();
                // Reset all cards to default state when mouse leaves
                resetCardsToDefault();
            });
            
            // ADDED HOVER EFFECTS - Cards will blur on hover
            allCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    if (isHovering) {
                        // Make this card clear and others blurred
                        allCards.forEach(c => {
                            c.classList.remove('active');
                            c.style.filter = 'blur(3px)';
                            c.style.opacity = '0.6';
                        });
                        this.classList.add('active');
                        this.style.filter = 'blur(0)';
                        this.style.opacity = '1';
                    }
                });
                
                card.addEventListener('mouseleave', function() {
                    if (isHovering) {
                        // Reset all cards to current index state
                        resetCardsToDefault();
                    }
                });
            });
            
            // Add click handlers for navigation buttons
            const prevBtn = document.getElementById('prevBtn');
            const nextBtn = document.getElementById('nextBtn');
            
            if (prevBtn) {
                prevBtn.addEventListener('click', function() {
                    if (!isAnimating) {
                        navigate(-1);
                    }
                });
            }
            
            if (nextBtn) {
                nextBtn.addEventListener('click', function() {
                    if (!isAnimating) {
                        navigate(1);
                    }
                });
            }
            
            // Add touch/swipe support for mobile
            let startX = 0;
            let endX = 0;
            
            carouselTrack.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
            });
            
            carouselTrack.addEventListener('touchend', (e) => {
                endX = e.changedTouches[0].clientX;
                handleSwipe();
            });
            
            function handleSwipe() {
                const swipeThreshold = 50;
                const diff = startX - endX;
                
                if (Math.abs(diff) > swipeThreshold && !isAnimating) {
                    if (diff > 0) {
                        // Swipe left - next
                        navigate(1);
                    } else {
                        // Swipe right - previous
                        navigate(-1);
                    }
                }
            }
        }
        
        // Navigation function for infinite loop
        function navigate(direction) {
            if (isAnimating) return;
            
            isAnimating = true;
            currentIndex += direction;
            
            updateCarousel();
            
            // Check if we need to jump to the other end (infinite loop)
            setTimeout(() => {
                if (currentIndex === 0) {
                    // Jump to the last actual card (before the clone)
                    currentIndex = allCards.length - 2;
                    carouselTrack.style.transition = 'none';
                    updateCarousel();
                    
                    // Force reflow
                    carouselTrack.offsetHeight;
                    
                    // Re-enable transition
                    carouselTrack.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                } else if (currentIndex === allCards.length - 1) {
                    // Jump to the first actual card (after the clone)
                    currentIndex = 1;
                    carouselTrack.style.transition = 'none';
                    updateCarousel();
                    
                    // Force reflow
                    carouselTrack.offsetHeight;
                    
                    // Re-enable transition
                    carouselTrack.style.transition = 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                }
                
                isAnimating = false;
            }, 600);
        }
        
        // Function to reset cards to default state based on current index
        function resetCardsToDefault() {
            allCards.forEach((card, index) => {
                if (index === currentIndex) {
                    card.classList.add('active');
                    card.style.filter = 'blur(0)';
                    card.style.opacity = '1';
                } else {
                    card.classList.remove('active');
                    card.style.filter = 'blur(3px)';
                    card.style.opacity = '0.6';
                }
            });
        }
        
        // Auto-slide functionality - IMPROVED
        function startAutoSlide() {
            if (isHovering) return;
            
            clearInterval(autoSlideInterval);
            autoSlideInterval = setInterval(() => {
                if (!isAnimating) {
                    navigate(1);
                }
            }, 3000); // Faster sliding - 3 seconds
        }
        
        function pauseAutoSlide() {
            clearInterval(autoSlideInterval);
        }
        
        function updateCarousel() {
            // Update carousel position with smooth transition
            carouselTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            
            // Update active states - WITH BLUR EFFECT
            allCards.forEach((card, index) => {
                if (index === currentIndex) {
                    card.classList.add('active');
                    card.style.filter = 'blur(0)';
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.classList.remove('active');
                    card.style.filter = 'blur(3px)';
                    card.style.opacity = '0.6';
                    card.style.transform = 'scale(0.95)';
                }
            });
        }
        
        // Initialize the carousel
        initCarousel();
        
        // Handle window resize with debounce
        let resizeTimeout;
        window.addEventListener('resize', function() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                if (allCards.length) {
                    cardWidth = allCards[0].offsetWidth + 25;
                    updateCarousel();
                }
            }, 250);
        });
        
        // Add click handlers for order buttons
        const orderButtons = document.querySelectorAll('.order-btn');
        orderButtons.forEach(button => {
            button.addEventListener('click', function() {
                const planName = this.getAttribute('data-plan');
                openOrderModal(planName);
            });
        });
    }
    
    // Modal and form functionality
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModal = document.getElementById('closeModal');
    const orderForm = document.getElementById('orderForm');
    
    // Modal functions
    function openOrderModal(planName) {
        const orderNameField = document.getElementById('orderName');
        if (orderNameField) {
            orderNameField.value = planName + ' Plan';
        }
        if (modalOverlay) {
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            resetOrderFormMessage();
        }
    }
    
    function closeOrderModal() {
        if (modalOverlay) {
            modalOverlay.classList.remove('active');
            document.body.style.overflow = '';
            if (orderForm) {
                orderForm.reset();
            }
            resetOrderFormMessage();
        }
    }
    
    function resetOrderFormMessage() {
        const orderFormMessage = document.getElementById('orderFormMessage');
        if (orderFormMessage) {
            orderFormMessage.style.display = 'none';
            orderFormMessage.className = 'form-message';
            orderFormMessage.textContent = '';
        }
    }
    
    function showOrderFormMessage(message, type) {
        const orderFormMessage = document.getElementById('orderFormMessage');
        if (orderFormMessage) {
            orderFormMessage.style.display = 'block';
            orderFormMessage.className = `form-message ${type}`;
            orderFormMessage.textContent = message;
        }
    }
    
    // Close modal functionality
    if (closeModal) {
        closeModal.addEventListener('click', closeOrderModal);
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
            if (e.target === modalOverlay) {
                closeOrderModal();
            }
        });
    }
    
    // Order form submission
    if (orderForm) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitOrder();
        });
    }
    
    // Form submission handler
    async function submitOrder() {
        // Get form data
        const formData = {
            name: document.getElementById('clientName').value,
            email: document.getElementById('clientEmail').value,
            phone: document.getElementById('clientPhone').value,
            plan: document.getElementById('orderName').value,
            message: document.getElementById('additionalMessage').value
        };
        
        // Validate form
        if (!formData.name || !formData.email || !formData.phone) {
            showOrderFormMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // Show loading state
        const orderSubmitBtn = document.getElementById('orderSubmitBtn');
        const orderSubmitText = document.getElementById('orderSubmitText');
        const orderSubmitSpinner = document.getElementById('orderSubmitSpinner');
        
        if (orderSubmitText && orderSubmitSpinner) {
            orderSubmitText.style.display = 'none';
            orderSubmitSpinner.style.display = 'inline';
        }
        if (orderSubmitBtn) {
            orderSubmitBtn.disabled = true;
        }
        
        try {
            // Send data to backend (simulated)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Simulate successful submission
            showOrderFormMessage('Order submitted successfully! We will contact you soon.', 'success');
            
            // Reset form after successful submission
            setTimeout(() => {
                closeOrderModal();
            }, 3000);
        } catch (error) {
            console.error('Error:', error);
            showOrderFormMessage('Network error. Please check your connection and try again.', 'error');
        } finally {
            // Reset loading state
            if (orderSubmitText && orderSubmitSpinner) {
                orderSubmitText.style.display = 'inline';
                orderSubmitSpinner.style.display = 'none';
            }
            if (orderSubmitBtn) {
                orderSubmitBtn.disabled = false;
            }
        }
    }
    
    // Contact form functionality
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('fullName').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                subject: document.getElementById('subject').value.trim(),
                message: document.getElementById('message').value.trim()
            };
            
            // Validate form
            if (!validateContactForm(formData)) {
                return;
            }
            
            // Show loading state
            const submitBtn = document.getElementById('submitBtn');
            const submitText = document.getElementById('submitText');
            const submitSpinner = document.getElementById('submitSpinner');
            
            if (submitText && submitSpinner) {
                submitText.style.display = 'none';
                submitSpinner.style.display = 'inline';
            }
            if (submitBtn) {
                submitBtn.disabled = true;
            }
            
            try {
                // Send data to backend (simulated)
                await new Promise(resolve => setTimeout(resolve, 1500));
                
                // Simulate successful submission
                showFormMessage('Message sent successfully! I\'ll get back to you soon.', 'success');
                
                // Reset form after successful submission
                contactForm.reset();
            } catch (error) {
                console.error('Error:', error);
                showFormMessage('Network error. Please check your connection and try again.', 'error');
            } finally {
                // Reset loading state
                if (submitText && submitSpinner) {
                    submitText.style.display = 'inline';
                    submitSpinner.style.display = 'none';
                }
                if (submitBtn) {
                    submitBtn.disabled = false;
                }
            }
        });
    }
    
    // Contact form validation
    function validateContactForm(data) {
        resetFormMessage();
        
        if (!data.name) {
            showFormMessage('Please enter your full name.', 'error');
            return false;
        }
        
        if (!data.email) {
            showFormMessage('Please enter your email address.', 'error');
            return false;
        }
        
        if (!isValidEmail(data.email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return false;
        }
        
        if (!data.subject) {
            showFormMessage('Please enter a subject for your message.', 'error');
            return false;
        }
        
        if (!data.message) {
            showFormMessage('Please enter your message.', 'error');
            return false;
        }
        
        if (data.message.length < 10) {
            showFormMessage('Please enter a message with at least 10 characters.', 'error');
            return false;
        }
        
        return true;
    }
    
    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Contact form message functions
    function resetFormMessage() {
        const formMessage = document.getElementById('formMessage');
        if (formMessage) {
            formMessage.style.display = 'none';
            formMessage.className = 'form-message';
            formMessage.textContent = '';
        }
    }
    
    function showFormMessage(message, type) {
        const formMessage = document.getElementById('formMessage');
        if (formMessage) {
            formMessage.style.display = 'block';
            formMessage.className = `form-message ${type}`;
            formMessage.textContent = message;
            
            // Scroll to message
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
    }
    
    // Cleanup function for when the page is unloaded
    window.addEventListener('beforeunload', function() {
        if (animationFrameId) {
            cancelAnimationFrame(animationFrameId);
        }
    
    });
});
// ================= ORDER FORM API INTEGRATION =================

// Form submission function
async function submitOrder(formData) {
    try {
        const response = await fetch('http://localhost:3000/api/send-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        return result;
        
    } catch (error) {
        console.error('Error:', error);
        return { 
            success: false, 
            message: 'Network error. Please check your connection.' 
        };
    }
}

// Initialize order form with API integration
function initializeOrderForm() {
    // Modal elements
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModal = document.getElementById('closeModal');
    const orderForm = document.getElementById('orderForm');
    const orderNameInput = document.getElementById('orderName');
    const orderSubmitBtn = document.getElementById('orderSubmitBtn');
    const orderSubmitText = document.getElementById('orderSubmitText');
    const orderSubmitSpinner = document.getElementById('orderSubmitSpinner');
    const orderFormMessage = document.getElementById('orderFormMessage');
    const selectPlanButtons = document.querySelectorAll('.select-plan');
    
    // If modal doesn't exist, return
    if (!modalOverlay) return;
    
    // Open modal when a plan is selected
    selectPlanButtons.forEach(button => {
        button.addEventListener('click', function() {
            const planName = this.getAttribute('data-plan');
            if (orderNameInput) {
                orderNameInput.value = planName;
            }
            modalOverlay.classList.add('active');
        });
    });
    
    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            modalOverlay.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay) {
            modalOverlay.classList.remove('active');
        }
    });
    
    // Form submission with API
    if (orderForm) {
        orderForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('clientName').value,
                email: document.getElementById('clientEmail').value,
                phone: document.getElementById('clientPhone').value,
                plan: orderNameInput ? orderNameInput.value : '',
                message: document.getElementById('additionalMessage').value
            };
            
            // Show loading state
            if (orderSubmitText) orderSubmitText.style.display = 'none';
            if (orderSubmitSpinner) orderSubmitSpinner.style.display = 'inline';
            if (orderSubmitBtn) orderSubmitBtn.disabled = true;
            if (orderFormMessage) orderFormMessage.style.display = 'none';
            
            // Send data to API
            const result = await submitOrder(formData);
            
            if (result.success) {
                showMessage('Order submitted successfully! We will contact you soon.', 'success');
                
                // Reset form
                orderForm.reset();
                
                // Close modal after 2 seconds
                setTimeout(() => {
                    modalOverlay.classList.remove('active');
                    if (orderFormMessage) orderFormMessage.style.display = 'none';
                }, 2000);
            } else {
                showMessage(result.message, 'error');
            }
            
            // Reset loading state
            if (orderSubmitText) orderSubmitText.style.display = 'inline';
            if (orderSubmitSpinner) orderSubmitSpinner.style.display = 'none';
            if (orderSubmitBtn) orderSubmitBtn.disabled = false;
        });
    }
    
    // Function to show message
    function showMessage(message, type) {
        if (!orderFormMessage) return;
        orderFormMessage.textContent = message;
        orderFormMessage.className = 'form-message ' + type;
        orderFormMessage.style.display = 'block';
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeOrderForm();
});
// ================= BACKEND API INTEGRATION =================

// 1. CV Download Function
function setupCVDownload() {
  const cvButton = document.querySelector('a[href*="download-cv"]');
  if (cvButton) {
    cvButton.addEventListener('click', function(e) {
      e.preventDefault();
      window.open('/download-cv', '_blank');
    });
  }
}

// 2. Contact Form API Integration
async function submitContactForm(formData) {
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    
    const result = await response.json();
    return result;
    
  } catch (error) {
    console.error('Contact form error:', error);
    return { 
      success: false, 
      message: 'Network error. Please check your connection.' 
    };
  }
}

// 3. Order Form API Integration
async function submitOrderForm(formData) {
  try {
    const response = await fetch('/api/send-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData)
    });
    
    const result = await response.json();
    return result;
    
  } catch (error) {
    console.error('Order form error:', error);
    return { 
      success: false, 
      message: 'Network error. Please check your connection.' 
    };
  }
}

// Initialize all backend functionality
function initializeBackend() {
  setupCVDownload();
  
  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
      };
      
      // Show loading state
      const submitBtn = document.getElementById('submitBtn');
      const submitText = document.getElementById('submitText');
      const submitSpinner = document.getElementById('submitSpinner');
      
      if (submitText && submitSpinner) {
        submitText.style.display = 'none';
        submitSpinner.style.display = 'inline';
      }
      if (submitBtn) {
        submitBtn.disabled = true;
      }
      
      // Send to backend
      const result = await submitContactForm(formData);
      
      const formMessage = document.getElementById('formMessage');
      if (formMessage) {
        formMessage.textContent = result.message;
        formMessage.className = `form-message ${result.success ? 'success' : 'error'}`;
        formMessage.style.display = 'block';
      }
      
      if (result.success) {
        contactForm.reset();
      }
      
      // Reset loading state
      if (submitText && submitSpinner) {
        submitText.style.display = 'inline';
        submitSpinner.style.display = 'none';
      }
      if (submitBtn) {
        submitBtn.disabled = false;
      }
    });
  }
  
  // Order form submission
  const orderForm = document.getElementById('orderForm');
  if (orderForm) {
    orderForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('clientName').value,
        email: document.getElementById('clientEmail').value,
        phone: document.getElementById('clientPhone').value,
        plan: document.getElementById('orderName').value,
        message: document.getElementById('additionalMessage').value
      };
      
      // Show loading state
      const orderSubmitBtn = document.getElementById('orderSubmitBtn');
      const orderSubmitText = document.getElementById('orderSubmitText');
      const orderSubmitSpinner = document.getElementById('orderSubmitSpinner');
      
      if (orderSubmitText && orderSubmitSpinner) {
        orderSubmitText.style.display = 'none';
        orderSubmitSpinner.style.display = 'inline';
      }
      if (orderSubmitBtn) {
        orderSubmitBtn.disabled = true;
      }
      
      // Send to backend
      const result = await submitOrderForm(formData);
      
      const orderFormMessage = document.getElementById('orderFormMessage');
      if (orderFormMessage) {
        orderFormMessage.textContent = result.message;
        orderFormMessage.className = `form-message ${result.success ? 'success' : 'error'}`;
        orderFormMessage.style.display = 'block';
      }
      
      if (result.success) {
        orderForm.reset();
        setTimeout(() => {
          const modalOverlay = document.getElementById('modalOverlay');
          if (modalOverlay) {
            modalOverlay.classList.remove('active');
          }
          if (orderFormMessage) {
            orderFormMessage.style.display = 'none';
          }
        }, 3000);
      }
      
      // Reset loading state
      if (orderSubmitText && orderSubmitSpinner) {
        orderSubmitText.style.display = 'inline';
        orderSubmitSpinner.style.display = 'none';
      }
      if (orderSubmitBtn) {
        orderSubmitBtn.disabled = false;
      }
    });
  }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeBackend();
});
// ================= SIMPLE CONTACT FORM FIX =================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Page loaded, setting up forms...');
    
    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        console.log('✅ Contact form found');
        
        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('📧 Form submitted!');
            
            // Get data
            const formData = {
                name: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            console.log('Sending:', formData);
            
            // Show loading
            const btn = document.getElementById('submitBtn');
            const text = document.getElementById('submitText');
            const spinner = document.getElementById('submitSpinner');
            
            if (text && spinner) {
                text.style.display = 'none';
                spinner.style.display = 'inline';
            }
            if (btn) btn.disabled = true;
            
            try {
                // Send to server
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(formData)
                });
                
                const result = await response.json();
                console.log('Server said:', result);
                
                // Show message
                const msg = document.getElementById('formMessage');
                if (msg) {
                    msg.textContent = result.message;
                    msg.className = 'form-message ' + (result.success ? 'success' : 'error');
                    msg.style.display = 'block';
                }
                
                if (result.success) {
                    contactForm.reset();
                }
                
            } catch (error) {
                console.error('Error:', error);
                const msg = document.getElementById('formMessage');
                if (msg) {
                    msg.textContent = 'Network error! Check console.';
                    msg.className = 'form-message error';
                    msg.style.display = 'block';
                }
            } finally {
                // Reset button
                if (text && spinner) {
                    text.style.display = 'inline';
                    spinner.style.display = 'none';
                }
                if (btn) btn.disabled = false;
            }
        });
    } else {
        console.log('❌ Contact form NOT found!');
    }
    
    // Order Form
    const orderForm = document.getElementById('orderForm');
    if (orderForm) {
        console.log('✅ Order form found');
        
        orderForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            console.log('🛒 Order form submitted!');
            
            // Similar code for order form...
        });
    }
});
// Order form submission
document.getElementById('orderForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('orderSubmitBtn');
    const submitText = document.getElementById('orderSubmitText');
    const submitSpinner = document.getElementById('orderSubmitSpinner');
    const messageDiv = document.getElementById('orderFormMessage');
    
    // Show loading state
    submitBtn.disabled = true;
    submitText.style.display = 'none';
    submitSpinner.style.display = 'inline';
    messageDiv.style.display = 'none';
    
    try {
        const formData = {
            clientName: document.getElementById('clientName').value,
            clientEmail: document.getElementById('clientEmail').value,
            clientPhone: document.getElementById('clientPhone').value,
            orderName: document.getElementById('orderName').value,
            additionalMessage: document.getElementById('additionalMessage').value
        };
        
        // Change this URL to your deployed backend URL
        const response = await fetch('http://localhost:3000/api/order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });
        
        const result = await response.json();
        
        // Show message
        messageDiv.style.display = 'block';
        messageDiv.className = 'form-message ' + (result.success ? 'success' : 'error');
        messageDiv.textContent = result.message;
        
        if (result.success) {
            // Reset form on success
            document.getElementById('orderForm').reset();
            // Close modal after 2 seconds
            setTimeout(() => {
                document.getElementById('modalOverlay').style.display = 'none';
            }, 2000);
        }
        
    } catch (error) {
        console.error('Error:', error);
        messageDiv.style.display = 'block';
        messageDiv.className = 'form-message error';
        messageDiv.textContent = 'Network error. Please try again.';
    } finally {
        // Reset button state
        submitBtn.disabled = false;
        submitText.style.display = 'inline';
        submitSpinner.style.display = 'none';
    }
});
function sendMail(){
    let params = {
    name: document.getElementById('clientName').value,
    emailAddress: document.getElementById('clientEmail').value,
    PhoneNumber: document.getElementById('clientPhone').value,
    SelectedPlan: document.getElementById('ordername').value,
    AdditionalMessage: document.getElementById('additionalMessage').value
};
emailjs.send(service_dyz2zc9, 'template_y4iialg', params)
  .then(alert("Email Sent!!"));

}

function sendMail(){
    let params = {
    name: document.getElementById('fullName').value,
    emailAddress: document.getElementById('email').value,
    PhoneNumber: document.getElementById('phone').value,
    Subject: document.getElementById('subject').value,
    Message: document.getElementById('message').value
};
emailjs.send(service_dyz2zc9, 'template_n9rr7ml', params)
  .then(alert("Email Sent!!"));

}


// Carousel fast infinite loop
const carouselTrack = document.querySelector('.carousel-track');
if (carouselTrack) {
    const cards = document.querySelectorAll('.pricing-card');
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        carouselTrack.appendChild(clone);
    });
}




