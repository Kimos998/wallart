document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.getElementById('table-body');

    function loadTableData() {
        fetch('data.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                // Handle empty file
                return response.text().then(text => text ? JSON.parse(text) : []);
            })
            .then(data => {
                tableBody.innerHTML = ''; // Clear existing table data

                if (Array.isArray(data) && data.length > 0) {
                    // Reverse the array to show the latest uploads first
                    data.reverse().forEach(item => {
                        const row = document.createElement('tr');

                        // Name
                        const nameCell = document.createElement('td');
                        nameCell.textContent = item.name;
                        row.appendChild(nameCell);

                        // Email
                        const emailCell = document.createElement('td');
                        emailCell.textContent = item.email;
                        row.appendChild(emailCell);

                        // Image
                        const imageCell = document.createElement('td');
                        const imageLink = document.createElement('a');
                        imageLink.href = item.image;
                        imageLink.target = '_blank';
                        const image = document.createElement('img');
                        image.src = item.image;
                        image.width = 100;
                        imageLink.appendChild(image);
                        imageCell.appendChild(imageLink);
                        row.appendChild(imageCell);

                        // Timestamp
                        const timestampCell = document.createElement('td');
                        timestampCell.textContent = item.timestamp;
                        row.appendChild(timestampCell);

                        // Action (Delete Form)
                        const actionCell = document.createElement('td');
                        const deleteForm = document.createElement('form');
                        deleteForm.action = 'delete.php';
                        deleteForm.method = 'post';
                        deleteForm.onsubmit = () => confirm('هل أنت متأكد من الحذف؟');

                        const idInput = document.createElement('input');
                        idInput.type = 'hidden';
                        idInput.name = 'id';
                        idInput.value = item.id;
                        deleteForm.appendChild(idInput);

                        const deleteButton = document.createElement('button');
                        deleteButton.type = 'submit';
                        deleteButton.className = 'delete-btn';
                        deleteButton.textContent = 'حذف';
                        deleteForm.appendChild(deleteButton);

                        actionCell.appendChild(deleteForm);
                        row.appendChild(actionCell);

                        tableBody.appendChild(row);
                    });
                } else {
                    const row = document.createElement('tr');
                    const cell = document.createElement('td');
                    cell.colSpan = 5;
                    cell.textContent = 'لا توجد صور مرفوعة حاليًا.';
                    cell.style.textAlign = 'center';
                    row.appendChild(cell);
                    tableBody.appendChild(row);
                }
            })
            .catch(error => {
                console.error('Error fetching or parsing data:', error);
                const row = document.createElement('tr');
                const cell = document.createElement('td');
                cell.colSpan = 5;
                cell.textContent = 'فشل تحميل البيانات.';
                cell.style.textAlign = 'center';
                row.appendChild(cell);
                tableBody.appendChild(row);
            });
    }

    loadTableData();
});
