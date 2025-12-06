<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ارفع صورتك</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="container">
        <h1>ارفع صورتك ليتم رسمها</h1>
        <form action="upload.php" method="post" enctype="multipart/form-data" id="upload-form">
            <div class="form-group">
                <label for="name">الاسم:</label>
                <input type="text" name="name" id="name" required>
            </div>
            <div class="form-group">
                <label for="email">البريد الإلكتروني:</label>
                <input type="email" name="email" id="email" required>
            </div>
            <div class="form-group">
                <label for="image">اختر صورة:</label>
                <input type="file" name="image" id="image" accept="image/*" required>
            </div>
            <button type="submit">ارفع الصورة</button>
        </form>
        <div id="message"></div>
    </div>
    <script src="js/script.js"></script>
</body>
</html>