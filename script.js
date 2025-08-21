document.addEventListener('DOMContentLoaded', function() {
    // Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('bg-white', 'shadow-md');
            header.classList.remove('bg-transparent');
            const headerLinks = header.querySelectorAll('a:not(.font-[\'Pacifico\'])');
            headerLinks.forEach(link => {
                link.classList.remove('text-white');
                link.classList.add('text-gray-800');
            });
            const headerIcons = header.querySelectorAll('i');
            headerIcons.forEach(icon => {
                icon.classList.remove('text-white');
                icon.classList.add('text-gray-800');
            });
            const logo = header.querySelector('.font-[\'Pacifico\']');
            if (logo) {
                logo.classList.remove('text-white');
                logo.classList.add('text-primary');
            }
        } else {
            header.classList.remove('bg-white', 'shadow-md');
            header.classList.add('bg-transparent');
            const headerLinks = header.querySelectorAll('a:not(.font-[\'Pacifico\'])');
            headerLinks.forEach(link => {
                link.classList.remove('text-gray-800');
                link.classList.add('text-white');
            });
            const headerIcons = header.querySelectorAll('i');
            headerIcons.forEach(icon => {
                icon.classList.remove('text-gray-800');
                icon.classList.add('text-white');
            });
            const logo = header.querySelector('.font-[\'Pacifico\']');
            if (logo) {
                logo.classList.remove('text-primary');
                logo.classList.add('text-white');
            }
        }
    });
    
    // Trigger scroll event on page load
    window.dispatchEvent(new Event('scroll'));
});

document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu
    const mobileMenuButton = document.getElementById('mobileMenuButton');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeMenu = document.getElementById('closeMenu');
    
    mobileMenuButton.addEventListener('click', function() {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('flex');
        document.body.style.overflow = 'hidden';
    });
    
    closeMenu.addEventListener('click', function() {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('flex');
        document.body.style.overflow = '';
    });
    
    // Search overlay
    const searchButton = document.getElementById('searchButton');
    const searchOverlay = document.getElementById('searchOverlay');
    const closeSearch = document.getElementById('closeSearch');
    
    searchButton.addEventListener('click', function() {
        searchOverlay.classList.remove('hidden');
        searchOverlay.classList.add('flex');
        document.body.style.overflow = 'hidden';
    });
    
    closeSearch.addEventListener('click', function() {
        searchOverlay.classList.add('hidden');
        searchOverlay.classList.remove('flex');
        document.body.style.overflow = '';
    });
    
    // Cart sidebar
    const cartButton = document.getElementById('cartButton');
    const cartSidebar = document.getElementById('cartSidebar');
    const closeCart = document.getElementById('closeCart');
    
    cartButton.addEventListener('click', function() {
        cartSidebar.classList.remove('translate-x-full');
        document.body.style.overflow = 'hidden';
    });
    
    closeCart.addEventListener('click', function() {
        cartSidebar.classList.add('translate-x-full');
        document.body.style.overflow = '';
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Bestsellers carousel
    const slider = document.getElementById('bestsellersSlider');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const dots = document.getElementById('carouselDots').querySelectorAll('button');
    
    let currentIndex = 0;
    const itemWidth = 100; // percentage
    const visibleItems = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : window.innerWidth < 1280 ? 3 : 4;
    const totalItems = slider.children.length;
    const maxIndex = Math.ceil(totalItems / visibleItems) - 1;
    
    function updateSlider() {
        const translateValue = -currentIndex * (itemWidth / visibleItems);
        slider.style.transform = `translateX(${translateValue}%)`;
        
        // Update dots
        dots.forEach((dot, index) => {
            if (index === currentIndex) {
                dot.classList.remove('bg-gray-300');
                dot.classList.add('bg-primary');
            } else {
                dot.classList.remove('bg-primary');
                dot.classList.add('bg-gray-300');
            }
        });
    }
    
    prevBtn.addEventListener('click', function() {
        if (currentIndex > 0) {
            currentIndex--;
            updateSlider();
        }
    });
    
    nextBtn.addEventListener('click', function() {
        if (currentIndex < maxIndex) {
            currentIndex++;
            updateSlider();
        }
    });
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentIndex = index;
            updateSlider();
        });
    });
    
    // Responsive update
    window.addEventListener('resize', function() {
        const newVisibleItems = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : window.innerWidth < 1280 ? 3 : 4;
        if (newVisibleItems !== visibleItems) {
            location.reload();
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    // Sort dropdown
    const sortButton = document.getElementById('sortButton');
    const sortDropdown = document.getElementById('sortDropdown');
    
    if (sortButton && sortDropdown) {
        sortButton.addEventListener('click', function() {
            sortDropdown.classList.toggle('hidden');
        });
        
        document.addEventListener('click', function(event) {
            if (!sortButton.contains(event.target) && !sortDropdown.contains(event.target)) {
                sortDropdown.classList.add('hidden');
            }
        });
        
        const sortOptions = sortDropdown.querySelectorAll('a');
        sortOptions.forEach(option => {
            option.addEventListener('click', function(e) {
                e.preventDefault();
                sortButton.querySelector('span').textContent = this.textContent;
                sortDropdown.classList.add('hidden');
            });
        });
    }
    
    // Quick view modal
    const quickViewButtons = document.querySelectorAll('.ri-eye-line');
    const quickViewModal = document.getElementById('quickViewModal');
    const closeQuickView = document.getElementById('closeQuickView');
    
    if (quickViewButtons.length > 0 && quickViewModal && closeQuickView) {
        quickViewButtons.forEach(button => {
            button.parentElement.addEventListener('click', function() {
                quickViewModal.classList.remove('hidden');
                quickViewModal.classList.add('flex');
                document.body.style.overflow = 'hidden';
            });
        });
        
        closeQuickView.addEventListener('click', function() {
            quickViewModal.classList.add('hidden');
            quickViewModal.classList.remove('flex');
            document.body.style.overflow = '';
        });
    }
    
    // Newsletter popup (show after 5 seconds)
    const newsletterPopup = document.getElementById('newsletterPopup');
    const closeNewsletter = document.getElementById('closeNewsletter');
    
    if (newsletterPopup && closeNewsletter) {
        setTimeout(function() {
            newsletterPopup.classList.remove('hidden');
            newsletterPopup.classList.add('flex');
            document.body.style.overflow = 'hidden';
        }, 5000);
        
        closeNewsletter.addEventListener('click', function() {
            newsletterPopup.classList.add('hidden');
            newsletterPopup.classList.remove('flex');
            document.body.style.overflow = '';
            
            // Set cookie to prevent showing again in this session
            localStorage.setItem('newsletterShown', 'true');
        });
        
        // Check if already shown
        if (localStorage.getItem('newsletterShown') === 'true') {
            newsletterPopup.classList.add('hidden');
        }
    }
});

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobileMenu');
            if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
                document.body.style.overflow = '';
            }
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Quantity input controls in quick view
    const quickViewModal = document.getElementById('quickViewModal');
    if (quickViewModal) {
        const quantityInput = quickViewModal.querySelector('input[type="number"]');
        const decreaseBtn = quantityInput.previousElementSibling;
        const increaseBtn = quantityInput.nextElementSibling;
        
        decreaseBtn.addEventListener('click', function() {
            if (quantityInput.value > 1) {
                quantityInput.value = parseInt(quantityInput.value) - 1;
            }
        });
        
        increaseBtn.addEventListener('click', function() {
            quantityInput.value = parseInt(quantityInput.value) + 1;
        });
    }
});