(() => {
    function solicitar(url, metodo, dados, aoConcluir, aoFalhar) {
        const requisicao = new XMLHttpRequest();
        requisicao.open(metodo, url, true);
        requisicao.setRequestHeader("X-Requested-With", "XMLHttpRequest");
        requisicao.onload = () => aoConcluir(requisicao);
        requisicao.onerror = aoFalhar;

        if (dados) {
            requisicao.send(dados);
        } else {
            requisicao.send();
        }
    }

    function mostrarResposta(requisicao, atualizarHistorico) {
        if (requisicao.status < 200 || requisicao.status >= 400) {
            window.alert(`Não foi possível carregar a página (erro ${requisicao.status}).`);
            return;
        }

        const documento = new DOMParser().parseFromString(requisicao.responseText, "text/html");
        const novoConteudo = documento.querySelector(".container");
        const conteudoAtual = document.querySelector(".container");

        if (!novoConteudo || !conteudoAtual) {
            const mensagem = documento.body.textContent.trim();
            window.alert(mensagem || "A resposta do servidor não contém uma página válida.");
            return;
        }

        conteudoAtual.innerHTML = novoConteudo.innerHTML;

        const urlFinal = requisicao.responseURL || window.location.href;
        if (atualizarHistorico) {
            history.pushState({}, "", urlFinal);
        } else if (new URL(urlFinal).href !== window.location.href) {
            history.replaceState({}, "", urlFinal);
        }
    }

    function carregarPagina(url, atualizarHistorico = true) {
        solicitar(
            url,
            "GET",
            null,
            (requisicao) => mostrarResposta(requisicao, atualizarHistorico),
            () => window.alert("Não foi possível conectar ao servidor.")
        );
    }

    document.addEventListener("click", (evento) => {
        const link = evento.target.closest("a[href]");
        if (!link || evento.defaultPrevented || evento.button !== 0 ||
            evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey ||
            (link.target && link.target !== "_self")) {
            return;
        }

        const url = new URL(link.href, window.location.href);
        if (url.origin !== window.location.origin ||
            !/\/view\/comidas\/(listar|inserir|alterar|excluir)\.php$/.test(url.pathname)) {
            return;
        }

        evento.preventDefault();
        evento.stopImmediatePropagation();

        if (/\/excluir\.php$/.test(url.pathname) && !window.confirm("Tem certeza?")) {
            return;
        }

        carregarPagina(url.href);
    }, true);

    document.addEventListener("submit", (evento) => {
        const formulario = evento.target;
        if (!(formulario instanceof HTMLFormElement) ||
            !document.querySelector(".container") ||
            !/\/view\/comidas\/(inserir|alterar)\.php$/.test(window.location.pathname)) {
            return;
        }

        evento.preventDefault();

        const destino = new URL(formulario.action || window.location.href, window.location.href);
        solicitar(
            destino.href,
            (formulario.method || "POST").toUpperCase(),
            new FormData(formulario),
            (requisicao) => mostrarResposta(requisicao, false),
            () => window.alert("Não foi possível enviar o formulário.")
        );
    });

    window.addEventListener("popstate", () => {
        carregarPagina(window.location.href, false);
    });
})();