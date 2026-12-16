<?php

require_once __DIR__ . "/../controller/IntensidadeController.php";

header("Content-Type: application/json; charset=utf-8"); 
// Essa linha 5 avisa que a resposta é JSON
// Na linha 5, ela põe uma etiqueta na resposta: "o que vem aí é JSON, em UTF-8"


$intensidadeCont = new IntensidadeController();
$intensidades = $intensidadeCont->list();

$InfoIntensidade = array();

    foreach ($intensidades as $i)
    {
        $InfoIntensidade[] = 
        [
            "id" => $i->getId(),
            "nome" => $i->getNome()
        ];
    }

echo json_encode($InfoIntensidade, JSON_UNESCAPED_UNICODE);