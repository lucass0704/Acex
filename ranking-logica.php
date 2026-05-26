<?php
// ranking-logica.php
$arquivo = 'ranking.txt';

// Se receber os dados para salvar no ranking
if (isset($_POST['nome_final'])) {
    $nome = htmlspecialchars($_POST['nome_final']);
    $acertos = htmlspecialchars($_POST['pontos_final']);
    $data = date("d/m/Y - H:i");
    $linha = "$nome|$acertos|$data\n";
    file_put_contents($arquivo, $linha, FILE_APPEND);
    header("Location: " . $_SERVER['PHP_SELF'] . "?ver_ranking=1");
    exit;
}

// Leitura do ranking
$ranking = [];
if (file_exists($arquivo)) {
    $linhas = file($arquivo);
    foreach ($linhas as $l) {
        $partes = explode('|', $l);
        if (count($partes) == 3) {
            $ranking[] = ['nome' => $partes[0], 'pontos' => $partes[1], 'data' => $partes[2]];
        }
    }
    // Ordenar por maior pontuação
    usort($ranking, function($a, $b) {
        return $b['pontos'] - $a['pontos'];
    });
}
?>