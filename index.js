
// EJERCICIO 1: Lista de tareas

const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");
const taskError = document.getElementById("task-error");

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") {
    taskError.textContent = "La tarea no puede estar vacía.";
    return;
  }

  taskError.textContent = "";

  const li = document.createElement("li");
  li.textContent = text;

  // Marcar completada al hacer clic
  li.addEventListener("click", () => {
    li.style.textDecoration =
      li.style.textDecoration === "line-through" ? "none" : "line-through";
  });

  // Eliminar al hacer doble clic
  li.addEventListener("dblclick", () => {
    li.remove();
  });

  taskList.appendChild(li);
  taskInput.value = "";
}

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});


// EJERCICIO 2: Contador

const counterEl = document.getElementById("counter");
const incBtn = document.getElementById("increment");
const decBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

let counter = 0;

function updateCounter() {
  counterEl.textContent = counter;
  if (counter > 0) {
    counterEl.style.color = "green";
  } else if (counter < 0) {
    counterEl.style.color = "red";
  } else {
    counterEl.style.color = "black";
  }
}

incBtn.addEventListener("click", () => {
  counter++;
  updateCounter();
});

decBtn.addEventListener("click", () => {
  counter--;
  updateCounter();
});

resetBtn.addEventListener("click", () => {
  counter = 0;
  updateCounter();
});


// EJERCICIO 3: Catálogo dinámico

const productsContainer = document.getElementById("products");
const filterInput = document.getElementById("filter-input");
const cartCountEl = document.getElementById("cart-count");
const noMatchEl = document.getElementById("no-match");

let cartCount = 0;

const products = [
  { nombre: "Camiseta", precio: 20 },
  { nombre: "Gorra", precio: 15 },
  { nombre: "Zapatillas", precio: 60 },
  { nombre: "Mochila", precio: 40 },
  { nombre: "Reloj", precio: 80 },
  { nombre: "Auriculares", precio: 25 },
];

function renderProducts(list) {
  productsContainer.innerHTML = "";

  if (list.length === 0) {
    noMatchEl.style.display = "block";
    return;
  } else {
    noMatchEl.style.display = "none";
  }

  list.forEach((p) => {
    const div = document.createElement("div");
    div.textContent = `${p.nombre} - $${p.precio}`;

    const btn = document.createElement("button");
    btn.textContent = "Agregar al carrito";

    btn.addEventListener("click", () => {
      cartCount++;
      cartCountEl.textContent = cartCount;
    });

    div.appendChild(document.createElement("br"));
    div.appendChild(btn);
    productsContainer.appendChild(div);
    productsContainer.appendChild(document.createElement("hr"));
  });
}

filterInput.addEventListener("input", () => {
  const query = filterInput.value.toLowerCase();
  const filtered = products.filter((p) =>
    p.nombre.toLowerCase().includes(query)
  );
  renderProducts(filtered);
});


renderProducts(products);
