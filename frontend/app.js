const API_URL = 'http://127.0.0.1:8000/api/livres';

const form = document.getElementById('livre-form');
const tbody = document.getElementById('livres-tbody');
const alertBox = document.getElementById('alert-box');
const formTitle = document.getElementById('form-title');
const cancelBtn = document.getElementById('cancel-btn');

// Afficher un message Bootstrap (succès ou erreur)
function showAlert(message, type = 'success') {
    alertBox.innerHTML = `
        <div class="alert alert-${type} alert-dismissible fade show" role="alert">
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;
}

// Charger et afficher tous les livres
async function fetchLivres() {
    try {
        const response = await fetch(API_URL, {
            headers: { 'Accept': 'application/json' }
        });
        const result = await response.json();
        const livres = result.data || result;

        tbody.innerHTML = '';
        livres.forEach(livre => {
            tbody.innerHTML += `
                <tr>
                    <td>${livre.id}</td>
                    <td>${livre.titre}</td>
                    <td>${livre.auteur}</td>
                    <td>${livre.prix.toFixed(2)} DH</td>
                    <td>${livre.quantite}</td>
                    <td>
                        <button class="btn btn-sm btn-warning" onclick="editLivre(${livre.id})">Modifier</button>
                        <button class="btn btn-sm btn-danger" onclick="deleteLivre(${livre.id})">Supprimer</button>
                    </td>
                </tr>`;
        });
    } catch (error) {
        showAlert('Impossible de contacter l\'API Laravel.', 'danger');
    }
}

// Soumission du formulaire (Création ou Modification)
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const id = document.getElementById('livre-id').value;
    const payload = {
        titre: document.getElementById('titre').value,
        auteur: document.getElementById('auteur').value,
        prix: parseFloat(document.getElementById('prix').value),
        quantite: parseInt(document.getElementById('quantite').value, 10)
    };

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? 'PUT' : 'POST';

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok) {
            const errors = data.errors ? Object.values(data.errors).flat().join('<br>') : data.message;
            showAlert(errors, 'danger');
            return;
        }

        showAlert(id ? 'Livre modifié avec succès !' : 'Livre ajouté avec succès !', 'success');
        resetForm();
        fetchLivres();
    } catch (error) {
        showAlert('Erreur réseau lors de l\'enregistrement.', 'danger');
    }
});

// Pré-remplir le formulaire pour modification
async function editLivre(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        headers: { 'Accept': 'application/json' }
    });
    const result = await response.json();
    const livre = result.data || result;

    document.getElementById('livre-id').value = livre.id;
    document.getElementById('titre').value = livre.titre;
    document.getElementById('auteur').value = livre.auteur;
    document.getElementById('prix').value = livre.prix;
    document.getElementById('quantite').value = livre.quantite;

    formTitle.textContent = `Modifier le livre #${livre.id}`;
    cancelBtn.classList.remove('d-none');
}

// Supprimer un livre avec confirmation
async function deleteLivre(id) {
    if (!confirm('Voulez-vous vraiment supprimer ce livre ?')) return;

    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
        showAlert('Livre supprimé avec succès.', 'success');
        fetchLivres();
    } else {
        showAlert('Erreur lors de la suppression.', 'danger');
    }
}

function resetForm() {
    form.reset();
    document.getElementById('livre-id').value = '';
    formTitle.textContent = 'Ajouter un livre';
    cancelBtn.classList.add('d-none');
}

cancelBtn.addEventListener('click', resetForm);

// Chargement initial
fetchLivres();