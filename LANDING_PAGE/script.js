gsap.registerPlugin(ScrollTrigger);
const navbar = document.getElementById("navbar");

// Change navbar on scroll

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }
    else{
        navbar.classList.remove("scrolled");
    }

});

// GSAP Animation

gsap.from("#navbar",{
    y:-100,
    duration:1,
    opacity:0,
    ease:"power3.out"
});

gsap.from(".nav-links li",{
    y:-30,
    opacity:0,
    duration:1,
    stagger:0.15,
    delay:0.4,
    ease:"power2.out"
});

gsap.from(".logo",{
    x:-80,
    opacity:0,
    duration:1,
    delay:0.3
});

// Hover animation

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("mouseenter",()=>{

        gsap.to(link,{
            scale:1.15,
            duration:0.2
        });

    });

    link.addEventListener("mouseleave",()=>{

        gsap.to(link,{
            scale:1,
            duration:0.2
        });

    });

});