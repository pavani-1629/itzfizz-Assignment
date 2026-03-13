gsap.registerPlugin(ScrollTrigger);


// HEADLINE ANIMATION
gsap.from(".headline", {
    opacity: 0,
    y: 50,
    duration: 1,
    ease: "power3.out"
});


// INTRO TEXT ANIMATION
gsap.from(".intro", {
    opacity: 0,
    y: 30,
    delay: 0.4,
    duration: 1,
    ease: "power2.out"
});


// STATS APPEAR ONE BY ONE
gsap.from(".stat", {
    opacity: 0,
    y: 40,
    stagger: 0.3,
    delay: 0.8,
    duration: 1,
    ease: "power3.out"
});


// COUNTER ANIMATION
document.querySelectorAll(".count").forEach((counter) => {

    const target = parseInt(counter.innerText);
    let obj = { val: 0 };

    gsap.to(obj, {
        val: target,
        duration: 2,
        ease: "power1.out",
        onUpdate: () => {
            if(counter.innerText.includes("+")){
                counter.innerText = Math.floor(obj.val) + "+";
            }
            else if(counter.innerText.includes("%")){
                counter.innerText = Math.floor(obj.val) + "%";
            }
            else{
                counter.innerText = Math.floor(obj.val);
            }
        }
    });

});


// MAIN CAR ENTRY
gsap.from(".car-main", {
    y: 200,
    scale: 0.9,
    duration: 1.2,
    ease: "power3.out"
});


// PARALLAX SCROLL ANIMATION
gsap.to(".car-main", {
    x: 400,
    rotation: 8,
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});


gsap.to(".car-back", {
    x: 200,
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});


gsap.to(".car-front", {
    x: 600,
    scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});