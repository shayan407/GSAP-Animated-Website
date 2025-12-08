// Initialize Lenis
const lenis = new Lenis({
    duration: 1.4,
    smooth: true,
    smoothTouch: true,
    wheelMultiplier: 0.7,
    touchMultiplier: 0.7,
    easing: (t) => Math.min(1, 1 - Math.pow(1 - t, 4)), // very soft
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// let navbarFixed = document.querySelector('.navbar-fixed');
let navTl = gsap.timeline({paused: true});

navTl
  .from('.navbar-fixed', {
      y: -10,
    //   x: '-50%',
      opacity: 0,
      duration: 0.3,
  })
  .from('.navbar-fixed p, .navbar-fixed a', {
      y: -5,
      opacity: 0,
      stagger: 0.2,
      duration: 0.2,
      ease: 'power2.in',
  });

window.addEventListener('scroll', () => {
    if(window.scrollY > 1000){
        navTl.play();
    } else {
        navTl.reverse();
    }
});

// PRELOADER ANIMATION START
let preloaderTl = gsap.timeline({ paused: true });

const counterEl = document.querySelector(".overlay h3");

function startCounter() {
    let current = 0;

    const stopCount = Math.floor(Math.random() * 4) + 1;

    const stops = [];
    for (let i = 0; i < stopCount; i++) {
        stops.push(Math.floor(Math.random() * 85) + 10);
    }

    stops.sort((a, b) => a - b);

    stops.push(100);

    let stopIndex = 0;

    function updateCounter() {
        if (current < stops[stopIndex]) {
            current++;
            counterEl.textContent = current + "%";
            setTimeout(updateCounter, Math.random() * 20 + 10); 
        } else {
            if (current !== 100) {
                setTimeout(() => {
                    stopIndex++;
                    updateCounter();
                }, Math.random() * 350 + 150);
            }
        }

        // when done
        if (current === 100) {
            preloaderTl.play();
            gsap.to(counterEl, {
                y: -30,
                opacity: 0,
                duration: 0.3,
                delay: 0.2,
            })
        }
    }

    updateCounter();
}

startCounter();

let h1 = document.querySelectorAll('.text-split');

h1.forEach((h) => {
    let clutterText = "";

    let splitText = h.textContent.split("");
    splitText.forEach((t) => {
        clutterText += `<span class="a">${t}</span>`;
    });

    h.innerHTML = clutterText;
});

preloaderTl
    .to(".overlay .bar", {
        y: "-100%",
        stagger: 0.05,
        duration: 0.4,
        onComplete: () => {
            document.body.style.overflow = 'visible';
        },
    })
    .from(".hero-parent h1 span.a", {
        stagger: 0.2,
        y: 80,
        opacity: 0,
        duration: 0.4
    }, "0.3")
    .from(".hero-parent img", {
        y: 80,
        opacity: 0,
        duration: 0.4
    }, "0.7");

// PRELOADER ANIMATION END

gsap.registerPlugin(ScrollTrigger);

gsap.from('.our-story > h2 span.a', {
    y: 80,
    opacity: 0,
    stagger: 0.1,
    ease: "none",
    scrollTrigger: {
        trigger: '.our-story',
        start: 'top 50%',
        end: 'top 0%',
        scrub: 1,
    }
});


// --- WORD SPLIT ---
document.querySelectorAll('.word-split').forEach(h => {
    h.innerHTML = h.textContent
        .split(" ")
        .map(word => `<span class="a word">${word}</span>`)
        .join(" ");
});

gsap.from('.our-story-content .word-split span', {
    y: 30,
    opacity: 0,
    filter: 'blur(10px)',
    stagger: 0.15,
    ease: "none",
    delay: 0.5,
    scrollTrigger: {
        trigger: '.our-story-content',
        start: 'top 50%',
        end: 'top 0%',
        scrub: 1,
    }
});

gsap.utils.toArray('.our-story-cards .card').forEach(card => {

    let tl = gsap.timeline({
        scrollTrigger: {
            trigger: card,
            start: "top 50%",
            end: "top 20%",
            scrub: 1,
        }
    });

    tl.from(card.children, {
        x: -30,
        opacity: 0,
        filter: "blur(20px)",
        stagger: 0.2,
        ease: "none"
    });

});

gsap.to('.our-story-content > img', {
    rotate: 360,
    ease: "none",
    scrollTrigger: {
        trigger: ".our-story-content",
        start: "top 100%",     // section enters the viewport
        end: "bottom 0%",      // section fully leaves
        scrub: 2,
    }
});

gsap.from(".image-text-section h3", {
    scrollTrigger: {
        trigger: ".image-text-section",
        start: "top 80%",
        end: "bottom 70%",
        scrub: true,
        markers: false,
        invalidateOnRefresh: true,
    },
    y: 60,
    opacity: 0,
    duration: 1,
});