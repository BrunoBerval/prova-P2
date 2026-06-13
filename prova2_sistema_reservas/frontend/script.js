document.getElementById("formReserva")?.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nomeCliente = document.getElementById("nomeCliente").value;
    const contato = document.getElementById("contato").value;
    const numeroMesa = parseInt(document.getElementById("numeroMesa").value);
    const quantidadePessoas = parseInt(document.getElementById("quantidadePessoas").value);
    const dataReserva = document.getElementById("dataReserva").value;
    const observacoes = document.getElementById("observacoes").value;

    const mensagemStatus = document.getElementById("mensagemStatus");

    try {
        const response = await fetch("/reservas", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                nomeCliente,
                contato,
                numeroMesa,
                quantidadePessoas,
                dataReserva,
                observacoes
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.erro || "Erro ao processar reserva.");
        }

        if (mensagemStatus) {
            mensagemStatus.textContent = "Reserva realizada com sucesso para " + data.nomeCliente + "!";
            mensagemStatus.className = "mensagem-status sucesso";
            document.getElementById("formReserva").reset();
        }

    } catch (error) {
        if (mensagemStatus) {
            mensagemStatus.textContent = error.message;
            mensagemStatus.className = "mensagem-status erro";
        }
    }
});
