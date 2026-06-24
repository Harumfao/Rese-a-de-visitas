<?php
    ini_set('display_errors', 0);
    error_reporting(0);

    header("Content-Type: application/json; charset=UTF-8");
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Headers: *");

    // Conexión a la base de datos
    include("conexion.php");

    // Captura variables
    $usuario = $_POST["usser"] ?? '';
    $descripcion = $_POST["description"] ?? ''; 
    $geo = $_POST["geo"] ?? ''; 

    // Configuración de la carpeta destino de las imágenes
    $carpetaDestino = "uploads/"; 

    if (!file_exists($carpetaDestino)) {
        mkdir($carpetaDestino, 0777, true);
    }

    $foto_url = "";

    // Procer la imagen 
    if (isset($_FILES["foto"]) && $_FILES["foto"]["error"] === UPLOAD_ERR_OK) {
        $foto = $_FILES["foto"];
        $temp = $foto["tmp_name"];
        $nombreArchivo = time() . "_" . basename($foto["name"]); 

       
        if (move_uploaded_file($temp, $carpetaDestino . $nombreArchivo)) {
            $foto_url = "./backend/uploads/" . $nombreArchivo;
        }
    }

    $sql = "INSERT INTO resennas(usser, description, geo, images, fecha)
            VALUES('$usuario', '$descripcion', '$geo', '$foto_url', NOW())";
    

    if (mysqli_query($conexion, $sql)) {
        echo json_encode([
            "status" => "success", 
            "message" => "¡Registro y fotografía guardados exitosamente!"
        ]);
    } else {
        
        echo json_encode([
            "status" => "error", 
            "message" => mysqli_error($conexion)
        ]);
    }
?>