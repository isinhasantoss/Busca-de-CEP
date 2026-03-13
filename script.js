async function buscarCEP() {
    const uf = document.getElementById('uf').value.trim();
    const cidade = document.getElementById('cidade').value.trim();
    const logradouro = document.getElementById('logradouro').value.trim();
    const resultadoDiv = document.getElementById('resultado');

    // Validação básica
    if (uf.length !== 2 || cidade.length < 3 || logradouro.length < 3) {
        alert("Por favor, preencha todos os campos corretamente (mínimo 3 letras para rua e cidade).");
        return;
    }

    resultadoDiv.innerHTML = "<p>Buscando...</p>";

    try {
        const response = await fetch(`https://viacep.com.br/ws/${uf}/${cidade}/${logradouro}/json/`);
        const dados = await response.json();

        if (dados.length === 0) {
            resultadoDiv.innerHTML = "<p>Nenhum CEP encontrado para este endereço.</p>";
            return;
        }

        resultadoDiv.innerHTML = ""; // Limpa o "Buscando..."

        // A API retorna uma lista, então vamos iterar sobre ela
        dados.forEach(item => {
            resultadoDiv.innerHTML += `
                <div class="item-cep">
                    <strong>CEP: ${item.cep}</strong><br>
                    ${item.logradouro} - ${item.bairro}<br>
                    ${item.localidade}/${item.uf}
                </div>
            `;
        });

    } catch (error) {
        resultadoDiv.innerHTML = "<p>Erro ao buscar os dados. Tente novamente.</p>";
        console.error("Erro:", error);
    }
}