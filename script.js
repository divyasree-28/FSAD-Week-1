function deleteRow(btn) {
    const row = btn.parentNode.parentNode;
    row.parentNode.removeChild(row);
}

function updateRow(btn) {
    const row = btn.parentNode.parentNode;
    const nameCell = row.cells[1];
    const costCell = row.cells[2];

    const newName = prompt("Enter new product name:", nameCell.textContent);
    const newCost = prompt("Enter new product cost:", costCell.textContent);

    if (newName !== null && newName !== "") {
        nameCell.textContent = newName;
    }
    if (newCost !== null && newCost !== "") {
        costCell.textContent = newCost;
    }
}
