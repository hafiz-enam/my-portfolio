// var tl = gsap.timeline();

// tl.to("#fs", {
//     height: 0,
//     duration: 2,
//     ease: "expo.easeinOut"
// })
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);

// CSS wali values ke barabar
var cardStart = [
    { x: -40, y: -10, r: -8 },
    { x: -10, y: 0,   r: -4 },
    { x: 20,  y: 12,  r: 0 }
];

// Scroll par kitna phailein (card 1 left text se door rahe, is liye us ka x 0)
var cardSpread = [
    { x: 0, r: -1 },   // pehla card: apni jagah, bas zara sa rotate
    { x: 4, r: 1 },    // doosra: thora sa right
    { x: 9, r: 2 }     // teesra: thora sa zyada right
];

function valueSetters() {
    // gsap.set("#nav a", { y: "-100%", opacity: 0 });
    // gsap.set("#home span .child", { y: "200%" });
    // gsap.set("#home .row img", { opacity: 0 })
    gsap.set("#nav a", { y: "-100%", opacity: 0 });
    gsap.set("#home h1 .child", { y: "200%" });
    gsap.set("#home h5 .child", { y: "100%" });
    gsap.set("#home .row img", { opacity: 0 });

    cardStart.forEach(function (p, i) {
    gsap.set("#imgright .imgcntnr:nth-child(" + (i + 1) + ")", {
        x: 0, y: 0,                 // CSS wala px translate cancel
        xPercent: p.x,
        yPercent: p.y,
        rotation: p.r
    });
});
}

function revealTospan() {
    document.querySelectorAll(".reveal")
        .forEach(function (elem) {

            // create two spans
            let Parent = document.createElement("span");
            let Child = document.createElement("span");

            // parent and child both sets their respective clasess
            Parent.classList.add("parent");
            Child.classList.add("child");

            // span parent gets child and child gets elem details 
            Child.innerHTML = elem.innerHTML;
            Parent.appendChild(Child);

            // elem replace its value with parent span 
            elem.innerHTML = "";
            elem.appendChild(Parent);
        });
}



function loaderAnimation() {

    // gsap.set("#home", { y: "100%" });

    var tl = gsap.timeline();

    tl.from("#loader .child span", {
        x: 80,
        delay: .2,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.inOut",
    })
    tl.to("#loader .parent .child", {
        y: "-100%",
        duration: 0.8,
        ease: "power4.inOut",
    }, "+=0.2")
        .to("#loader", {
            height: 0,
            duration: 0.5,
            ease: Circ.easeinOut
        })
        .to("#green", {
            height: "100%",
            top: 0,
            duration: 1,
            delay: -.8,
            ease: Circ.easeinOut
        })
        .to("#green", {
            // height: "0%",
            top: 0,
            y: "-100%",
            duration: 1.2,
            delay: -.3,
            ease: Circ.easeinOut,
            onComplete: function () {
                document.documentElement.classList.remove("loading");
                document.body.classList.remove("loading");
                animateHomepage();
                initScrollAnimation();   // yeh add karein
            }
        }, "-=0.6")
    // .to("#green", {
    //     // height: "0%",
    //     top: 0,
    //     y: "-100%",
    //     duration: 1.2,
    //     delay: -.3,
    //     ease: Circ.easeinOut,
    //     onComplete: function () {
    //         // alert("Hey");
    //         animateHomepage();
    //     }
    // }, "-=0.6")
    // .to("#home", {
    //     y: "0%",
    //     duration: 1,
    //     ease: "power1.inOut",
    // }, "<")
    // .set("body", {
    //     overflow: "auto,",
    // })
}
function updateTime() {
    let now = new Date();
    let time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        hourCycle: "h23",
        timeZone: 'Asia/Karachi'
    });
    document.getElementById("live-time").innerText = `MY LOCAL TIME ${time}`;
}

setInterval(updateTime, 1000);


// gsap.to(".arrow-icon", {
//     y: 10,
//     duration: 2,
//     repeat: -1,
//     yoyo: true,
//     ease: "power1.inOut"
// });

