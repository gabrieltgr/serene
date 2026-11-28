
document.addEventListener("DOMContentLoaded", () => {

    // ANIMAÇÕES DE ENTRADA
    const elementos = document.querySelectorAll(
        ".colecao-header, .produto, .essencia-imagem, .essencia-conteudo, .sobre-conteudo, .sobre-imagem, .contato h2, .contato p, .contato-button"
    );

    elementos.forEach(elemento => {
        elemento.classList.add("revelar");
    });

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach(entrada => {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
                observador.unobserve(entrada.target);
            }

        });

    }, {
        threshold: 0.15
    });

    elementos.forEach(elemento => {
        observador.observe(elemento);
    });


    // BOTÃO VOLTAR AO TOPO
    const botaoTopo = document.getElementById("voltar-topo");

    if (botaoTopo) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 400) {
                botaoTopo.classList.add("visivel");
            } else {
                botaoTopo.classList.remove("visivel");
            }

        });

        botaoTopo.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

    }

});
