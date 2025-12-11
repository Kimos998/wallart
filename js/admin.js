document.addEventListener('DOMContentLoaded', function() {
    const tableBody = document.getElementById('table-body');

    function loadTableData() {
        fetch('data.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.text().then(text => text ? JSON.parse(text) : []);
            })
            .then(data => {
                tableBody.innerHTML = '';

                if (Array.isArray(data) && data.length > 0) {
                    data.reverse().forEach(item => {
                        const row = document.createElement('tr');
                        row.dataset.id = item.id;

                        const nameCell = document.createElement('td');
                        nameCell.textContent = item.name;
                        row.appendChild(nameCell);

                        const emailCell = document.createElement('td');
                        emailCell.textContent = item.email;
                        row.appendChild(emailCell);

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

                        const timestampCell = document.createElement('td');
                        timestampCell.textContent = item.timestamp;
                        row.appendChild(timestampCell);

                        const actionCell = document.createElement('td');
                        const deleteButton = document.createElement('button');
                        deleteButton.className = 'delete-btn';
                        deleteButton.textContent = 'حذف';
                        deleteButton.dataset.id = item.id;
                        actionCell.appendChild(deleteButton);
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

    if (tableBody) {
        tableBody.addEventListener('click', function(e) {
            if (e.target.classList.contains('delete-btn')) {
                const id = e.target.dataset.id;
                if (confirm('هل أنت متأكد من الحذف؟')) {
                    deleteItem(id);
                }
            }
        });
    }

    function deleteItem(id) {
        fetch('delete.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: `id=${encodeURIComponent(id)}`
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const row = tableBody.querySelector(`tr[data-id="${id}"]`);
                if (row) {
                    row.remove();
                }
                 if (tableBody.rows.length === 0) {
                    loadTableData();
                }
            } else {
                alert(data.message || 'فشل حذف العنصر.');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('حدث خطأ في الشبكة.');
        });
    }

    loadTableData();
});
