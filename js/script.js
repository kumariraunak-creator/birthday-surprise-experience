/* ==========================================
   Birthday Surprise Website
   Main Script
   Author : Raunak
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    console.log("🎂 Birthday Surprise Website Loaded Successfully");

    /* ===============================
       AOS Animation
    =============================== */

    if (typeof AOS !== "undefined") {

        AOS.init({

            duration: 1000,
            once: true,
            offset: 100

        });

    }

    /* ===============================
       Smooth Scroll
    =============================== */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {

                e.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth"

                });

            }

        });

    });

    /* ===============================
       Scroll Reveal
    =============================== */

    const revealElements = document.querySelectorAll(

        ".section-title, .section-subtitle, .photo-card, .timeline-item, .gift-box, .final-card"

    );

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

            }

        });

    }, {

        threshold: 0.15

    });

    revealElements.forEach(item => {

        item.style.opacity = "0";
        item.style.transform = "translateY(60px)";
        item.style.transition = "all .8s ease";

        observer.observe(item);

    });

    /* ===============================
       Mouse Hearts
    =============================== */

    document.addEventListener("mousemove", (e) => {

        if (Math.random() > 0.95) {

            const heart = document.createElement("div");

            heart.innerHTML = "❤️";

            heart.style.position = "fixed";
            heart.style.left = e.clientX + "px";
            heart.style.top = e.clientY + "px";
            heart.style.fontSize = "18px";
            heart.style.pointerEvents = "none";
            heart.style.zIndex = "9999";
            heart.style.opacity = ".8";

            document.body.appendChild(heart);

            heart.animate([

                {

                    transform: "translateY(0) scale(1)",
                    opacity: 1

                },

                {

                    transform: "translateY(-80px) scale(2)",
                    opacity: 0

                }

            ], {

                duration: 1200,
                easing: "ease-out"

            });

            setTimeout(() => {

                heart.remove();

            }, 1200);

        }

    });

    /* ===============================
       Scroll Icon
    =============================== */

    const scrollIcon = document.querySelector(".scroll");

    window.addEventListener("scroll", () => {

        if (!scrollIcon) return;

        if (window.scrollY > 300) {

            scrollIcon.style.opacity = ".3";

        } else {

            scrollIcon.style.opacity = "1";

        }

    });

    /* ===============================
       Back To Top
    =============================== */

    const topBtn = document.createElement("button");

    topBtn.innerHTML = "⬆";

    topBtn.id = "topBtn";

    document.body.appendChild(topBtn);

    Object.assign(topBtn.style, {

        position: "fixed",
        right: "25px",
        bottom: "25px",
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        border: "none",
        background: "#ff4d6d",
        color: "#fff",
        fontSize: "22px",
        cursor: "pointer",
        display: "none",
        zIndex: "9999",
        boxShadow: "0 0 20px rgba(255,77,109,.5)"

    });

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            topBtn.style.display = "block";

        } else {

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

    console.log("❤️ Main Script Initialized Successfully");

});