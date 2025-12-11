<?php
session_start();
header('Content-Type: application/json');

// Check for admin authentication
if (!isset($_SESSION['loggedin']) || $_SESSION['loggedin'] !== true) {
    echo json_encode(['success' => false, 'message' => 'غير مصرح به.']);
    exit;
}

$response = ['success' => false, 'message' => 'طلب غير صالح.'];

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['id'])) {
    $id = $_POST['id'];
    $dataFile = 'data.json';

    if (!file_exists($dataFile)) {
        $response['message'] = 'ملف البيانات غير موجود.';
    } else {
        $fp = fopen($dataFile, 'c+');
        if (flock($fp, LOCK_EX)) {
            $json_data = fread($fp, filesize($dataFile) ?: 1);
            $data = json_decode($json_data, true);

            if ($data === null) {
                $response['message'] = 'فشل في فك تشفير بيانات JSON.';
            } else {
                $indexToDelete = -1;
                $imagePath = null;
                foreach ($data as $key => $item) {
                    if (isset($item['id']) && $item['id'] == $id) {
                        $indexToDelete = $key;
                        $imagePath = $item['image'];
                        break;
                    }
                }

                if ($indexToDelete !== -1) {
                    // Remove the entry
                    array_splice($data, $indexToDelete, 1);

                    // Write the updated data back to the file
                    ftruncate($fp, 0);
                    rewind($fp);
                    fwrite($fp, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

                    $response['success'] = true;
                    $response['message'] = 'تم الحذف بنجاح.';

                    // Delete the image file
                    if ($imagePath && file_exists($imagePath)) {
                        unlink($imagePath);
                    }
                } else {
                    $response['message'] = 'لم يتم العثور على العنصر.';
                }
            }
            flock($fp, LOCK_UN); // release the lock
        } else {
            $response['message'] = 'فشل قفل الملف للكتابة.';
        }
        fclose($fp);
    }
}

echo json_encode($response);
exit;
?>