document.addEventListener("DOMContentLoaded", () => {
  const formulario = document.querySelector("form");

  const inputDia = document.querySelector("#day");
  const inputMes = document.querySelector("#month");
  const inputAno = document.querySelector("#year");

  const resultadoAno = document.querySelector(".year");
  const resultadoMes = document.querySelector(".month");
  const resultadoDia = document.querySelector(".day");

  function mostrarErro(input, tipo) {
    const container = input.parentElement;
    const required = container.querySelector(".field-required");
    const valid = container.querySelector(".valid-info");
    const future = container.querySelector(".future-info");

    // Esconde todos (com verificação)
    if (required) required.classList.add("hide");
    if (valid) valid.classList.add("hide");
    if (future) future.classList.add("hide");

    // Mostra o erro correto
    if (tipo === "required") {
      if (required) required.classList.remove("hide");
    } else if (tipo === "future") {
      if (future) future.classList.remove("hide");
    } else {
      if (valid) valid.classList.remove("hide");
    }
  }

  function limparErros() {
    document
      .querySelectorAll(".field-required, .valid-info, .future-info")
      .forEach((span) => span.classList.add("hide"));
  }

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    limparErros();

    const dia = parseInt(inputDia.value);
    const mes = parseInt(inputMes.value);
    const ano = parseInt(inputAno.value);

    const hoje = new Date();
    const anoAtual = hoje.getFullYear();

    let temErro = false;

    if (!inputDia.value) {
      mostrarErro(inputDia, "required");
      temErro = true;
    } else if (dia < 1 || dia > 31) {
      mostrarErro(inputDia, "valid");
      temErro = true;
    }

    if (!inputMes.value) {
      mostrarErro(inputMes, "required");
      temErro = true;
    } else if (mes < 1 || mes > 12) {
      mostrarErro(inputMes, "valid");
      temErro = true;
    }

    if(ano === anoAtual && mes > hoje.getMonth()) {
      alert("O mês não pode ser maior que o atual.");
      return;
    }

    if (!inputAno.value) {
      mostrarErro(inputAno, "required");
      temErro = true;
    } else if (ano > anoAtual) {
      mostrarErro(inputAno, "valid");
      temErro = true;
    } else if (ano < 1900) {
      mostrarErro(inputAno, "future");
      temErro = true;
    }

    if (temErro) return;


    let anos = anoAtual - ano;
    let meses = hoje.getMonth() - (mes - 1);
    let dias = hoje.getDate() - dia;

    if (dias < 0) {
      meses--;
      dias += new Date(hoje.getFullYear(), hoje.getMonth(), 0).getDate();
    }

    if (meses < 0) {
      anos--;
      meses += 12;
    }

    resultadoAno.textContent = anos;
    resultadoMes.textContent = meses;
    resultadoDia.textContent = dias;
  });
});