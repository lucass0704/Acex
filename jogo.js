// jogo.js
let state = { 
    currentStage: 0, 
    totalStages: 16, 
    playerName: "", 
    pontos: 0, 
    tentouNestaFase: false,
    jaErrouNestaFase: false 
};

function iniciarJogo() {
    const nome = document.getElementById("player-input").value;
    if(nome.trim() === "") { alert("Digite seu nome!"); return; }
    state.playerName = nome;
    startGame(1);
}

function updateUI() {
    const faseDisplay = document.getElementById("fase");
    const bar = document.getElementById("bar");
    const badge = document.getElementById("lvl-badge");
    const header = document.getElementById("main-header");
    const progress = (state.currentStage / state.totalStages) * 100;

    if(faseDisplay) faseDisplay.innerText = state.currentStage;
    if(bar) bar.style.width = progress + "%";
    
    if (state.currentStage >= 12) {
        badge.innerText = "NÍVEL 4: MATEMÁTICA";
        badge.style.background = "var(--lvl4)";
        header.style.borderColor = "var(--lvl4)";
        
        document.documentElement.style.setProperty('--rgb-c1', '#FF0000');
        document.documentElement.style.setProperty('--rgb-c2', '#FF6A00');
        document.documentElement.style.setProperty('--rgb-c3', '#FFFF00');
    } else if (state.currentStage >= 8) {
        badge.innerText = "NÍVEL 3";
        badge.style.background = "var(--lvl3)";
        header.style.borderColor = "var(--lvl3)";
        
        document.documentElement.style.setProperty('--rgb-c1', '#7928CA');
        document.documentElement.style.setProperty('--rgb-c2', '#0070F3');
        document.documentElement.style.setProperty('--rgb-c3', '#FF007F');
    } else if (state.currentStage >= 4) {
        badge.innerText = "NÍVEL 2";
        badge.style.background = "var(--secondary)";
        header.style.borderColor = "var(--secondary)";
        
        document.documentElement.style.setProperty('--rgb-c1', '#00F260');
        document.documentElement.style.setProperty('--rgb-c2', '#0575E6');
        document.documentElement.style.setProperty('--rgb-c3', '#00c6ff');
    } else {
        badge.innerText = "NÍVEL 1";
        badge.style.background = "var(--accent)";
        header.style.borderColor = "var(--secondary)";
        
        if (state.currentStage === 0) {
            document.documentElement.style.setProperty('--rgb-c1', '#ff0055');
            document.documentElement.style.setProperty('--rgb-c2', '#00ffcc');
            document.documentElement.style.setProperty('--rgb-c3', '#9900ff');
        } else {
            document.documentElement.style.setProperty('--rgb-c1', '#FF4E50');
            document.documentElement.style.setProperty('--rgb-c2', '#F9D423');
            document.documentElement.style.setProperty('--rgb-c3', '#FF0066');
        }
    }
}

function render(html) {
    document.getElementById("game-container").innerHTML = html;
}

function acertou(proximaFase) {
    state.pontos++; 
    gainXP(proximaFase);
}

function triggerErrorBG() {
    const container = document.getElementById("game-container");
    container.classList.add("error-bg");
    setTimeout(() => {
        container.classList.remove("error-bg");
    }, 1200);
}

function errou(btn) {
    triggerErrorBG();
    state.tentouNestaFase = true;
    if (!state.jaErrouNestaFase) {
        state.pontos--;
        state.jaErrouNestaFase = true;
    }
    if(btn) btn.style.background = '#ccc';
}

function gainXP(nextGame) {
    state.currentStage = nextGame - 1;
    state.tentouNestaFase = false; 
    state.jaErrouNestaFase = false; 
    updateUI();
    
    const container = document.getElementById("game-container");
    container.classList.add("success-bg");

    setTimeout(() => {
        container.classList.remove("success-bg");
        if(nextGame <= state.totalStages) startGame(nextGame);
        else finishAll();
    }, 1200);
}

