<?php

require_once __DIR__ . "/../controller/ComidaController.php";

header("Content-Type: application/json; charset=utf-8"); 
// Essa linha 5 avisa que a resposta é JSON
// Na linha 5, ela põe uma etiqueta na resposta: "o que vem aí é JSON, em UTF-8"


$comidaCont = new ComidaController();
$comidas = $comidaCont->list();

$InfoComidas = array();

    foreach ($comidas as $c)
    {
        $InfoComidas[] = 
        [
            "id" => $c->getId(),
            "nome" => $c->getNome(),
            "tipo" => $c->getTipo()->getNome(),
            "intensidade" => $c->getIntensidade()->getNome()

        ];
    }

echo json_encode($InfoComidas, JSON_UNESCAPED_UNICODE);