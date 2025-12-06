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
        // PLAY NORMAL
        navTl.play();
    } else {
        // REVERSE ANIMATION
        navTl.reverse();
    }
});

// PRELOADER ANIMATION START
let preloaderTl = gsap.timeline({ paused: true });

const counterEl = document.querySelector(".overlay h3");

function startCounter() {
    let current = 0;

    // random number of stops (1–4)
    const stopCount = Math.floor(Math.random() * 4) + 1;

    // generate random stop points between 10 and 95
    const stops = [];
    for (let i = 0; i < stopCount; i++) {
        stops.push(Math.floor(Math.random() * 85) + 10);
    }

    // sort stops in ascending order
    stops.sort((a, b) => a - b);

    // add final 100 to end
    stops.push(100);

    let stopIndex = 0;

    function updateCounter() {
        if (current < stops[stopIndex]) {
            current++;
            counterEl.textContent = current + "%";
            setTimeout(updateCounter, Math.random() * 20 + 10); 
        } else {
            // reached a stop point
            if (current !== 100) {
                setTimeout(() => {
                    stopIndex++;
                    updateCounter();
                }, Math.random() * 350 + 150);
            }
        }

        // when done
        if (current === 100) {
            preloaderTl.play(); // IMPORTANT FIX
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


// -------------------------
// H1 LETTER SPLIT
// -------------------------

let h1 = document.querySelector('.hero-parent h1');
let splitText = h1.textContent.split("");

let clutterText = "";
splitText.forEach((t) => {
    clutterText += `<span class="a">${t}</span>`;
});
h1.innerHTML = clutterText;

preloaderTl
    .to(".overlay .bar", {
        y: "-100%",
        stagger: 0.05,
        duration: 0.4,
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