document.getElementById('quizForm').addEventListener('submit', function (e) {
    e.preventDefault();

    let pontuacao = 0;

    // PERGUNTA 1 – RADIO
    let q1 = document.querySelector('input[name="q1"]:checked');
    if (!q1) return alert("Responda a pergunta 1");
    pontuacao += Number(q1.value);

    // PERGUNTA 2 – CHECKBOX
    let q2Marcados = document.querySelectorAll('input[name="q2"]:checked');
    if (q2Marcados.length === 0) return alert("Responda a pergunta 2");

    let somaQ2 = 0;
    q2Marcados.forEach(item => somaQ2 += Number(item.value));
    if (somaQ2 === 2) pontuacao += 1;

    // PERGUNTA 3 – SELECT
    let q3 = document.querySelector('select[name="q3"]').value;
    if (q3 === "") return alert("Responda a pergunta 3");
    if (q3 === "Dom Pedro I") pontuacao += 1;

    // PERGUNTA 4 – RADIO
    let q4 = document.querySelector('input[name="q4"]:checked');
    if (!q4) return alert("Responda a pergunta 4");
    pontuacao += Number(q4.value);

    // PERGUNTA 5 – SELECT
    let q5 = document.querySelector('select[name="q5"]').value;
    if (q5 === "") return alert("Responda a pergunta 5");
    pontuacao += Number(q5);

    // PERGUNTA 6 – SELECT
    let q6 = document.querySelector('select[name="q6"]').value;
    if (q6 === "") return alert("Responda a pergunta 6");
    pontuacao += Number(q6);

    // PERGUNTA 7 – CHECKBOX
    let q7Marcados = document.querySelectorAll('input[name="q7"]:checked');
    if (q7Marcados.length === 0) return alert("Responda a pergunta 7");

    let somaQ7 = 0;
    q7Marcados.forEach(item => somaQ7 += Number(item.value));
    if (somaQ7 === 2) pontuacao += 1;

    // PERGUNTA 8 – RADIO
    let q8 = document.querySelector('input[name="q8"]:checked');
    if (!q8) return alert("Responda a pergunta 8");
    pontuacao += Number(q8.value);

    // PERGUNTA 9 – SELECT
    let q9 = document.querySelector('select[name="q9"]').value;
    if (q9 === "") return alert("Responda a pergunta 9");
    pontuacao += Number(q9);

    // PERGUNTA 10 – SELECT
    let q10 = document.querySelector('select[name="q10"]').value;
    if (q10 === "") return alert("Responda a pergunta 10");
    pontuacao += Number(q10);

    // RESULTADO FINAL
    let caixa = document.getElementById("resultado");
    caixa.innerHTML = `
        <div class="card p-4 shadow border-start border-4 border-success">
            <h3>Resultado</h3>
            <p><strong>Pontuação:</strong> ${pontuacao}/10</p>
        </div>
    `;

    // LISTA DE CURIOSIDADES
    let curiosidades = [
        "A primeira capital do Brasil foi Salvador.",
        "O Brasil foi descoberto oficialmente em 1500.",
        "A independência aconteceu às margens do Rio Ipiranga.",
        "D. Pedro II assumiu o trono com apenas 5 anos.",
        "A escravidão durou mais de 300 anos no Brasil.",
        "O Rio de Janeiro já foi capital de Portugal.",
        "A maior batalha da Guerra do Paraguai foi Tuiuti.",
        "O carnaval brasileiro se popularizou no século XX.",
        "A Constituição de 1988 é a mais longa da história.",
        "A bandeira atual foi adotada em 1889."
    ];

    let botao = document.createElement("button");
    botao.classList.add("btn", "btn-success", "mt-3");
    botao.innerText = "Clique para curiosidade";

    botao.onclick = function () {
        let n = Math.floor(Math.random() * curiosidades.length);
        alert(curiosidades[n]);
    };

    caixa.appendChild(botao);
});
