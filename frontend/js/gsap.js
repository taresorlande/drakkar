// Inicialização do Lenis (scroll suave)
const lenis = new Lenis({ autoRaf: true, duration: 2 });

// ScrollTrigger + animações de máscara
gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll('.conteudorevelar').forEach((section) => {
    const el1 = section.querySelector('.revelar1');
    const el2 = section.querySelector('.revelar2');
    const texts = section.querySelectorAll('.textotipo2');

    // Configurações iniciais do gradiente de texto
    gsap.set(texts, {
        "--grad-pos": "140vh",
        "--stop1": "0vh",
        "--stop2": "50vh",
        "--stop3": "90vh",
        "--stop4": "100vh"
    });

    // Linha do tempo principal
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "+=" + (window.innerHeight * 3),
            scrub: 3,
            pin: true
        }
    });

    tl.to(el1, {
        "--mask-pos-r1": "-150vh",
        "--mask-inner-r1": "0vh",
        "--mask-outer-r1": "150vh",
        scale: 0.8,
        ease: "none"
    }, 0)
        .set(el2, { visibility: "visible" }, 0.4)
        .set(el1, { visibility: "hidden" }, 0.5)
        .to(texts, {
            "--grad-pos": "-30vh",
            "--stop1": "0vh",
            "--stop2": "50vh",
            "--stop3": "90vh",
            "--stop4": "150vh",
            ease: "none"
        }, 0.4)
        .to(el2, {
            "--mask-pos-r2": "0vh",
            "--mask-inner-r2": "150vh",
            "--mask-outer-r2": "300vh",
            scale: 0.8,
            ease: "none"
        }, 0.4);
});

// Animações de revelação individual
gsap.utils.toArray('.revelarelemento').forEach(el => {
    gsap.to(el, {
        "--mask-pos-r2": "0vh",
        "--mask-inner-r2": "50vh",
        "--mask-outer-r2": "150vh",
        scrollTrigger: {
            trigger: el,
            start: "top 80%",
            end: "bottom 80%",
            scrub: 2,
            ease: "power3.out"
        }
    });
});

// Gradientes de texto paralelos
gsap.utils.toArray(".textotipo1").forEach(el => {
    gsap.set(el, {
        "--grad-pos": "140vh",
        "--stop1": "0vh",
        "--stop2": "50vh",
        "--stop3": "90vh",
        "--stop4": "100vh"
    });
    gsap.to(el, {
        "--grad-pos": "-30vh",
        "--stop1": "0vh",
        "--stop2": "50vh",
        "--stop3": "90vh",
        "--stop4": "150vh",
        ease: "none",
        scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "+=1500",
            scrub: true
        }
    });
});