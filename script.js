
const usuarios = [
  { id: 1, nombre: "Carlos Pérez", email: "carlos@email.com" },
  { id: 2, nombre: "Ana Gómez", email: "ana@email.com" },
  { id: 3, nombre: "Luis Torres", email: "luis@email.com" },
  { id: 4, nombre: "Alejandro garces", email: "alejgar@email.com"},
  { id: 6, nombre: "Sofía Herrera", email: "sofia@email.com" },
  { id: 7, nombre: "Miguel Castro", email: "miguel@email.com" },
  { id: 8, nombre: "Valentina Ríos", email: "valentina@email.com" },
  { id: 9, nombre: "Andrés Molina", email: "andres@email.com" },
  { id: 10, nombre: "Camila Navarro", email: "camila@email.com" },
  { id: 11, nombre: "Diego Fernández", email: "diego@email.com" },
  { id: 12, nombre: "Paula Sánchez", email: "paula@email.com" },
  { id: 13, nombre: "Ricardo Vega", email: "ricardo@email.com" },
  { id: 14, nombre: "Laura Méndez", email: "laura@email.com" },
  { id: 15, nombre: "Fernando Ortiz", email: "fernando@email.com" }
];


function buscarUsuarioPorId(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const usuario = usuarios.find(user => user.id === id);

      if (usuario) {
        resolve(usuario);
      } else {
        reject("Usuario no encontrado");
      }
    }, 2000);
  });
}

const input = document.getElementById("userId");
const boton = document.getElementById("searchBtn");
const resultado = document.getElementById("result");
const spinner = document.getElementById("spinner");
const searchSection = document.getElementById("searchSection");

boton.addEventListener("click", () => {
  const id = parseInt(input.value);

  if (!id) {
    resultado.innerHTML = " Ingresa un ID válido";
    return;
  }

  
  resultado.innerHTML = "";
  searchSection.classList.add("hidden");   
  spinner.classList.remove("hidden");      

  buscarUsuarioPorId(id)
    .then(usuario => {
      resultado.innerHTML = `
        <strong>Usuario encontrado:</strong><br>
        Nombre: ${usuario.nombre}<br>
        Email: ${usuario.email}
      `;
    })
    .catch(error => {
      resultado.innerHTML = ` ${error}`;
    })
    .finally(() => {
      
      spinner.classList.add("hidden");         
      searchSection.classList.remove("hidden"); 
      input.value = "";
    });
});