var arrowBounce = gsap.to(".arrow-icon", {
    y: "0.8vw",
    duration: 1.2,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

// function animateHomepage() {
//     var tl = gsap.timeline({
//         onComplete: function () {
//             alert("Welcome to My Portfolio!");
//         }
//     });

//     tl
//         .to("#nav a", {
//             y: 0,
//             opacity: 1,
//             stagger: .05,
//             ease: Expo.easeInOut
//         })
//         .to("#home .parent .child", {
//             y: 0,
//             stagger: .1,
//             duration: 2,
//             ease: Expo.easeInOut
//         })
//         .to("#home .row img", {
//             y: 0,
//             opacity: 1,
//             duration: 1.5,
//             ease: Expo.easeInOut
//         })
// }
function animateHomepage() {
    var tl = gsap.timeline({
        onComplete: function () {
            alert("Welcome to My Portfolio!");
        }
    });

    tl
        .to("#nav a", {
            y: 0,
            opacity: 1,
            stagger: .05,
            duration: 1,
            ease: "power3.out"
        })

        // 1) Creative row
        .to("#home .row > h1 .child", {
            y: 0,
            duration: 1.6,
            ease: "power4.out"
        }, "-=0.6")

        // chhota text Creative ke sath
        .to("#home h5 .child", {
            y: 0,
            stagger: .08,
            duration: 1.2,
            ease: "power3.out"
        }, "<0.2")

        // 2) Visual Developer row, Creative ke 0.8 sec baad
        .to("#home .row-inner h1 .child", {
            y: 0,
            duration: 1.6,
            ease: "power4.out"
        }, "<0.6")

        // arrow Developer ke sath
        .to("#home .row img", {
            opacity: 1,
            // delay: -.8,
            duration: 1,
            ease: "power1.out"
        }, "<0.6")
}

// function arrowLink() {
//     var arrow = document.querySelector(".arrow-icon");

//     var tip = document.createElement("div");
//     tip.id = "arrow-tooltip";
//     tip.textContent = arrow.dataset.tooltip;
//     document.body.appendChild(tip);

//     arrow.addEventListener("mouseenter", function () {
//         var r = arrow.getBoundingClientRect();
//         tip.style.left = r.left + r.width / 2 + "px";
//         tip.style.top = r.top - 12 + "px";
//         tip.style.transform = "translate(-50%, -100%)";
//         tip.style.opacity = 1;
//     });

//     arrow.addEventListener("mouseleave", function () {
//         tip.style.opacity = 0;
//     });

//     arrow.addEventListener("click", function () {
//         window.open(arrow.dataset.link, "_blank", "noopener");
//     });
// }

function arrowLink() {
    var arrow = document.querySelector(".arrow-icon");

    var tip = document.createElement("div");
    tip.id = "arrow-tooltip";
    tip.textContent = arrow.dataset.tooltip;
    document.body.appendChild(tip);

    function showTip() {
        var r = arrow.getBoundingClientRect();
        var w = tip.offsetWidth;
        var h = tip.offsetHeight;

        // tooltip arrow ke upar, lekin screen se bahar na jaye
        var left = r.left + r.width / 2 - w / 2;
        left = Math.max(8, Math.min(left, window.innerWidth - w - 8));

        tip.style.transform = "none";
        tip.style.left = left + "px";
        tip.style.top = Math.max(8, r.top - h - 12) + "px";
        tip.style.opacity = 1;
    }

    function resetArrow() {
        tip.style.opacity = 0;
        gsap.to(arrow, { scale: 1, duration: 0.3, ease: "power2.out" });
        arrowBounce.resume();
    }

    // Sirf mouse ke liye hover effects
    arrow.addEventListener("pointerenter", function (e) {
        if (e.pointerType !== "mouse") return;
        arrowBounce.pause();
        gsap.to(arrow, { scale: 1.25, duration: 0.3, ease: "back.out(2)" });
        showTip();
    });

    arrow.addEventListener("pointerleave", function (e) {
        if (e.pointerType !== "mouse") return;
        resetArrow();
    });

    arrow.addEventListener("pointerdown", function (e) {
        if (e.pointerType !== "mouse") return;
        gsap.to(arrow, { scale: 1.1, duration: 0.1 });
    });

    arrow.addEventListener("pointerup", function (e) {
        if (e.pointerType !== "mouse") return;
        gsap.to(arrow, { scale: 1.25, duration: 0.15 });
    });

    // Click
    arrow.addEventListener("click", function (e) {
        var isTouch = e.pointerType
            ? e.pointerType !== "mouse"
            : window.matchMedia("(pointer: coarse)").matches;

        if (isTouch) {
            // Phone: tooltip dikhao, 0.5 sec baad LinkedIn kholo
            showTip();
            setTimeout(function () {
                var win = window.open(arrow.dataset.link, "_blank", "noopener");
                if (!win) window.location.href = arrow.dataset.link;
            }, 500);
        } else {
            window.open(arrow.dataset.link, "_blank", "noopener");
        }
    });

    // LinkedIn se wapis aane par tooltip gayab, arrow normal, bounce chalu
    document.addEventListener("visibilitychange", function () {
        if (!document.hidden) resetArrow();
    });
    window.addEventListener("pageshow", resetArrow);
    window.addEventListener("focus", resetArrow);
}

function initScrollAnimation() {
    if (typeof ScrollTrigger === "undefined") {
        console.error("ScrollTrigger load nahi hua, index.html check karein");
        return;
    }
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo("#imgright .imgcntnr",
        {   // FROM: phailey hue
            xPercent: function (i) { return cardStart[i].x + cardSpread[i].x; },
            rotation: function (i) { return cardStart[i].r + cardSpread[i].r; }
        },
        {   // TO: original (CSS wali) jagah
            xPercent: function (i) { return cardStart[i].x; },
            rotation: function (i) { return cardStart[i].r; },
            ease: "none",
            immediateRender: true,
            scrollTrigger: {
                trigger: "#imagery",
                start: "top 80%",
                end: "bottom 20%",
                scrub: 1
            }
        }
    );
}

arrowLink();
revealTospan();
valueSetters();
loaderAnimation();
updateTime();
