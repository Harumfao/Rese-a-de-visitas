<?php
   
    include("conexion.php");
   
    $sql = "SELECT usser, description, geo, images, fecha, resenna_id  FROM resennas";
    
    $resultado = mysqli_query($conexion, $sql);
    /
    $datos = mysqli_fetch_all($resultado, MYSQLI_ASSOC);
    // Convertir a JSON
    echo( json_encode($datos) );
?>