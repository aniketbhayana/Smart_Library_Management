document.getElementById("bookForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let id = document.getElementById("bookId").value.trim();
    let title = document.getElementById("title").value.trim();
    let author = document.getElementById("author").value.trim();
    let year = document.getElementById("year").value.trim();

    // Validation
    if (id === "" || title === "" || author === "" || year === "") {
        alert("All fields are required!");
        return;
    }

    if (isNaN(year) || year.length !== 4) {
        alert("Enter a valid year!");
        return;
    }

    addBookToTable(id, title, author, year);
    document.getElementById("bookForm").reset();
});

function addBookToTable(id, title, author, year) {
    let table = document.getElementById("bookTable").getElementsByTagName('tbody')[0];
    let row = table.insertRow();

    row.insertCell(0).innerHTML = id;
    row.insertCell(1).innerHTML = title;
    row.insertCell(2).innerHTML = author;
    row.insertCell(3).innerHTML = year;

    let deleteCell = row.insertCell(4);
    deleteCell.innerHTML = "<button onclick='deleteBook(this)'>Delete</button>";
}

function deleteBook(button) {
    let row = button.parentNode.parentNode;
    row.parentNode.removeChild(row);
}

function searchBook() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let table = document.getElementById("bookTable");
    let rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {
        let id = rows[i].cells[0].innerText.toLowerCase();
        if (id.includes(input)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}