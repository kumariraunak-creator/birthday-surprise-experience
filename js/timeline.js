/* ==========================================
   TIMELINE SECTION - PREMIUM V2
   Author : Raunak
========================================== */

const timelineItems = document.querySelectorAll(".timeline-item");

// ==============================
// INITIAL STATE
// ==============================

timelineItems.forEach((item, index) => {

    item.style.opacity = "0";

    if (index % 2 === 0) {

        item.style.transform = "translateX(-100px)";

    } else {

        item.style.transform = "translateX(100px)";

    }

});

// ==============================
// INTERSECTION OBSERVER
// ==============================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const item = entry.target;

            item.style.transition =
                "all .9s cubic-bezier(.22,1,.36,1)";

            item.style.opacity = "1";

            item.style.transform = "translateX(0)";

            // Glow Animation

            const icon = item.querySelector("span");

            if (icon) {

                icon.animate(

                    [

                        {

                            transform: "scale(1)",

                            boxShadow:
                                "0 0 10px rgba(255,77,109,.4)"

                        },

                        {

                            transform: "scale(1.18)",

                            boxShadow:
                                "0 0 35px rgba(255,77,109,.9)"

                        },

                        {

                            transform: "scale(1)",

                            boxShadow:
                                "0 0 10px rgba(255,77,109,.4)"

                        }

                    ],

                    {

                        duration: 1500,

                        iterations: 1

                    }

                );

            }

            observer.unobserve(item);

        }

    });

}, {

    threshold: 0.25

});

// Observe all items

timelineItems.forEach(item => {

    observer.observe(item);

});

// ==============================
// CARD HOVER EFFECT
// ==============================

timelineItems.forEach(item => {

    item.addEventListener("mouseenter", () => {

        item.animate(

            [

                {

                    transform: "translateY(0px)"

                },

                {

                    transform: "translateY(-8px)"

                }

            ],

            {

                duration: 250,

                fill: "forwards"

            }

        );

    });

    item.addEventListener("mouseleave", () => {

        item.animate(

            [

                {

                    transform: "translateY(-8px)"

                },

                {

                    transform: "translateY(0px)"

                }

            ],

            {

                duration: 250,

                fill: "forwards"

            }

        );

    });

});

// ==============================
// CONSOLE
// ==============================

console.log("🕰️ Premium Timeline Loaded Successfully ❤️");