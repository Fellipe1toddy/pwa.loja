let vendas = JSON.parse(localStorage.getItem("vendas")) || [];
let compras = JSON.parse(localStorage.getItem("compras")) || [];
let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

function mostrar(id) {
  document.querySelectorAll(".modulo").forEach(m => m.style.display = "none");
  document.getElementById(id).style.display = "block";
  atualizarResumo();
}

function registrarVenda() {
  let valor = Number(document.getElementById("vendaValor").value);
  vendas.push(valor);
  localStorage.setItem("vendas", JSON.stringify(vendas));
  alert("Venda registrada");
}

function registrarCompra() {
  let valor = Number(document.getElementById("compraValor").value);
  compras.push(valor);
  localStorage.setItem("compras", JSON.stringify(compras));
  alert("Compra registrada");
}

function addCliente() {
  let nome = document.getElementById("clienteNome").value;
  clientes.push(nome);
  localStorage.setItem("clientes", JSON.stringify(clientes));
  renderClientes();
}

function renderClientes() {
  let lista = document.getElementById("listaClientes");
  lista.innerHTML = "";
  clientes.forEach(c => {
    let li = document.createElement("li");
    li.textContent = c;
    lista.appendChild(li);
  });
}

function atualizarResumo() {
  let totalVendas = vendas.reduce((a, b) => a + b, 0);
  let totalCompras = compras.reduce((a, b) => a + b, 0);

  document.getElementById("resumo").innerText =
    `Vendas: R$ ${totalVendas} | Compras: R$ ${totalCompras} | Lucro: R$ ${totalVendas - totalCompras}`;
}

renderClientes();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('service-worker.js');
}