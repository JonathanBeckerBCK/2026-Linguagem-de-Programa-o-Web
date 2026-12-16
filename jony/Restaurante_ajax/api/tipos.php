<?php

require_once __DIR__ . "/../controller/TipoController.php";

header("Content-Type: application/json; charset=utf-8"); 
// Essa linha 5 avisa que a resposta é JSON
// Na linha 5, ela põe uma etiqueta na resposta: "o que vem aí é JSON, em UTF-8"

$tipoCont = new TipoController();
$tipos = $tipoCont->list();

$infoTipo = array();

    foreach ($tipos as $t)
    {
        $infoTipo[] = 
        [
            "id" => $t->getId(),
            "nome" => $t->getNome()
        ];
    }

echo json_encode($infoTipo, JSON_UNESCAPED_UNICODE);