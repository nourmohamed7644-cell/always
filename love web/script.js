// PASSWORD

function checkPassword() {

    const password = document.getElementById("password").value;

    if (password === "2912") {

        document.getElementById("password-screen").style.display = "none";

        document.getElementById("main-content").classList.remove("hidden");

        startReveal();

        startHearts();

    } else {

        document.getElementById("error-message").textContent =
            "Oops! Try again, my love ♡";

    }

}


// SCROLL REVEAL

function startReveal() {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    document.querySelectorAll(".reveal").forEach(element => {

        observer.observe(element);

    });

}


// WHY I LOVE YOU

const reasons = [

    "Because your smile can turn an ordinary day into a beautiful one. ♡",

    "Because you have a heart that means more to me than words can explain. ♡",

    "Because having you around makes everything feel a little better. ♡",

    "Because even the smallest things you do become my favorite memories. ♡"

];


function showReason(index) {

    const message = document.getElementById("reason-message");

    const text = document.getElementById("reason-text");

    const cards = document.querySelectorAll(".reason-card");

    cards.forEach(card => {

        card.classList.remove("active");

    });

    cards[index].classList.add("active");

    message.classList.remove("glowing");

    text.textContent = reasons[index];

    void message.offsetWidth;

    message.classList.add("glowing");

}


// ENVELOPE

function openEnvelope() {

    const envelope = document.getElementById("envelope");

    envelope.classList.toggle("opened");

}


// FLOATING HEARTS

function startHearts() {

    const container = document.getElementById("hearts");

    setInterval(() => {

        const heart = document.createElement("span");

        heart.classList.add("floating-heart");

        heart.innerHTML = "♡";

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize = (12 + Math.random() * 20) + "px";

        heart.style.animationDuration = (6 + Math.random() * 6) + "s";

        container.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 12000);

    }, 900);

}