<?php 
// Inclui toda a inteligência do ranking no início do arquivo
require_once 'ranking-logica.php'; 
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Caminho das Letras</title>
    
    <link rel="stylesheet" href="estilos.css">
</head>
<body>

<div class="main-wrapper">
    <header id="main-header">
        <img src="logo.png" alt="Logo" style="width: 150px; height: auto; margin-bottom: 15px;">
        <h2 style="color: var(--primary); font-size: 26px; margin: 15px 0;">Caminho das Letras</h2>
        <div id="lvl-badge" class="level-badge" style="background: var(--accent);">NÍVEL 1</div>
        <div style="font-size: 22px; font-weight: bold; margin-top: 20px;">Fase <span id="fase">0</span>/16</div>
        <div class="progress"><div id="bar" class="progress-bar"></div></div>
    </header>

    <div class="game-area">
        <div id="game-container" class="card">
            <?php if(isset($_GET['ver_ranking'])): ?>
                <span class="big-emoji">🏅</span>
                <h2>Ranking de Exploradores</h2>
                <table class="ranking-table">
                    <tr><th>Posição</th><th>Nome</th><th>Pontos</th><th>Data</th></tr>
                    <?php foreach($ranking as $i => $r): ?>
                    <tr>
                        <td><?= $i+1 ?>º</td>
                        <td><?= $r['nome'] ?></td>
                        <td><?= $r['pontos'] ?> pts</td>
                        <td><?= $r['data'] ?></td>
                    </tr>
                    <?php endforeach; ?>
                </table>
                <button onclick="window.location.href='?'" style="margin-top:20px;">JOGAR DE NOVO</button>
            <?php else: ?>
                <div id="menu">
                    <span class="big-emoji">🎮</span>
                    <h2>Qual o seu nome, explorador?</h2>
                    <input type="text" id="player-input" placeholder="Nome aqui" style="width: 300px; margin-bottom: 20px;"><br>
                    <button onclick="iniciarJogo()" style="background: var(--secondary); box-shadow: 0 8px 0px #38a8a0;">COMEÇAR AVENTURA!</button>
                </div>
            <?php endif; ?>
        </div>
    </div>
</div>

<div class="avatar-container">
    <video src="avatar.webm" autoplay loop muted playsinline class="avatar-media" id="avatar-game"></video>
</div>

<script src="jogo.js"></script>
</body>
</html>