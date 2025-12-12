// =================== VARIABLES ===================
let user = null;
let session = null;

// =================== MOSTRAR SECCION ===================
function mostrarSeccion(id) {
  document.querySelectorAll(".pantalla").forEach(s => s.classList.remove("activo"));
  document.getElementById(id).classList.add("activo");
}

// =================== BOTON INGRESAR ===================
document.getElementById("btnIngresar").onclick = () => {
  document.getElementById("btnIngresarContenedor").classList.add("oculto");
  mostrarSeccion("seccion-crear-cuenta");
};

// =================== CREAR CUENTA ===================
document.getElementById("btnVerRegPassword").onclick = () => {
  const p = document.getElementById("regPassword");
  p.type = p.type === "password" ? "text" : "password";
};

document.getElementById("btnCrearCuenta").onclick = () => {
  const correo = document.getElementById("regCorreo").value;
  const pass = document.getElementById("regPassword").value;
  if(correo && pass){
    user = {correo, password: pass};
    document.getElementById("regMsg").textContent = "Cuenta creada. Ahora haz login.";
    setTimeout(()=> mostrarSeccion("seccion-login"), 1000);
  } else {
    document.getElementById("regMsg").textContent = "Complete todos los campos";
  }
};

// =================== LOGIN ===================
document.getElementById("btnVerPassword").onclick = () => {
  const p = document.getElementById("loginPassword");
  p.type = p.type === "password" ? "text" : "password";
};

document.getElementById("btnEntrar").onclick = () => {
  const correo = document.getElementById("loginCorreo").value;
  const pass = document.getElementById("loginPassword").value;
  if(user && correo === user.correo && pass === user.password){
    session = {loggedIn:true};
    document.getElementById("navBar").classList.remove("oculto");
    mostrarSeccion("seccion-inicio");
  } else {
    document.getElementById("loginError").textContent = "Correo o contraseña incorrectos";
  }
};

// =================== NAVBAR ===================
document.querySelectorAll("nav button[data-seccion]").forEach(btn=>{
  btn.addEventListener("click",()=> mostrarSeccion(btn.dataset.seccion));
});

document.getElementById("btnLogout").onclick = () => {
  session = null;
  user = null;
  document.getElementById("navBar").classList.add("oculto");
  document.getElementById("btnIngresarContenedor").classList.remove("oculto");
  mostrarSeccion("seccion-crear-cuenta");
};

// =================== CATALOGO ===================
const catalogoItems = [
  { id:1, nombre:"Baño básico", precio:120, img:"img/bano.jpeg" },
  { id:2, nombre:"Corte de pelo", precio:150, img:"img/corte.jpeg" },
  { id:3, nombre:"Baño premium", precio:200, img:"img/premium.jpeg" },
  { id:4, nombre:"Juguete de goma", precio:80, img:"img/juguete.jpeg" },
  { id:5, nombre:"Croquetas 1kg", precio:90, img:"img/croquetas.jpeg" }
];

let carrito = [];
const catalogoDiv = document.getElementById("catalogo");

catalogoItems.forEach(item=>{
  const div = document.createElement("div");
  div.className = "item-catalogo";
  div.innerHTML = `<img src="${item.img}" alt="${item.nombre}"><p>${item.nombre}</p><p>Bs ${item.precio}</p><button data-id="${item.id}">Comprar</button>`;
  catalogoDiv.appendChild(div);
});

catalogoDiv.addEventListener("click", e=>{
  const btn = e.target.closest("button[data-id]");
  if(!btn) return;
  const p = catalogoItems.find(i=>i.id==btn.dataset.id);
  carrito.push(p);
  dibujarCarrito();
});

function dibujarCarrito(){
  const tbody = document.querySelector("#tablaCarrito tbody");
  tbody.innerHTML = "";
  let subtotal = 0;
  carrito.forEach((item,i)=>{
    subtotal+=item.precio;
    const tr = document.createElement("tr");
    tr.innerHTML=`<td>${item.nombre}</td><td>Bs ${item.precio}</td><td><button data-remove="${i}">Quitar</button></td>`;
    tbody.appendChild(tr);
  });
  document.getElementById("subtotal").textContent=subtotal.toFixed(2);
  document.getElementById("total").textContent=(subtotal*1.16).toFixed(2);
}

document.querySelector("#tablaCarrito tbody").addEventListener("click", e=>{
  const btn=e.target.closest("button[data-remove]");
  if(!btn) return;
  carrito.splice(btn.dataset.remove,1);
  dibujarCarrito();
});

document.getElementById("btnVaciarCarrito").onclick = ()=>{carrito=[]; dibujarCarrito();}