function startGame(n) {
    switch(n) {
        case 1: gameLetters(); break;
        case 2: gameCompleteWord(); break;
        case 3: gameMemory(); break;
        case 4: gameDragSyllables(); break;
        case 5: gameAssembleWord(); break;
        case 6: gameVisualDictation(); break;
        case 7: gameCountVowels(); break;
        case 8: gameRhyme(); break;
        case 9: gameSentence(); break;
        case 10: gameSyllablesComplex(); break;
        case 11: gameOrthography(); break;
        case 12: gameRiddle(); break;
        case 13: gameMathSum(); break;
        case 14: gameMathSub(); break;
        case 15: gameMathSequence(); break;
        case 16: gameMathAdditionStars(); break;
    }
}

function gameLetters() {
    render(`<h2>Qual palavrinha tem a letra <b style="color:var(--primary)">"B"</b> no começo?</h2>
        <span class="big-emoji">⚽</span>
        <div class="button-row">
            <button onclick="acertou(2)">BOLA</button><button onclick="errou(this)">GATO</button><button onclick="errou(this)">PEIXE</button>
        </div>`);
}

function gameCompleteWord() {
    render(`<h2>Complete a palavra</h2><span class="big-emoji">🍿</span>
        <div style="font-size: 50px; margin-bottom: 20px;">PIPOC__</div>
        <input id="resp" maxlength="1" placeholder="?" autofocus><br><br>
        <button onclick="checkI('A', 3)">VERIFICAR</button>`);
}

function checkI(correct, nextStage) {
    const val = document.getElementById("resp").value.toUpperCase();
    if(val === correct) acertou(nextStage);
    else {
        triggerErrorBG();
        state.tentouNestaFase = true;
        if (!state.jaErrouNestaFase) {
            state.pontos--;
            state.jaErrouNestaFase = true;
        }
        const input = document.getElementById("resp");
        input.value = ""; input.style.borderColor = "red"; input.placeholder = "❌";
        setTimeout(() => { input.style.borderColor = "var(--secondary)"; input.placeholder = "?"; }, 800);
    }
}

function gameMemory() {
    const cards = ["🍎", "🍎", "⭐", "⭐"].sort(() => Math.random() - 0.5);
    let flipped = [], matched = 0;
    render(`<h2>Ache os pares!</h2><div style="display:grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        ${cards.map((v, i) => `<button style="font-size:50px; height:120px; min-width:120px;" onclick="flip(this,'${v}')">?</button>`).join('')}</div>`);
    window.flip = function(btn, val) {
        if(flipped.length < 2 && btn.innerText === "?") {
            btn.innerText = val; btn.style.background = "var(--accent)";
            flipped.push({btn, val});
            if(flipped.length === 2) {
                if(flipped[0].val === flipped[1].val) { matched += 2; flipped = []; if(matched === 4) acertou(4); }
                else { 
                    triggerErrorBG();
                    state.tentouNestaFase = true;
                    if (!state.jaErrouNestaFase) {
                        state.pontos--;
                        state.jaErrouNestaFase = true;
                    }
                    setTimeout(() => { flipped.forEach(f => { f.btn.innerText = "?"; f.btn.style.background = "var(--primary)"; }); flipped = []; }, 600); 
                }
            }
        }
    }
}

function gameDragSyllables() {
    render(`<h2>Arraste para completar: MA-_ _</h2><span class="big-emoji">🍎</span>
        <div style="display:flex; justify-content:center; gap:30px; margin-bottom:20px;">
            <div draggable="true" ondragstart="event.dataTransfer.setData('t','ÇÃ')" style="padding:25px; background:var(--accent); border:4px solid #333; cursor:grab; border-radius:20px; font-weight:bold; font-size:24px;">ÇÃ</div>
            <div draggable="true" ondragstart="event.dataTransfer.setData('t','CÃ')" style="padding:25px; background:var(--accent); border:4px solid #333; cursor:grab; border-radius:20px; font-weight:bold; font-size:24px;">CÃ</div>
        </div>
        <div id="dz" class="dropzone" ondragover="event.preventDefault(); this.classList.add('drop-hover')" ondrop="let t=event.dataTransfer.getData('t'); if(t==='ÇÃ') acertou(5); else { 
            triggerErrorBG();
            state.tentouNestaFase=true; 
            if (!state.jaErrouNestaFase) { state.pontos--; state.jaErrouNestaFase = true; }
            this.innerText='❌'; setTimeout(()=>this.innerText='SOLTE AQUI',800); 
         }">SOLTE AQUI</div>`);
}

