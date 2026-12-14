// var tl = gsap.timeline();

// tl.to("#fs", {
//     height: 0,
//     duration: 2,
//     ease: "expo.easeinOut"
// })

gsap.registerPlugin(DrawSVGPlugin);

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}
window.scrollTo(0, 0);


function valueSetters() {
    gsap.set("#nav a", { y: "-100%", opacity: 0 });
    gsap.set("#home h1 .child", { y: "200%" });
    gsap.set("#home h5 .child", { y: "100%" });
    gsap.set("#home .row img", { opacity: 0 });
    gsap.set('#Visual [id$="_path"]', { drawSVG: 0 });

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
        .to("#loader .spinner", {      // NAYA: spinner fade out
            opacity: 0,
            duration: 0.4
        }, "<")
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
        // arrow Developer ke baad
        .to("#home .row img", {
            opacity: 1,
            duration: 1,
            ease: "power1.out"
        }, ">")

        // "Visual" hand-drawn: v, i, s, u, a, l, dot
        .fromTo("#v_path", { drawSVG: 0 }, { drawSVG: "100%", duration: .5, ease: "power1.out" }, ">+0.2")
        .fromTo("#i_path", { drawSVG: 0 }, { drawSVG: "100%", duration: .6, ease: "power1.out" }, "-=.7")
        .fromTo("#s_path", { drawSVG: 0 }, { drawSVG: "100%", duration: .8, ease: "power1.out" }, "-=.6")
        .fromTo("#u_path", { drawSVG: 0 }, { drawSVG: "100%", duration: .9, ease: "power1.out" }, "-=.7")
        .fromTo("#a_path", { drawSVG: 0 }, { drawSVG: "100%", duration: 1, ease: "power1.out" }, "-=.4")
        .fromTo("#l_path", { drawSVG: 0 }, { drawSVG: "100%", duration: 1.2, ease: "power4.out" }, "-=.5")
        .fromTo("#dot_path", { drawSVG: 0 }, { drawSVG: "100%", duration: .3, ease: "power1.out" });
}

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

