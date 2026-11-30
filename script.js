// var tl = gsap.timeline();

// tl.to("#fs", {
//     height: 0,
//     duration: 2,
//     ease: "expo.easeinOut"
// })
//     .to("#elem", {
//         height: "100%",
//         duration: 4,
//         delay: -1,
//         ease: "expo.easeinOut"
//     })
//     .to("#white", {
//         height: "100%",
//         duration: 2,
//         delay: -1.8,
//         ease: "expo.easeinOut"
//     })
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

revealTospan();

gsap.set("#home", { y: "100%" });

let tl = gsap.timeline();

tl.from(".child span", {
    x: 80,
    delay: .5,
    duration: 1.4,
    stagger: 0.2,
    ease: "power3.inOut",
})
tl.to(".parent .child", {
    y: "-100%",
    duration: 0.8,
    ease: "power4.inOut",
}, "+=0.5")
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
        duration: 1.5,
        delay: -.4,
        ease: Circ.easeinOut
    }, "-=0.6")
    .to("#home", {
        y: "0%",
        duration: 1,
        ease: "power1.inOut",
    }, "<")
    .set("body", {
        overflow: "auto,",
    })

function updateTime() {
    let now = new Date();
    let time = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
        timeZone: 'Asia/Karachi'
    });
    document.getElementById("live-time").innerText = `MY LOCAL TIME ${time}`;
}

setInterval(updateTime, 1000);
updateTime();

gsap.to(".arrow-icon", {
    y: 10,
    duration: 1,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});