// Header Burger  

const burgerOpen = document.querySelector('.header__burger');
const headerNav = document.querySelector('.header__nav'); 
const burgerClose = document.querySelector('.header__burger-close');

burgerOpen.addEventListener('click', function() {     
    headerNav.classList.add('header__nav--openMenu');
    this.setAttribute('aria-expanded', true);
    if (window.innerWidth <= 450) {
            document.body.classList.add('no-scroll');
        }
});

burgerClose.addEventListener('click', function() {
    headerNav.classList.add('header__nav--closeMenu');
    burgerOpen.setAttribute('aria-expanded', false);
    document.body.classList.remove('no-scroll');
    headerNav.addEventListener('animationend', function() {
        this.classList.remove('header__nav--openMenu', 'header__nav--closeMenu');      
    },{once: true});
});

// Hero Slider 

const sliderButtonPrev = document.getElementById('slider-button-prev');
const sliderButtonNext = document.getElementById('slider-button-next');
const slides = document.querySelectorAll('.hero__content');
const indicators = document.querySelectorAll('.hero__slider-line');
const heroButton = document.querySelectorAll('.hero__button');
const sliderContainer = document.querySelector('.hero__slider');

let currentIndex = 0;
const totalSlides = slides.length;

sliderContainer.style.width = `${100 * totalSlides}%`;

function indicatorsChange () {
    indicators.forEach(e => e.classList.remove('hero__slider-line--active'));
    indicators[currentIndex].classList.add('hero__slider-line--active');
}

function tabButtonActive () {
    heroButton.forEach(e => e.setAttribute('tabindex', '-1'));
    heroButton[currentIndex].setAttribute('tabindex', '0');
}

tabButtonActive();

function updateSlider () {
    const slideWidth = slides[0].offsetWidth;  
    sliderContainer.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    indicatorsChange();
    tabButtonActive ();
}

sliderButtonNext.addEventListener('click', function() {
    if (currentIndex < totalSlides - 1) {
        currentIndex += 1;
        updateSlider();
        if (currentIndex === totalSlides -1) {
            sliderButtonNext.classList.add('slider__arrow-block');        
        }
        if (currentIndex > 0) {
            sliderButtonPrev.classList.remove('slider__arrow-block');
        } 
    }
    return;
    
});

sliderButtonPrev.addEventListener('click', function() {
    if (currentIndex > 0) {
        currentIndex -= 1;
        updateSlider();
        if (currentIndex < totalSlides -1) {
            sliderButtonNext.classList.remove('slider__arrow-block');
        }
        if (currentIndex === 0) {
            sliderButtonPrev.classList.add('slider__arrow-block');
        }
    }
    return;   
});

window.addEventListener('load', () => {
     if (currentIndex === 0) {
            sliderButtonPrev.classList.add('slider__arrow-block');
        }
});
window.addEventListener('resize', updateSlider);

let startXtouch = 0;
let isSwipe = false;

sliderContainer.addEventListener('touchstart', (e) => {
    startXtouch = e.touches[0].clientX;
    isSwipe = true;
});

sliderContainer.addEventListener('touchend', (e) => {
    if (!isSwipe) return;
    isSwipe = false;

    const endXtouch = e.changedTouches[0].clientX;
    const diffTouch = endXtouch - startXtouch;

    const threshold = 50;

    if (diffTouch > threshold && currentIndex > 0) {
        currentIndex -= 1;
        updateSlider();
        sliderButtonNext.classList.remove('slider__arrow-block');
        if (currentIndex === 0) {
            sliderButtonPrev.classList.add('slider__arrow-block');
        }
    } else if (diffTouch < -threshold && currentIndex < totalSlides -1) {
        currentIndex += 1;
        updateSlider();
        sliderButtonPrev.classList.remove('slider__arrow-block'); 
        if (currentIndex === totalSlides - 1) {
            sliderButtonNext.classList.add('slider__arrow-block');
        }
    }
});

// Hover touch 1023 

const cards = document.querySelectorAll('.lawyer__card-link');
const cardsSecondory = document.querySelectorAll('.lawyer__card-secondary');

cards.forEach(card => {
    
    card.addEventListener('click', function (e) {
        if (window.innerWidth <= 1023) {
            if (!card.querySelector('.lawyer__card-secondary').classList.contains('lawyer__card-secondary--active')) {
                e.preventDefault();
                cardsSecondory.forEach(c => c.classList.remove('lawyer__card-secondary--active'));
                this.querySelector('.lawyer__card-secondary').classList.add('lawyer__card-secondary--active');           
            }
        }    
    });
});

window.addEventListener('click', function (e) {
    
    if (!e.target.closest('.lawyer__card-link')) {
        cardsSecondory.forEach(c => {
            c.classList.remove('lawyer__card-secondary--active');        
        });           
    }
});

// Comment Slider

const prevBtn = document.getElementById('slider-btn-prev');
const nextBtn = document.getElementById('slider-btn-next');
const slidesContainer = document.querySelector('.comment__list');
const originalSlides = document.querySelectorAll('.comment__card');

let current = 1;
const total = originalSlides.length;

const firstClone = originalSlides[0].cloneNode(true);
const lastClone = originalSlides[originalSlides.length - 1].cloneNode(true);

firstClone.classList.add('clone');
lastClone.classList.add('clone');

slidesContainer.appendChild(firstClone);
slidesContainer.insertBefore(lastClone, originalSlides[0]);

const sliderWithClone = document.querySelectorAll('.comment__card');

const fakeClone = originalSlides[1].cloneNode(true);
fakeClone.classList.add('fakeClone');
slidesContainer.appendChild(fakeClone);
 

function getStep() {
    const card = originalSlides[0];
    const style = getComputedStyle(slidesContainer);
    const width = card.offsetWidth;
    const gap = parseFloat(style.gap) || 0;
    return width + gap;
}

let step = getStep()

function updateSliderMain() {   
    slidesContainer.style.transition = 'transform 0.5s';
    slidesContainer.style.transform = `translateX(-${current * step}px)`;
}

updateSliderMain();

function nextSlide() {
    if (current >= total + 1) return;
    current++;
    updateSliderMain();
}

function prevSlide() {
    if (current <= 0) return;
    current--;
    updateSliderMain();
}

slidesContainer.addEventListener('transitionend', () => {
    if (sliderWithClone[current].classList.contains('clone')) {
        slidesContainer.style.transition = 'none';
        if (current === total + 1) {
            current = 1;
        } else if (current === 0) {
            current = total;
        }
        
        slidesContainer.style.transform = `translateX(-${current * step}px)`;
    }
});

window.addEventListener('resize', () =>  {
    step = getStep();
    updateSliderMain();
})
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

let startX = 0;
let isSwiping = false;

slidesContainer.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isSwiping = true;
});

slidesContainer.addEventListener('touchmove', (e) => {
    if (!isSwiping) return;
    const deltaX = e.touches[0].clientX - startX;
});

slidesContainer.addEventListener('touchend', (e) => {
    if (!isSwiping) return;

    const endX = e.changedTouches[0].clientX;
    const diff = endX - startX;

    if (Math.abs(diff) > 50) {
        if (diff < 0) {
            nextSlide();
        } else {
            prevSlide();
        }
    }
    isSwiping = false;
});







