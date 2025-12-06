document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('upload-form');
    const messageDiv = document.getElementById('message');

    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const image = document.getElementById('image').files[0];

            if (!name || !email || !image) {
                showMessage('يرجى ملء جميع الحقول.', 'error');
                return;
            }

            if (!validateEmail(email)) {
                showMessage('الرجاء إدخال بريد إلكتروني صالح.', 'error');
                return;
            }

            const formData = new FormData(this);
            const submitButton = form.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.textContent = 'جاري الرفع...';

            fetch('upload.php', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    showMessage(data.message, 'success');
                    form.reset();
                } else {
                    showMessage(data.message, 'error');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                showMessage('حدث خطأ في الشبكة، يرجى المحاولة مرة أخرى.', 'error');
            })
            .finally(() => {
                submitButton.disabled = false;
                submitButton.textContent = 'ارفع الصورة';
            });
        });
    }

    function showMessage(message, type) {
        if (messageDiv) {
            messageDiv.textContent = message;
            messageDiv.className = type; // 'success' or 'error'
        }
    }

    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
});