function gameAssembleWord() {
    let order = [];
    render(`
        <h2>Monte a palavra: PA - TO</h2>
        <span class="big-emoji">🦆</span>
        <div id="res" style="font-size:50px; margin:20px; min-height:60px; border-bottom:5px solid #ccc;"></div>
        <div id="erro" style="color:red; font-size:28px; font-weight:bold; min-height:35px; margin-bottom:15px;"></div>
        <div class="button-row">
            <button onclick="addW(this,'TO')">TO</button>
            <button onclick="addW(this,'PA')">PA</button>
            <button onclick="addW(this,'TA')">TA</button>
            <button onclick="addW(this,'PO')">PO</button>
        </div>
    `);

    window.addW = function(btn, s) {
        order.push(s);
        document.getElementById("res").innerText += s;
        btn.disabled = true;
        if (order.length === 2) {
            if (order.join('') === "PATO") {
                acertou(6);
            } else {
                triggerErrorBG();
                document.getElementById("erro").innerText = "❌ Ops! Tente novamente!";
                state.tentouNestaFase = true;
                if (!state.jaErrouNestaFase) {
                    state.pontos--;
                    state.jaErrouNestaFase = true;
                }
                setTimeout(() => gameAssembleWord(), 1200);
            }
        }
    }
}

function gameVisualDictation() {
    render(`<h2>Qual sílaba falta?</h2><span class="big-emoji">🐒</span>
        <div style="font-size: 45px; margin-bottom: 30px;">MA- <span style="color:var(--primary)">?</span> -CO</div>
        <div class="button-row">
            <button onclick="acertou(7)">CA</button><button onclick="errou(this)">BA</button><button onclick="errou(this)">PA</button>
        </div>`);
}

function gameCountVowels() {
    render(`<h2>Quantas vogais tem a palavrinha <b style="color:var(--primary)">UVA</b>?</h2><span class="big-emoji">🍇</span>
        <div class="button-row">
            <button onclick="acertou(8)">2</button><button onclick="errou(this)">3</button><button onclick="errou(this)">1</button>
        </div>`);
}

function gameRhyme() {
    render(`<h2>O que rima com <b style="color:var(--primary)">GATO</b>?</h2><span class="big-emoji">🐱</span>
        <div class="button-row">
            <button onclick="acertou(9)">RATO</button><button onclick="errou(this)">BOLA</button>
        </div>`);
}

function gameSentence() {
    let words = [];
    render(`<h2>Organize e monte a frase correta:</h2>
        <span class="big-emoji" style="font-size:80px; margin: 10px 0;">🐱💬</span>
        <div id="display-frase" style="font-size:35px; min-height:50px; color:var(--lvl3); margin-bottom:20px; font-weight:bold; letter-spacing: 2px;"></div>
        <div class="button-row">
            <button onclick="buildS(this,'MIA')">MIA</button>
            <button onclick="buildS(this,'O')">O</button>
            <button onclick="buildS(this,'GATO')">GATO</button>
        </div>`);
    window.buildS = function(btn, w) {
        words.push(w); 
        document.getElementById("display-frase").innerText = words.join(" "); 
        btn.disabled = true;
        if(words.length === 3) {
            if(words.join(" ") === "O GATO MIA") {
                acertou(10);
            } else { 
                triggerErrorBG();
                state.tentouNestaFase=true; 
                if (!state.jaErrouNestaFase) { state.pontos--; state.jaErrouNestaFase = true; }
                setTimeout(() => gameSentence(), 1000); 
            }
        }
    }
}

function gameSyllablesComplex() {
    render(`<h2>Quantas sílabas tem?</h2><h1 style="color:var(--primary); font-size: 50px;">ES-CO-LA</h1>
        <div class="button-row">
            <button onclick="errou(this)">2</button>
            <button onclick="acertou(11)">3</button>
            <button onclick="errou(this)">4</button>
        </div>`);
}

