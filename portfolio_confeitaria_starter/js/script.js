/* =========================================================
   DOCE ENCANTO — SCRIPT
========================================================= */


/* =========================================================
   NAVEGAÇÃO SUAVE
========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const destino = document.querySelector(
            this.getAttribute("href")
        );

        if (destino) {

            event.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});


/* =========================================================
   HEADER AO ROLAR
========================================================= */

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.boxShadow =
            "0 8px 30px rgba(180, 90, 120, 0.08)";

    } else {

        header.style.boxShadow = "none";

    }

});


/* =========================================================
   CORAÇÕES DOS PRODUTOS
========================================================= */

const hearts = document.querySelectorAll(".heart");

hearts.forEach(heart => {

    heart.addEventListener("click", () => {

        if (heart.classList.contains("liked")) {

            heart.classList.remove("liked");

            heart.textContent = "♡";

            heart.style.background = "rgba(255,255,255,.9)";

        } else {

            heart.classList.add("liked");

            heart.textContent = "♥";

            heart.style.background = "#ffe4ec";

            heart.animate(
                [
                    {
                        transform: "scale(1)"
                    },
                    {
                        transform: "scale(1.3)"
                    },
                    {
                        transform: "scale(1)"
                    }
                ],
                {
                    duration: 350,
                    easing: "ease-out"
                }
            );

        }

    });

});


/* =========================================================
   ANIMAÇÃO DOS ELEMENTOS AO APARECEREM
========================================================= */

const elementosAnimados = document.querySelectorAll(
    ".benefit, .product-card, .testimonial, .about-image, .about-content"
);

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


elementosAnimados.forEach(elemento => {

    elemento.classList.add("reveal");

    observer.observe(elemento);

});


/* =========================================================
   BOTÕES DE ENCOMENDA
========================================================= */

const botoesEncomenda = document.querySelectorAll(
    ".white-button, .secondary"
);

botoesEncomenda.forEach(botao => {

    botao.addEventListener("click", function () {

        const destino = document.querySelector("#contato");

        if (destino) {

            destino.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================================
   BOTÃO "FALE CONOSCO"
========================================================= */

const botoesContato = document.querySelectorAll(
    ".header-button, .whatsapp"
);

botoesContato.forEach(botao => {

    botao.addEventListener("click", function (event) {

        const contato = document.querySelector("#contato");

        if (contato) {

            event.preventDefault();

            contato.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


/* =========================================================
   EFEITO PARALLAX LEVE NA IMAGEM DO HERO
========================================================= */

const heroImage = document.querySelector(
    ".hero-image img"
);

window.addEventListener("scroll", () => {

    if (!heroImage) return;

    const scroll = window.scrollY;

    if (scroll < 800) {

        heroImage.style.transform =
            `translateY(${scroll * 0.025}px)`;

    }

});


/* =========================================================
   EFEITO NOS BOTÕES
========================================================= */

const botoes = document.querySelectorAll(
    ".button, .header-button, .menu-link"
);

botoes.forEach(botao => {

    botao.addEventListener("mouseenter", () => {

        botao.style.transition =
            "transform .25s ease";

    });

});


/* =========================================================
   PEQUENA ANIMAÇÃO NOS ELEMENTOS DECORATIVOS
========================================================= */

const decoracoes = document.querySelectorAll(
    ".floating-decoration"
);

decoracoes.forEach((decoracao, index) => {

    decoracao.style.animationDelay =
        `${index * 0.7}s`;

});


/* =========================================================
   EFEITO DE DIGITAÇÃO NA FRASE DO CTA
========================================================= */

const frase = document.querySelector(
    ".cta h2"
);

if (frase) {

    frase.addEventListener("mouseenter", () => {

        frase.animate(
            [
                {
                    transform: "translateY(0)"
                },
                {
                    transform: "translateY(-4px)"
                },
                {
                    transform: "translateY(0)"
                }
            ],
            {
                duration: 500,
                easing: "ease-out"
            }
        );

    });

}


/* =========================================================
   ANIMAÇÃO INICIAL
========================================================= */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});


/* =========================================================
   MENSAGEM DE BOAS-VINDAS NO CONSOLE
========================================================= */

console.log(
    "🧁 Bem-vinda à Doce Encanto! ♡"
);

console.log(
    "✨ Site criado com carinho."
);