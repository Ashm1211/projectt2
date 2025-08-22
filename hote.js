


gsap.registerPlugin(ScrollTrigger);

// Intro zoom on page load
gsap.fromTo(".img img",
  { scale: 1, opacity: 0 },   // start small and invisible
  { 
    scale: 3.4,                 // zoom to fill
    opacity: 1,

    duration: 3.8,              // make it slow
    ease: "power2.out"
  }
);

// Scroll-based zoom (after intro)
gsap.to(".img img", {
  scale: 3.4,
  ease: "none",
  scrollTrigger: {
    trigger: ".page1",
    scroller: "body",
    markers: true,
    start: "top top",
    end: "top",
    scrub: 2,
    pin: true,
  }
});

// Nav animations
gsap.from(".n1", {
  y: -200,
  opacity: 0,
  duration: 1,
  delay: 0.4
});

gsap.from(".n2 div", {
  y: -200,
  opacity: 0,
  duration: 1,
  delay: .5,
  stagger: 0.3
});

gsap.from(".mid", {
  y: -200,
  opacity: 0,
  duration: 1,
  delay: 1,
  stagger: 0.3
});

gsap.from("#mp1", {
  y: -200,
  opacity: 0,
  duration: 1,
  delay: 1,
  stagger: 0.3
});



// Select all <p> inside .p
var allP = document.querySelectorAll(".p p");

allP.forEach(function(elem){
    var letter = "";
    var h1text = elem.textContent;   // original text
    var splittext = h1text.split(""); // split into letters

    splittext.forEach(function(e){
        letter += `<span>${e}</span>`;  // wrap each letter in span
    });

    elem.innerHTML = letter;  // replace text with spans
});

// GSAP animation
gsap.to(".page2 p span", {
    color: "#e3e3c4",
    stagger: 0.1,
    scrollTrigger: {
        trigger: ".page2",
        scroller: "body",
        markers: true,
        start: "top top",
        end: "100%",
        scrub: 2,
        pin: true,
    }
});


// page3dfsagfshggdcgsdyugfuawdgufycgudsfc


// top  fjkdsfhsk


gsap.from(".p3p", {
    y:-100,
    opacity:0,
    duration:1,
    ease: "none",
    scrollTrigger: {
    trigger: ".page3",
    scroller: "body",
    markers: true,
    start: "top 60%",
    end: "top 20%",
    scrub: false,
    toggleActions: "play none none reverse"
  }
});
gsap.from(".p3divp",{
    x:-300,
    opacity:0,
    duration:0.5,
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        markers:true,
        start:"top 20%",
        end:"top 10%",
        toggleActions: "play none none reverse"
            }
})

// img1 right
gsap.from(".p3i",{
    x:300,
    opacity:0,
    duration:0.5,
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        markers:true,
        start:"top 10%",
        end:"top 10%",
        toggleActions: "play none none reverse"
            }
})

// explore btn
gsap.from(".p3bp",{
    x:-300,
    opacity:0,
    duration:0.8,
    // stagger:0.4,
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        markers:true,
        start:"top 20%",
        end:"top 10%",
        toggleActions: "play none none reverse"
            }
})

// page4
// img 1 left top

gsap.from("#pbi1",{
    x:-300,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        markers:true,
        start:"15%",
        end:"top 10%",
        toggleActions: "play none none reverse"
            }
})

gsap.from("#pbi2",{
    x:300,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        markers:true,
        start:"30%",
        end:"top 10%",
        toggleActions: "play none none reverse"
            }
})


gsap.from(".pbi2",{
    x:-300,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        markers:true,
        start:"60%",
        end:"top 10%",
        toggleActions: "play none none reverse"
            }
})

gsap.from(".p4p",{
    x:300,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:".page3",
        scroller:"body",
        markers:true,
        start:"70%",
        end:"top 10%",
        toggleActions: "play none none reverse"
            }
})




// page 6 fuydsgvuyagsiuvhfiuzsdhviuesfd


var allp = document.querySelectorAll(".page6 p");

allp.forEach((elem) => {
    var letter = "";
    var ptext = elem.textContent;
    var splitp = ptext.split("");

    splitp.forEach(function(e) {
        letter += `<span>${e}</span>`;
    });

    elem.innerHTML = letter; // ✅ Correct placement & case
});

gsap.to(".page6 p span", {
    color: "#E3E3C4",
    stagger: 0.1,
    scrollTrigger: {
        trigger: ".page6", // ✅ Changed from .page2
        scroller: "body",
        markers: true,
        start: "top",
        end: "100%",
        scrub: 2,
        pin: true,
    }
});


// page6b


gsap.from(".d6bp",{
    y:300,
    opacity:0,
    duration:1,
    scrollTrigger:{
        trigger:".page6b",
        scroller:"body",
        markers:true,
        start:"2%",
        end:"top 10%",
        toggleActions: "play none none reverse"
            }
})




// phone responsive 