function gameOrthography() {
    render(`<h2>Com qual letrinha começa a palavra <b style="color:var(--primary)">_ASA</b>?</h2>
        <span class="big-emoji">🏠</span>
        <div class="button-row">
            <button onclick="errou(this)"> K</button>
            <button onclick="acertou(12)"> C</button>
            <button onclick="errou(this)"> S</button>
        </div>`);
}

function gameRiddle() {
    render(`<h2>O que é, o que é?</h2><p style="font-size:24px;">Mora na água, tem escamas e começa com <b>P</b>.</p>
        <input id="resp" placeholder="🐟" style="width:220px;"><br><br>
        <button onclick="checkRiddle()">REVELAR</button>`);
    window.checkRiddle = function() {
        if(document.getElementById("resp").value.toUpperCase() === "PEIXE") acertou(13);
        else { 
            triggerErrorBG();
            state.tentouNestaFase=true; 
            if (!state.jaErrouNestaFase) { state.pontos--; state.jaErrouNestaFase = true; }
            document.getElementById("resp").value=""; document.getElementById("resp").placeholder="Tente de novo!"; 
        }
    }
}

function gameMathSum() {
    render(`<h2>Tinha 2 Maçãs, ganhei mais 3.</h2>
        <div style="font-size: 50px; margin: 30px;">🍎🍎 + 🍎🍎🍎</div>
                                <h2> <i> Quantas Maçãs tenho agora? </i> </h2>
        <div class="button-row">
            <button onclick="acertou(14)">5</button><button onclick="errou(this)">4</button><button onclick="errou(this)">6</button>
        </div>`);
}

function gameMathSub() {
    render(`<h2>Tinha 5 balões, 2 voaram...</h2>
        <span class="big-emoji">🎈🎈🎈<span style="opacity:0.3">🎈🎈</span></span>
                                                                                    <h2> <i> Quantos Balões tenho agora? </i> </h2>
        <div class="button-row">
            <button onclick="errou(this)">2</button><button onclick="acertou(15)">3</button><button onclick="errou(this)">4</button>
        </div>`);
}

function gameMathSequence() {
    render(`<h2>Qual número vem depois?</h2>
        <div style="font-size: 50px; margin: 30px;">10 - 11 - 12 - ?</div>
        <div class="button-row">
            <button onclick="errou(this)">15</button><button onclick="acertou(16)">13</button><button onclick="errou(this)">14</button>
        </div>`);
}

function gameMathAdditionStars() {
    render(`<h2>Quanto é <b style="color:var(--primary)">2 + 2</b>?</h2>
        <div style="font-size: 50px; margin: 30px;">⭐⭐ + ⭐⭐</div>
        <div class="button-row">
            <button onclick="errou(this)">3</button><button onclick="acertou(17)">4</button><button onclick="errou(this)">5</button>
        </div>`);
}

function finishAll() {
    state.currentStage = 16; updateUI();
    render(`<h2>FIM DA JORNADA, ${state.playerName.toUpperCase()}!</h2>
        <p style="font-size: 24px;">Sua pontuação final foi de <b>${state.pontos}</b> pontos! PARABÉNS!!! 🎊</p>
        <form method="POST">
            <input type="hidden" name="nome_final" value="${state.playerName}">
            <input type="hidden" name="pontos_final" value="${state.pontos}">
            <button type="submit" id="btn-submit-ranking">SALVAR NO RANKING</button>
        </form>`);
}

document.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        const playerInput = document.getElementById("player-input");
        if (playerInput && document.getElementById("menu")) {
            iniciarJogo();
            return;
        }

        const activeInput = document.getElementById("resp");
        if (activeInput) {
            const buttons = document.getElementById("game-container").getElementsByTagName("button");
            if (buttons.length > 0) {
                buttons[0].click();
            }
            return;
        }

        const btnSubmit = document.getElementById("btn-submit-ranking");
        if (btnSubmit) {
            btnSubmit.click();
            return;
        }
    }
});

// Executa a primeira atualização visual da interface ao carregar
updateUI();