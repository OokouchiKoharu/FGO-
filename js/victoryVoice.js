/* =========================
   勝利ボイスクイズ
========================= */

// 現在の問題
let currentVictoryVoiceQuestion;

// 選択したキャラクター
let selectedVictoryVoiceCharacterId = null;

// 問題の順番
let victoryVoiceQuestionOrder = [];

// 現在の問題番号
let victoryVoiceQuestionIndex = 0;

// 現在表示しているボイスの数
let victoryVoiceHintCount = 1;

// ボイスを順番に並べたもの
let victoryVoiceItems = [];


/* =========================
   ボイス一覧を表示
========================= */

function displayVictoryVoiceTable(voiceColumns) {

    const display = document.getElementById(
        "victoryVoice-display"
    );

    // ボイスを順番に並べる
    victoryVoiceItems = [];

    voiceColumns.forEach((column, columnIndex) => {

        column.voices.forEach((voice, voiceIndex) => {

            victoryVoiceItems.push({
                title: column.title,
                columnIndex: columnIndex,
                voice: voice,
                isFirst: voiceIndex === 0
            });

        });

    });

    // 最初の1つだけ表示
    victoryVoiceHintCount = 1;

    renderVictoryVoiceHints();

    // ボタンを初期状態に戻す
    const hintButton = document.getElementById(
        "victoryVoice-hint-button"
    );

    hintButton.disabled = false;
    hintButton.textContent = "次のヒントを表示";

}


/* =========================
   ボイスを描画
========================= */

function renderVictoryVoiceHints() {

    const display = document.getElementById(
        "victoryVoice-display"
    );

    display.innerHTML = "";

    let currentSection = null;

    for (let i = 0; i < victoryVoiceHintCount; i++) {

        const item = victoryVoiceItems[i];

        // 新しいまとまりの最初のボイスなら見出しを作成
        if (item.isFirst) {

            currentSection = document.createElement("div");
            currentSection.className = "voice-section";

            const title = document.createElement("h3");
            title.className = "voice-title";
            title.textContent = item.title;

            currentSection.appendChild(title);
            display.appendChild(currentSection);

        }

        // ボイス本文
        const text = document.createElement("p");
        text.className = "voice-text";
        text.textContent = item.voice;

        currentSection.appendChild(text);

    }

}


/* =========================
   次のヒントを表示
========================= */

function showNextVictoryVoiceHint() {

    // すべて表示済みなら終了
    if (victoryVoiceHintCount >= victoryVoiceItems.length) {
        return;
    }

    // 表示するボイスを1つ増やす
    victoryVoiceHintCount++;

    renderVictoryVoiceHints();

    // すべて表示したらボタンを無効化
    const hintButton = document.getElementById(
        "victoryVoice-hint-button"
    );

    if (victoryVoiceHintCount >= victoryVoiceItems.length) {

        hintButton.textContent = "ヒントは以上です";
        hintButton.disabled = true;

    }

}


/* =========================
   問題を読み込む
========================= */

function loadVictoryVoiceQuestion() {

    currentVictoryVoiceQuestion =
        victoryVoiceQuestions[
            victoryVoiceQuestionOrder[victoryVoiceQuestionIndex]
        ];

    // ボイス一覧を表示
    displayVictoryVoiceTable(
     currentVictoryVoiceQuestion.voiceColumns
    );

    // 入力欄
    const input = document.getElementById(
        "victoryVoice-character-input"
    );

    input.value = "";

    // キャラクター一覧
    const list = document.getElementById(
        "victoryVoice-character-list"
    );

    list.hidden = true;

    // 選択状態をリセット
    selectedVictoryVoiceCharacterId = null;

    // ボタン
    document.getElementById(
        "victoryVoice-answer-button"
    ).hidden = false;

    document.getElementById(
        "victoryVoice-show-answer-button"
    ).hidden = true;

    // 結果表示をリセット
    const result = document.getElementById(
        "victoryVoice-result"
    );

    result.hidden = true;

    result.classList.remove(
        "is-correct",
        "is-incorrect"
    );

    document.getElementById(
        "victoryVoice-result-message"
    ).textContent = "";

    const resultImage = document.getElementById(
        "victoryVoice-result-image"
    );

    resultImage.hidden = true;

    resultImage.removeAttribute("src");

    document.getElementById(
        "victoryVoice-next-button"
    ).hidden = true;

    // キャラクター一覧を作成
    createCharacterList(
        "victoryVoice",
        selectVictoryVoiceCharacter
    );

}


/* =========================
   キャラクターを選択
========================= */

function selectVictoryVoiceCharacter(character) {

    selectedVictoryVoiceCharacterId = character.id;

    const input = document.getElementById(
        "victoryVoice-character-input"
    );

    input.value = character.name;

    // 一覧を閉じる
    document.getElementById(
        "victoryVoice-character-list"
    ).hidden = true;

}


