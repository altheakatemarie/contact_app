const form = document.getElementById("contactForm");
const contactTable = document.getElementById("contactTable");
const submitBtn = document.getElementById("submitBtn");
const searchInput = document.getElementById("searchInput");
const contactCount = document.getElementById("contactCount");

let contactsData = [];

function loadContacts() {
    fetch("api/read.php")
        .then(response => response.json())
        .then(data => {
            contactsData = data;
            displayContacts(contactsData);
        });
}

function displayContacts(contacts) {
    contactTable.innerHTML = "";
    contactCount.innerText = `Total Contacts: ${contactsData.length}`;

    if (contacts.length === 0) {
        contactTable.innerHTML = `
            <tr>
                <td colspan="5" class="empty">No contacts found. Add your first contact.</td>
            </tr>
        `;
        return;
    }

    contacts.forEach(contact => {
        contactTable.innerHTML += `
            <tr>
                <td>${contact.name}</td>
                <td>${contact.phone}</td>
                <td>${contact.email}</td>
                <td>${contact.address}</td>
                <td>
                    <button class="edit" onclick="editContact(${contact.id}, '${contact.name}', '${contact.phone}', '${contact.email}', '${contact.address}')">Edit</button>
                    <button class="delete" onclick="deleteContact(${contact.id})">Delete</button>
                </td>
            </tr>
        `;
    });
}

searchInput.addEventListener("keyup", function() {
    let keyword = searchInput.value.toLowerCase();

    let filteredContacts = contactsData.filter(contact =>
        contact.name.toLowerCase().includes(keyword) ||
        contact.phone.toLowerCase().includes(keyword) ||
        contact.email.toLowerCase().includes(keyword)
    );

    displayContacts(filteredContacts);
});

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let id = document.getElementById("id").value;

    let formData = new FormData();
    formData.append("id", id);
    formData.append("name", document.getElementById("name").value);
    formData.append("phone", document.getElementById("phone").value);
    formData.append("email", document.getElementById("email").value);
    formData.append("address", document.getElementById("address").value);

    let url = id ? "api/update.php" : "api/create.php";

    fetch(url, {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);

        form.reset();
        document.getElementById("id").value = "";
        submitBtn.innerText = "Add Contact";

        loadContacts();
    });
});

function editContact(id, name, phone, email, address) {
    document.getElementById("id").value = id;
    document.getElementById("name").value = name;
    document.getElementById("phone").value = phone;
    document.getElementById("email").value = email;
    document.getElementById("address").value = address;

    submitBtn.innerText = "Update Contact";
}

function deleteContact(id) {
    if (confirm("Are you sure you want to delete this contact?")) {
        let formData = new FormData();
        formData.append("id", id);

        fetch("api/delete.php", {
            method: "POST",
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
            loadContacts();
        });
    }
}

loadContacts();