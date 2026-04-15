let stages = JSON.parse(localStorage.getItem("stages")) || [];
let editIndex = -1;

const form = document.getElementById("stageForm");
const tableBody = document.getElementById("tableBody");
const searchInput = document.getElementById("search");

function saveData() {
    localStorage.setItem("stages", JSON.stringify(stages));
}

function afficherStages(data = stages) {
    tableBody.innerHTML = "";

    data.forEach((stage, index) => {
        tableBody.innerHTML += `
            <tr>
                <td>${stage.nom}</td>
                <td>${stage.filiere}</td>
                <td>${stage.entreprise}</td>
                <td>${stage.date}</td>
                <td>${stage.date_fin || ""}</td>
                <td>${stage.statut}</td>
                <td>
                    <button class="btn-edit" onclick="editStage(${index})">Modifier</button>
                    <button class="btn-delete" onclick="deleteStage(${index})">Supprimer</button>
                </td>
            </tr>
        `;
    });

    document.getElementById("total").innerText = data.length;
}

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let nom = document.getElementById("nom").value;
    let filiere = document.getElementById("filiere").value;
    let entreprise = document.getElementById("entreprise").value;
    let date = document.getElementById("date").value;
    let date_fin = document.getElementById("date_fin").value;
    let statut = document.getElementById("statut").value;

    if (!nom || !filiere || !entreprise || !date || !date_fin) {
        alert("Veuillez remplir tous les champs !");
        return;
    }

    let stage = { nom, filiere, entreprise, date, date_fin, statut };

    if (editIndex === -1) {
        stages.push(stage);
    } else {
        stages[editIndex] = stage;
        editIndex = -1;
    }

    saveData();
    afficherStages();
    form.reset();
});

function deleteStage(index) {
    if (confirm("Supprimer ce stage ?")) {
        stages.splice(index, 1);
        saveData();
        afficherStages();
    }
}

function editStage(index) {
    let stage = stages[index];

    document.getElementById("nom").value = stage.nom;
    document.getElementById("filiere").value = stage.filiere;
    document.getElementById("entreprise").value = stage.entreprise;
    document.getElementById("date").value = stage.date;
    document.getElementById("date_fin").value = stage.date_fin || "";
    document.getElementById("statut").value = stage.statut;

    editIndex = index;
}

searchInput.addEventListener("input", function() {
    let value = this.value.toLowerCase();

    let filtered = stages.filter(s =>
        s.nom.toLowerCase().includes(value) ||
        s.filiere.toLowerCase().includes(value) ||
        s.entreprise.toLowerCase().includes(value)
    );

    afficherStages(filtered);
});

afficherStages();