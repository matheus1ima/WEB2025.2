const form = document.getElementById("form-aluno");
const nome = document.getElementById("nome");
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const tbody = document.getElementById("tbody");
const btnClear = document.getElementById("btn-clear");
const emptyRow = document.getElementById("empty-row");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const nomeAluno = nome.value.trim();
  const n1 = parseFloat(nota1.value.replace(",", "."));
  const n2 = parseFloat(nota2.value.replace(",", "."));

  if (!nomeAluno || isNaN(n1) || isNaN(n2)) {
    alert("Preencha todos os campos corretamente!");
    return;
  }

  const media = (n1 + n2) / 2;
  const situacao = media >= 7 ? "Aprovado" : "Reprovado";

  const tr = document.createElement("tr");
  tr.classList.add(media >= 7 ? "aprovado" : "reprovado");
  tr.innerHTML = `
    <td>${nomeAluno}</td>
    <td>${n1.toFixed(1)}</td>
    <td>${n2.toFixed(1)}</td>
    <td>${media.toFixed(1)}</td>
    <td>${situacao}</td>
  `;

  tbody.appendChild(tr);

  form.reset();
  atualizarTabela();
});

btnClear.addEventListener("click", function () {
  [...tbody.querySelectorAll("tr")].forEach(tr => {
    if (tr !== emptyRow) tr.remove();
  });
  atualizarTabela();
});

function atualizarTabela() {
  const temLinhas = tbody.querySelectorAll("tr").length > 1;
  emptyRow.style.display = temLinhas ? "none" : "";
}

atualizarTabela();
