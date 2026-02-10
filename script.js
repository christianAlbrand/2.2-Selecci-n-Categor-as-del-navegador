let productos = {
    electronica: {
        p1: { nombre: "Laptop", precio: 15000, stock: 5 },
        p2: { nombre: "Mouse", precio: 300, stock: 20 },
        p3: { nombre: "Teclado", precio: 700, stock: 10 },
        p4: { nombre: "PC Gamer", precio: 25000, stock: 5}
    },
    ropa: {
        p1: { nombre: "Camisa", precio: 400, stock: 15 },
        p2: { nombre: "Pantalón", precio: 800, stock: 8 },
        p3: { nombre: "Chaqueta", precio: 1200, stock: 4 }
    },
    alimentos: {
        p1: { nombre: "Arroz", precio: 40, stock: 50 },
        p2: { nombre: "Leche", precio: 25, stock: 30 },
        p3: { nombre: "Pan", precio: 20, stock: 25 }
    }
};

for (let categoria in productos) {
    console.log("Categoría:", categoria);
    for (let prod in productos[categoria]) {
        console.log(productos[categoria][prod]);
    }
}

const selectCategorias = document.getElementById("categorias");
const listaProductos = document.getElementById("lista-productos");
const btnExportar = document.getElementById("exportar");
const inputImportar = document.getElementById("importar");

function cargarCategorias() {
    selectCategorias.innerHTML = "";
    for (let categoria in productos) {
        let option = document.createElement("option");
        option.value = categoria;
        option.textContent = categoria;
        selectCategorias.appendChild(option);
    }
    mostrarProductos();
}

function mostrarProductos() {
    listaProductos.innerHTML = "";
    let categoriaSeleccionada = selectCategorias.value;

    for (let prod in productos[categoriaSeleccionada]) {
        let item = productos[categoriaSeleccionada][prod];
        let li = document.createElement("li");
        li.textContent = `${item.nombre} - $${item.precio} (Stock: ${item.stock})`;
        listaProductos.appendChild(li);
    }
}

selectCategorias.addEventListener("change", mostrarProductos);

btnExportar.addEventListener("click", () => {
    const data = JSON.stringify(productos, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "productos.json";
    a.click();

    URL.revokeObjectURL(url);
});

inputImportar.addEventListener("change", (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const reader = new FileReader();
    reader.onload = () => {
        productos = JSON.parse(reader.result);
        cargarCategorias();
    };
    reader.readAsText(archivo);
});

cargarCategorias();
