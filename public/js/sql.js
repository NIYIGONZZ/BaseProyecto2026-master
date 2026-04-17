const API_ACADEMICO = "http://localhost:5000/api/academico";
const API_REPOSITORIO = "http://localhost:5000/api/repositorio";

document.getElementById("formteacher").addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    id_card: document.getElementById("id_card").value,
    email: document.getElementById("email").value,
    id_status: document.getElementById("id_status").value
  };

  const res = await fetch(`${API_ACADEMICO}/teacher`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const json = await res.json();
  alert(JSON.stringify(json));
});



document.getElementById("formThesis").addEventListener("submit", async (e) => {
  e.preventDefault();

  const authorsInput = document.getElementById("authors").value;

  const data = {
    title: document.getElementById("title").value,
    tutor_id_tutor: document.getElementById("tutor").value,
    authors: authorsInput ? authorsInput.split(",").map(a => parseInt(a)) : []
  };

  const res = await fetch(`${API_REPOSITORIO}/thesis`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const json = await res.json();
  alert(JSON.stringify(json));
});


async function consultarEstado() {
  const id = document.getElementById("tesisId").value;

  const res = await fetch(`${API_REPOSITORIO}/thsis/${id}/status`);
  const data = await res.json();

  const lista = document.getElementById("resultado");
  lista.innerHTML = "";

  data.forEach(e => {
    const li = document.createElement("li");
    li.textContent = `${e.description} - ${e.date} - ${e.comment}`;
    lista.appendChild(li);
  });
}