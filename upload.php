<?php
header('Content-Type: application/json');

$response = ['success' => false, 'message' => 'حدث خطأ غير متوقع.'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['name'], $_POST['email'], $_FILES['image'])) {
        $name = trim($_POST['name']);
        $email = trim($_POST['email']);
        $image = $_FILES['image'];

        // Basic validation
        if (empty($name) || empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $response['message'] = 'يرجى ملء جميع الحقول بشكل صحيح.';
        } elseif ($image['error'] !== UPLOAD_ERR_OK) {
            $response['message'] = 'حدث خطأ أثناء رفع الصورة.';
        } else {
            $uploadDir = 'uploads/';
            if (!is_dir($uploadDir)) {
                mkdir($uploadDir, 0755, true);
            }

            $imageFileType = strtolower(pathinfo($image['name'], PATHINFO_EXTENSION));
            $allowedTypes = ['jpg', 'jpeg', 'png', 'gif'];

            if (!in_array($imageFileType, $allowedTypes)) {
                $response['message'] = 'يُسمح فقط بملفات الصور من نوع JPG, JPEG, PNG, GIF.';
            } else {
                $imageName = uniqid() . '.' . $imageFileType;
                $targetPath = $uploadDir . $imageName;

                if (move_uploaded_file($image['tmp_name'], $targetPath)) {
                    $dataFile = 'data.json';
                    $data = [];

                    // Lock the file for reading and writing
                    $fp = fopen($dataFile, 'c+');
                    if (flock($fp, LOCK_EX)) {
                        $json_data = fread($fp, filesize($dataFile) ?: 1);
                        $data = json_decode($json_data, true) ?: [];

                        $newEntry = [
                            'id' => uniqid('req_', true), // Using uniqid() for more robust IDs
                            'name' => htmlspecialchars($name),
                            'email' => htmlspecialchars($email),
                            'image' => $targetPath,
                            'timestamp' => date('Y-m-d H:i:s')
                        ];
                        $data[] = $newEntry;

                        // Go to the beginning of the file to overwrite
                        ftruncate($fp, 0);
                        rewind($fp);

                        fwrite($fp, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

                        flock($fp, LOCK_UN); // release the lock
                        $response['success'] = true;
                        $response['message'] = 'تم رفع صورتك بنجاح!';

                    } else {
                        $response['message'] = 'فشل قفل الملف للكتابة.';
                        unlink($targetPath); // Clean up
                    }
                    fclose($fp);

                } else {
                    $response['message'] = 'فشل نقل الصورة المرفوعة.';
                }
            }
        }
    } else {
        $response['message'] = 'البيانات المرسلة غير كاملة.';
    }
} else {
    $response['message'] = 'طريقة الطلب غير صالحة.';
}

echo json_encode($response);
?>