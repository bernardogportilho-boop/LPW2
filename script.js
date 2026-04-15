const form = document.getElementById("formEndereco");
const cepInput = document.getElementById("cep");
const logradouroInput = document.getElementById("logradouro");
const numeroInput = document.getElementById("numero");
const ufInput = document.getElementById("uf");

// Máscara automática do CEP usando regex com grupos de captura
cepInput.addEventListener("input", (event) => {
  let valor = event.target.value.replace(/\D/g, ""); // remove tudo que não for número
  valor = valor.replace(/^(\d{5})(\d{1,3})$/, "$1-$2"); // grupos de captura
  event.target.value = valor;
});

// UF em maiúsculo automaticamente
ufInput.addEventListener("input", (event) => {
  let valor = event.target.value.toUpperCase().replace(/[^A-Z]/g, "");
  event.target.value = valor;
});

// Número permitindo apenas dígitos
numeroInput.addEventListener("input", (event) => {
  event.target.value = event.target.value.replace(/\D/g, "");
});

// Validação no envio
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const cep = cepInput.value.trim();
  const logradouro = logradouroInput.value.trim();
  const numero = numeroInput.value.trim();
  const uf = ufInput.value.trim();
  const complemento = document.getElementById("complemento").value.trim();

  const regexCep = /^\d{5}-\d{3}$/;
  const regexNumero = /^\d+$/;
  const regexUf = /^[A-Z]{2}$/;

  if (cep === "") {
    alert("O campo CEP é obrigatório.");
    cepInput.focus();
    return;
  }

  if (!regexCep.test(cep)) {
    alert("CEP inválido. Use o formato 00000-000.");
    cepInput.focus();
    return;
  }

  if (logradouro === "") {
    alert("O campo Logradouro é obrigatório.");
    logradouroInput.focus();
    return;
  }

  if (logradouro.length < 5) {
    alert("O logradouro deve ter no mínimo 5 caracteres.");
    logradouroInput.focus();
    return;
  }

  if (numero === "") {
    alert("O campo Número é obrigatório.");
    numeroInput.focus();
    return;
  }

  if (!regexNumero.test(numero)) {
    alert("O campo Número deve conter apenas dígitos.");
    numeroInput.focus();
    return;
  }

  if (uf === "") {
    alert("O campo UF é obrigatório.");
    ufInput.focus();
    return;
  }

  if (!regexUf.test(uf)) {
    alert("UF inválida. Digite exatamente 2 letras maiúsculas, como SP, RJ ou MG.");
    ufInput.focus();
    return;
  }

  alert("Endereço cadastrado com sucesso");
  form.reset();
});