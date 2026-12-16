carregarTipos();
carregarIntensidades();

function carregarTipos() 
{
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.open("GET", "../../api/tipos.php");
    
    xmlHttp.onload = function() 
    {
        var json = xmlHttp.responseText;
        //alert(json);
        
        //1- Converter o JSON para objeto JavaScript
        var tipos = JSON.parse(json);
        //console.log(tipos);
        
        //2- Capturar o elemento select utilizando o document
        const selectTipos = document.getElementById("tipo");

            //3- Criar as opções (options) dentro do elemento select
            tipos.forEach(tipo => 
            {
                criarOpcao(selectTipos, tipo.id, tipo.nome);            
            });
        
    };
    
    xmlHttp.send();    
}

function carregarIntensidades()
{
    var xmlHttp = new XMLHttpRequest();
    xmlHttp.open("GET", "../../api/intensidades.php");
    
    xmlHttp.onload = function() 
    {
        var json = xmlHttp.responseText;
        var intensidades = JSON.parse(json);
        
        const selectIntensidades = document.getElementById("intensidade");
        
        intensidades.forEach(intensidade => 
        {
            criarOpcao(selectIntensidades, intensidade.id, intensidade.nome);
        });

    }
    
    xmlHttp.send();
}


function criarOpcao(elemento, id, descricao, idSelecionada = -1) 
{
    var option = document.createElement("option");
    option.value     = id;
    option.innerHTML = descricao;
    
        if(id == idSelecionada)
            option.selected  = true;

    elemento.appendChild(option);
}

