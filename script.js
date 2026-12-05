document.addEventListener('DOMContentLoaded', function () {
    const componentsGrid = document.getElementById('componentsGrid');
    const addComponentForm = document.getElementById('addComponentForm');
    const editComponentForm = document.getElementById('editComponentForm');
    const searchInput = document.getElementById('searchInput');
    const clearAllBtn = document.getElementById('clearAllBtn');
    const addModal = new bootstrap.Modal(document.getElementById('addComponentModal'));
    const editModal = new bootstrap.Modal(document.getElementById('editComponentModal'));
    const deleteModal = new bootstrap.Modal(document.getElementById('deleteConfirmModal'));

    let components = JSON.parse(localStorage.getItem('components')) || [];
    let currentEditId = null;
    let currentDeleteId = null;

    renderComponents();

    addComponentForm.addEventListener('submit', handleAddComponent);
    clearAllBtn.addEventListener('click', handleClearAll);
    searchInput.addEventListener('input', handleSearch);
    document.getElementById('confirmDeleteBtn').addEventListener('click', handleDelete);
    editComponentForm.addEventListener('submit', handleUpdateComponent);

    function renderComponents(filteredComponents = null) {
        const componentsToRender = filteredComponents || components;

        if (componentsToRender.length === 0) {
            componentsGrid.innerHTML = `
                <div class="no-components">
                    <div class="component-card">
                        <div class="card-body text-center py-5">
                            <h4 class="text-muted">Aucun composant trouvé</h4>
                            <p class="text-muted">Ajoutez votre premier composant avec le bouton ci-dessus</p>
                        </div>
                    </div>
                </div>
            `;
            return;
        }

        componentsGrid.innerHTML = componentsToRender.map(component => `
            <div class="component-card" data-id="${component.id}">
                <span class="badge category-badge">${component.type}</span>
                <div class="card-body">
                    <h5 class="card-title">${component.name}</h5>
                    <p class="card-text">
                        <strong>Marque :</strong> ${component.brand}<br>
                        <strong>Spécifications :</strong> ${component.specs}<br>
                        <strong>Prix :</strong> $${component.price}<br>
                        <strong>Stock :</strong> ${component.stock}
                    </p>
                </div>
                <div class="card-footer bg-transparent d-flex justify-content-between border-0">
                    <button class="btn btn-sm btn-outline-warning edit-btn">Modifier</button>
                    <button class="btn btn-sm btn-outline-danger delete-btn">Supprimer</button>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', handleEditClick);
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', handleDeleteClick);
        });
    }

    function handleAddComponent(e) {
        e.preventDefault();

        const newComponent = {
            id: Date.now().toString(),
            type: document.getElementById('componentType').value,
            name: document.getElementById('componentName').value,
            brand: document.getElementById('componentBrand').value,
            specs: document.getElementById('componentSpecs').value,
            price: parseFloat(document.getElementById('componentPrice').value).toFixed(2),
            stock: parseInt(document.getElementById('componentStock').value)
        };

        components.push(newComponent);
        saveToLocalStorage();
        renderComponents();
        addModal.hide();
        addComponentForm.reset();
    }

    function handleEditClick(e) {
        const componentCard = e.target.closest('.component-card');
        currentEditId = componentCard.dataset.id;
        const component = components.find(c => c.id === currentEditId);

        document.getElementById('editComponentType').value = component.type;
        document.getElementById('editComponentName').value = component.name;
        document.getElementById('editComponentBrand').value = component.brand;
        document.getElementById('editComponentSpecs').value = component.specs;
        document.getElementById('editComponentPrice').value = component.price;
        document.getElementById('editComponentStock').value = component.stock;

        editModal.show();
    }

    function handleUpdateComponent(e) {
        e.preventDefault();

        const updatedComponent = {
            id: currentEditId,
            type: document.getElementById('editComponentType').value,
            name: document.getElementById('editComponentName').value,
            brand: document.getElementById('editComponentBrand').value,
            specs: document.getElementById('editComponentSpecs').value,
            price: parseFloat(document.getElementById('editComponentPrice').value).toFixed(2),
            stock: parseInt(document.getElementById('editComponentStock').value)
        };

        const index = components.findIndex(c => c.id === currentEditId);
        components[index] = updatedComponent;
        saveToLocalStorage();
        renderComponents();
        editModal.hide();
    }

    function handleDeleteClick(e) {
        const componentCard = e.target.closest('.component-card');
        currentDeleteId = componentCard.dataset.id;
        const component = components.find(c => c.id === currentDeleteId);

        document.getElementById('componentToDelete').textContent = `${component.name} (${component.type})`;
        deleteModal.show();
    }

    function handleDelete() {
        components = components.filter(c => c.id !== currentDeleteId);
        saveToLocalStorage();
        renderComponents();
        deleteModal.hide();
        currentDeleteId = null;
    }

    function handleClearAll() {
        if (confirm('Voulez-vous vraiment supprimer TOUS les composants ?')) {
            components = [];
            saveToLocalStorage();
            renderComponents();
        }
    }

    function handleSearch() {
        const searchTerm = searchInput.value.toLowerCase();

        if (!searchTerm) {
            renderComponents();
            return;
        }

        const filtered = components.filter(component =>
            component.name.toLowerCase().includes(searchTerm) ||
            component.brand.toLowerCase().includes(searchTerm) ||
            component.type.toLowerCase().includes(searchTerm) ||
            component.specs.toLowerCase().includes(searchTerm)
        );

        renderComponents(filtered);
    }

    function saveToLocalStorage() {
        localStorage.setItem('components', JSON.stringify(components));
    }
});