/* =========================
   キャラクター検索
========================= */

function filterVictoryVoiceCharacters() {

    // 入力中は選択状態を解除
    selectedVictoryVoiceCharacterId = null;

    filterCharacters("victoryVoice");

}


/* =========================
   回答を確認
========================= */

function checkVictoryVoiceAnswer() {

    const result = document.getElementById(
        "victoryVoice-result"
    );

    const message = document.getElementById(
        "victoryVoice-result-message"
    );

    const resultImage = document.getElementById(
        "victoryVoice-result-image"
    );

    // キャラクターが選択されていない場合
    if (!selectedVictoryVoiceCharacterId) {

        alert("キャラクターを選択してください。");

        return;

    }

    // 正解のキャラクターを取得
    const correctCharacter = getCharacter(
        currentVictoryVoiceQuestion.answerId
    );

    result.hidden = false;

    // 正解の場合
    if (
        selectedVictoryVoiceCharacterId ===
        currentVictoryVoiceQuestion.answerId
    ) {

        result.classList.remove("is-incorrect");
        result.classList.add("is-correct");

        message.textContent = "真名看破";

        setImage(
            resultImage,
            correctCharacter.image
        );

        // 回答ボタンを隠す
        document.getElementById(
            "victoryVoice-answer-button"
        ).hidden = true;

        // 次の問題ボタンを表示
        document.getElementById(
            "victoryVoice-next-button"
        ).hidden = false;

    }

    // 不正解の場合
    else {

        result.classList.remove("is-correct");
        result.classList.add("is-incorrect");

        message.textContent = "真名看破ならず...";

        resultImage.hidden = true;

        // 答えを見るボタンを表示
        document.getElementById(
            "victoryVoice-show-answer-button"
        ).hidden = false;

    }

}


/* =========================
   答えを見る
========================= */

function showVictoryVoiceAnswer() {

    const correctCharacter = getCharacter(
        currentVictoryVoiceQuestion.answerId
    );

    const result = document.getElementById(
        "victoryVoice-result"
    );

    const message = document.getElementById(
        "victoryVoice-result-message"
    );

    const resultImage = document.getElementById(
        "victoryVoice-result-image"
    );

    result.hidden = false;

    result.classList.remove("is-correct");
    result.classList.add("is-incorrect");

    message.textContent =
        "真名「 " + correctCharacter.name + " 」";

    setImage(
        resultImage,
        correctCharacter.image
    );

    // ボタンを隠す
    document.getElementById(
        "victoryVoice-answer-button"
    ).hidden = true;

    document.getElementById(
        "victoryVoice-show-answer-button"
    ).hidden = true;

    // 次の問題ボタンを表示
    document.getElementById(
        "victoryVoice-next-button"
    ).hidden = false;

}


/* =========================
   次の問題
========================= */

function nextVictoryVoiceQuestion() {

    victoryVoiceQuestionIndex++;

    // すべての問題を出題したら順番をシャッフル
    if (
        victoryVoiceQuestionIndex >=
        victoryVoiceQuestionOrder.length
    ) {

        victoryVoiceQuestionOrder = shuffleArray(
            victoryVoiceQuestions.map(
                (question, index) => index
            )
        );

        victoryVoiceQuestionIndex = 0;

    }

    loadVictoryVoiceQuestion();

}


/* =========================
   イベント設定
========================= */

// 回答ボタン
document.getElementById(
    "victoryVoice-answer-button"
).addEventListener("click", checkVictoryVoiceAnswer);

// ヒントボタン
document.getElementById(
    "victoryVoice-hint-button"
).addEventListener("click", showNextVictoryVoiceHint);


// 答えを見るボタン
document.getElementById(
    "victoryVoice-show-answer-button"
).addEventListener("click", showVictoryVoiceAnswer);


// 次の問題ボタン
document.getElementById(
    "victoryVoice-next-button"
).addEventListener("click", nextVictoryVoiceQuestion);


// 入力欄
const victoryVoiceInput = document.getElementById(
    "victoryVoice-character-input"
);

// 入力欄をクリックしたとき
victoryVoiceInput.addEventListener("focus", () => {

    filterCharacters("victoryVoice");

});

// 入力したとき
victoryVoiceInput.addEventListener(
    "input",
    filterVictoryVoiceCharacters
);

// Enterキー
victoryVoiceInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        event.preventDefault();

        checkVictoryVoiceAnswer();

    }

});


/* =========================
   初期設定
========================= */

// 問題の順番をシャッフル
victoryVoiceQuestionOrder = shuffleArray(
    victoryVoiceQuestions.map(
        (question, index) => index
    )
);

// 最初の問題を読み込む
loadVictoryVoiceQuestion();