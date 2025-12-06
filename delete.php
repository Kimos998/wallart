<?php
session_start();
if (!isset($_SESSION['admin_logged_in']) || $_SESSION['admin_logged_in'] !== true) {
    // If not logged in, do not process the request and redirect.
    header('Location: login.php');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['id'])) {
    $id = $_POST['id'];
    $dataFile = 'data.json';

    if (file_exists($dataFile)) {
        // Lock the file for reading and writing
        $fp = fopen($dataFile, 'c+');
        if (flock($fp, LOCK_EX)) {
            $json_data = fread($fp, filesize($dataFile) ?: 1);
            $data = json_decode($json_data, true);

            if ($data === null) {
                // Handle JSON decode error
                flock($fp, LOCK_UN);
                fclose($fp);
                header('Location: admin.php?error=json_decode');
                exit;
            }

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
                array_splice($data, $indexToDelete, 1);

                // Go to the beginning of the file to overwrite
                ftruncate($fp, 0);
                rewind($fp);

                fwrite($fp, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

                // Delete the image file after releasing the lock
                if ($imagePath && file_exists($imagePath)) {
                     unlink($imagePath);
                }
            }

            flock($fp, LOCK_UN); // release the lock
        }
        fclose($fp);
    }
}

// Redirect back to the admin page
header('Location: admin.php');
exit;
?>