function animateHomepage() {
    var tl = gsap.timeline({
        // onComplete: function () {
        //     alert("Welcome to My Portfolio!");
        // }
        onComplete: function () {
            welcomePopup.classList.add("active");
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



    // Feat Works title reveal
    gsap.from("#work .works-title .child", {
        scrollTrigger: { trigger: "#work .works-title", start: "top 85%" },
        y: "100%",
        duration: 1.2,
        ease: "power4.out"
    });

    // Project images ka parallax (original mein Locomotive karta tha)
    document.querySelectorAll(".c-project").forEach(function (project) {
        var img = project.querySelector("img");
        gsap.fromTo(img,
            { yPercent: -6, scale: 1.15 },
            {
                yPercent: 6,
                scale: 1.15,
                ease: "none",
                scrollTrigger: { trigger: project, start: "top bottom", end: "bottom top", scrub: true }
            }
        );
    });

    var cards = document.querySelectorAll("#imgright .imgcntnr");

    if (window.innerWidth > 1000) {
        // Desktop
        gsap.from(cards[0], { scrollTrigger: { trigger: cards[0], scrub: true }, y: "-18%", rotation: -20 });
        gsap.from(cards[1], { scrollTrigger: { trigger: cards[1], scrub: true }, y: "-12%", rotation: -10 });
        gsap.from(cards[2], { scrollTrigger: { trigger: cards[2], scrub: true }, y: "-6%", rotation: -5 });
    } else {
        // Mobile / tablet
        gsap.from(cards[0], { scrollTrigger: { trigger: cards[0], end: "bottom 0", scrub: true }, y: "-35%" });
        gsap.from(cards[1], { scrollTrigger: { trigger: cards[1], end: "bottom 0", scrub: true }, y: "-22%" });
        gsap.from(cards[2], { scrollTrigger: { trigger: cards[2], end: "bottom 0", scrub: true }, y: "-10%" });
    }
}

// Services divider line: scroll par screen mein aate hi khulti hai
function initServicesLine() {
    var hr = document.querySelector("#work hr");
    if (!hr) return;

    new IntersectionObserver(function (entries, observer) {
        if (entries[0].isIntersecting) {
            hr.classList.add("is-inview");
            observer.disconnect();
        }
    }).observe(hr);
}

initServicesLine();
arrowLink();
revealTospan();
valueSetters();
loaderAnimation();
updateTime();


function initWorks() {
    var colors = ["#C1C6D7", "#FF99A8", "#DBCABD", "#FFBC99", "#E5B5B3"];
    var workBg = document.querySelector("#js-work-bg");
    var cursor = document.querySelector("#js-cursor");
    var work = document.querySelector("#work");
    if (!workBg || !cursor) return;

    var previews = cursor.querySelectorAll(":scope > div");

    var themePools = {};

    function loadThemePool(theme) {
        if (themePools[theme]) return themePools[theme];
        var page = 1 + Math.floor(Math.random() * 5);
        themePools[theme] = fetch("https://api.openverse.org/v1/images/?q=" + theme +
            "&page_size=20&page=" + page + "&filter_dead=true")
            .then(function (r) { return r.json(); })
            .then(function (data) {
                return (data.results || [])
                    .map(function (item) { return item.thumbnail || item.url; })
                    .filter(Boolean);
            })
            .catch(function () { return []; });
        return themePools[theme];
    }

    function refreshPreview(preview) {
        if (!preview) return;
        var theme = preview.getAttribute("data-theme");
        if (!theme) return;
        loadThemePool(theme).then(function (pool) {
            if (!pool.length) return;
            var imgs = preview.querySelectorAll("img");
            var shuffled = pool.slice().sort(function () { return Math.random() - 0.5; });
            imgs.forEach(function (img, k) {
                if (shuffled[k]) img.src = shuffled[k];
            });
        });
    }

    previews.forEach(function (preview) {
        var theme = preview.getAttribute("data-theme");
        if (theme) loadThemePool(theme);
    });

    document.querySelectorAll(".c-project").forEach(function (project, i) {
        var q = function (s) { return project.querySelector(s); };

        project.addEventListener("mouseenter", function () {
            // arrow animation
            gsap.timeline()
                .set(q(".ln1"), { drawSVG: "100%" })
                .set(q(".ln2"), { drawSVG: 0 })
                .set(q(".ah1"), { drawSVG: "100%" })
                .set(q(".ah2"), { drawSVG: 0 })
                .to(q(".ln1"), { drawSVG: "100% 100%", duration: 0.2 })
                .to(q(".ah1"), { drawSVG: "100% 100%", duration: 0.2 })
                .to(q(".ah2"), { drawSVG: "100%", duration: 0.4 })
                .to(q(".ln2"), { drawSVG: "100%", duration: 0.2 });

            // background colour
            workBg.classList.add("--transparent");
            workBg.style.background = colors[i];

            // preview dikhao
            refreshPreview(previews[i]);
            if (previews[i]) previews[i].classList.add("--visible");
        });

        project.addEventListener("mouseleave", function () {
            workBg.classList.remove("--transparent");
            if (previews[i]) previews[i].classList.remove("--visible");
        });
    });

    // preview mouse ke peeche chalta hai
    work.addEventListener("mousemove", function (e) {
        gsap.to(cursor, { x: e.clientX - 18, y: e.clientY - 10, duration: 0.5 });
    });
}

initWorks();


const cards = document.querySelectorAll("#imgright .imgcntnr");

cards.forEach((card, index) => {
    const random = Math.random().toString(36).substring(2);

    card.style.backgroundImage =
        `url(https://picsum.photos/600/900?random=${random})`;
});

// Socials + Contact dropdown: mobile par click se khule/band ho
document.querySelectorAll(".c-nav-social").forEach(function (menu) {
    var toggle = menu.querySelector(".c-nav-social__toggle");
    toggle.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelectorAll(".c-nav-social.open").forEach(function (other) {
            if (other !== menu) other.classList.remove("open");
        });
        menu.classList.toggle("open");
    });
});
document.addEventListener("click", function (e) {
    document.querySelectorAll(".c-nav-social.open").forEach(function (menu) {
        if (!menu.contains(e.target)) menu.classList.remove("open");
    });
});


// Welcome Popup Elements
const welcomePopup = document.getElementById("welcomePopup");
const closeWelcome = document.getElementById("closeWelcome");
const exploreBtn = document.getElementById("exploreBtn");

// Close button
closeWelcome.addEventListener("click", () => {
    welcomePopup.classList.remove("active");
});

// Get Started button
exploreBtn.addEventListener("click", () => {
    welcomePopup.classList.remove("active");
});

// ===== Journey list animation (asal website wali) =====
gsap.registerPlugin(ScrollTrigger);

gsap.from(".c-honors__list p > span", {
    scrollTrigger: {
        trigger: ".c-honors__list",
        start: "top 80%"
    },
    y: "100%",
    duration: 1.2,
    stagger: 0.1,
    ease: "power3.out"
});

gsap.from(".c-honors__list li a", {
    scrollTrigger: {
        trigger: ".c-honors__list",
        start: "top 80%"
    },
    x: "-90%",
    opacity: 0,
    duration: 1.2,
    stagger: 0.1,
    ease: "power3.out"
});

// Gola scroll ke saath (asal: scrub, y -70%)
gsap.from("#c-circle", {
    scrollTrigger: {
        trigger: "footer",
        start: "top bottom",
        end: "bottom bottom",
        scrub: true
    },
    y: "-70%",
    ease: "none"
});

// Title lines neeche se
gsap.from(".c-footer__title .line-child", {
    scrollTrigger: { trigger: ".c-footer", start: "top 75%" },
    y: "110%",
    duration: 1.2,
    stagger: 0.12,
    ease: "power3.out"
});

// Social links: sirf ek dafa animate
ScrollTrigger.create({
    trigger: ".c-footer__socials",
    start: "top 85%",
    once: true,
    onEnter: () => document.querySelector(".c-footer__socials > div:first-child").classList.add("is-inview")
});

// ===== Navbar sirf footer par safed =====
const navBar = document.querySelector("#nav");
const footerEl = document.querySelector("footer");

function checkNavColor() {
    if (!navBar || !footerEl) return;
    const footerTop = footerEl.getBoundingClientRect().top;
    navBar.classList.toggle("nav-light", footerTop <= 80);
}

window.addEventListener("scroll", checkNavColor, { passive: true });
checkNavColor();

// ===== Smooth scroll (asal website jaisa) =====
const lenis = new Lenis({
    duration: 1.2,
    smoothWheel: true
});

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

// ===== Custom scrollbar: asal website wala =====
(function () {
    const bar = document.getElementById("customScrollbar");
    const thumb = document.getElementById("customThumb");
    if (!bar || !thumb) return;

    let hideTimer;
    let dragging = false;
    let startY = 0;
    let startScroll = 0;

    function updateThumb() {
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - window.innerHeight;
        const ratio = window.innerHeight / doc.scrollHeight;
        const thumbHeight = Math.max(window.innerHeight * ratio, 40);
        const maxTop = window.innerHeight - thumbHeight - 4;
        const top = scrollable > 0 ? (window.scrollY / scrollable) * maxTop : 0;
        thumb.style.height = thumbHeight + "px";
        thumb.style.transform = "translateY(" + top + "px)";
    }

    function showBar() {
        document.body.classList.add("has-scroll-scrolling");
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            if (!dragging) document.body.classList.remove("has-scroll-scrolling");
        }, 800);
    }

    window.addEventListener("scroll", () => { updateThumb(); showBar(); }, { passive: true });
    window.addEventListener("resize", updateThumb);
    updateThumb();

    thumb.addEventListener("mousedown", (e) => {
        dragging = true;
        startY = e.clientY;
        startScroll = window.scrollY;
        document.body.classList.add("has-scroll-dragging");
        e.preventDefault();
    });

    window.addEventListener("mousemove", (e) => {
        if (!dragging) return;
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - window.innerHeight;
        const ratio = window.innerHeight / doc.scrollHeight;
        const thumbHeight = Math.max(window.innerHeight * ratio, 40);
        const maxTop = window.innerHeight - thumbHeight - 4;
        const delta = e.clientY - startY;
        window.scrollTo(0, startScroll + (delta / maxTop) * scrollable);
    });

    window.addEventListener("mouseup", () => {
        dragging = false;
        document.body.classList.remove("has-scroll-dragging");
        showBar();
    });
})();