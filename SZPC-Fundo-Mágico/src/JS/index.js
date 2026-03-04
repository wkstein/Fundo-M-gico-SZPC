document.addEventListener("DOMContentLoaded", function () {
    //OBJETIVO:
    // Enviar um texto de um formulário para uma API do n8n e exibir o resultado do código html, ccs e colocar a animação no fundo da tela do site.
    //PASSO A PASSO:
    //1. No JavaScript, pegar o evento de submit do formulário para evitar o recarregamento da página.
    const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description");
    const codigoHtml = document.getElementById("html-code");
    const codigoCss = document.getElementById("css-code");
    const secaoPreview = document.getElementById("preview-section");

    formulario.addEventListener("submit", async function (evento) {
        evento.preventDefault(); // Evita o recarregamento da página 

        //2. Obter o valor digitado pelo usuário no campo de texto.]
        const descricao = descricaoInput.value.trim(); // Remove espaços em branco extras
        if (!descricao) {
            return;
        }

        //3. Exibir um indicador de carregamento enquanto a requisição está sendo processada.
        mostrarCarregamento(true); // Chama a função para mostrar o indicador de carregamento

        //4. Fazer um requisição HTTP (POST) para a API do n8n, enviando o texto do formulário no corpo da requisição está sendo processada.
        try {
            const resposta = await fetch("https://psychoslender.app.n8n.cloud/webhook/24965790-1d72-4e57-9937-3584ab37f8a5", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ descricao: descricao })
            });
            const dados = await resposta.json();

            codigoHtml.textContent = dados.html || "";
            codigoCss.textContent = dados.css || "";

            secaoPreview.style.display = "block"; // Exibe a seção de preview
            secaoPreview.innerHTML = dados.html || "";
            secaoPreview.style.background = "none"; // Remove o background padrão da seção de preview

            let tagEstilo = document.getElementById("estilo-dinamico");
            if (tagEstilo) {
                tagEstilo.remove();
            }

            if (dados.css) {
                tagEstilo = document.createElement("style");
                tagEstilo.id = "estilo-dinamico";
                tagEstilo.textContent = dados.css;
                document.head.appendChild(tagEstilo);
            }

        } catch (error) {
            console.error("Erro ao enviar a requisição:", error);
            codigoHtml.textContent = "Não consegui gerar o HTML. Tente novamente.";
            codigoCss.textContent = "Não consegui gerar o CSS. Tente novamente.";
            secaoPreview.innerHTML = "";
        } finally {
            mostrarCarregamento(false); // Chama a função para ocultar o indicador de carregamento
        }
    });

    function mostrarCarregamento(estaCarregando) {
        const botaoEnviar = document.getElementById('generate-btn');
        if (estaCarregando) {
            botaoEnviar.textContent = "Carregando Background..."; // Altera o texto do botão para indicar que está carregando
        } else {
            botaoEnviar.textContent = "Gerar Background Mágico"; // Restaura o texto original do botão 
        }
    }


    //5. Receber a resposta da API do n8n ( esperando um JSON  com o código HTML/CSS do background).
    //6.  se a resposta for válida, exibir o código HTML/CSS retornado a tela:
    //   -Mostrar o HTML e CSS gerado em uma área de preview.
    //   -Inserir o CSS  retornado dinamicamente na página para aplicar o background.
    //7. Remover o indicador de carregamento após receber a resposta da API.
});