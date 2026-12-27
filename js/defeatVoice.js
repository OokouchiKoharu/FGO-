/* =========================
   敗北ボイスクイズ
========================= */

// 現在の問題
let currentDefeatVoiceQuestion;

// 選択したキャラクター
let selectedDefeatVoiceCharacterId = null;

// 問題の順番
let defeatVoiceQuestionOrder = [];

// 現在の問題番号
let defeatVoiceQuestionIndex = 0;

// 現在表示しているボイスの数
let defeatVoiceHintCount = 1;

// ボイスを順番に並べたもの
let defeatVoiceItems = [];


/* =========================
  ボイス一覧を表示
========================= */

function displayDefeatVoiceTable(voiceColumns) {

    const display = document.getElementById(
        "defeatVoice-display"
    );

    // ボイスを順番に並べる
    defeatVoiceItems = [];

    voiceColumns.forEach((column, columnIndex) => {

        column.voices.forEach((voice, voiceIndex) => {

            defeatVoiceItems.push({
                title: column.title,
                columnIndex: columnIndex,
                voice: voice,
                isFirst: voiceIndex === 0
            });

        });

    });

    // 最初の1つだけ表示
    defeatVoiceHintCount = 1;

    renderDefeatVoiceHints();

    // ボタンを初期状態に戻す
    const hintButton = document.getElementById(
        "defeatVoice-hint-button"
    );

    hintButton.disabled = false;
    hintButton.textContent = "次のヒントを表示";

}
function renderDefeatVoiceHints() {

    const display = document.getElementById(
        "defeatVoice-display"
    );

    display.innerHTML = "";

    let currentSection = null;

    for (let i = 0; i < defeatVoiceHintCount; i++) {

        const item = defeatVoiceItems[i];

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


function showNextDefeatVoiceHint() {

    // すべて表示済みなら終了
    if (defeatVoiceHintCount >= defeatVoiceItems.length) {
        return;
    }

    // 表示するボイスを1つ増やす
    defeatVoiceHintCount++;

    renderDefeatVoiceHints();

    // すべて表示したらボタンを無効化
    const hintButton = document.getElementById(
        "defeatVoice-hint-button"
    );

    if (defeatVoiceHintCount >= defeatVoiceItems.length) {

        hintButton.textContent = "ヒントは以上です";
        hintButton.disabled = true;

    }

}


/* =========================
   問題を読み込む
========================= */

function loadDefeatVoiceQuestion() {

    currentDefeatVoiceQuestion =
        defeatVoiceQuestions[
            defeatVoiceQuestionOrder[defeatVoiceQuestionIndex]
        ];

    // ボイス一覧を表示
    displayDefeatVoiceTable(
     currentDefeatVoiceQuestion.voiceColumns
    );

    // 入力欄
    const input = document.getElementById(
        "defeatVoice-character-input"
    );

    input.value = "";

    // キャラクター一覧
    const list = document.getElementById(
        "defeatVoice-character-list"
    );

    list.hidden = true;

    // 選択状態をリセット
    selectedDefeatVoiceCharacterId = null;

    // ボタン
    document.getElementById(
        "defeatVoice-answer-button"
    ).hidden = false;

    document.getElementById(
        "defeatVoice-show-answer-button"
    ).hidden = true;

    // 結果表示をリセット
    const result = document.getElementById(
        "defeatVoice-result"
    );

    result.hidden = true;

    result.classList.remove(
        "is-correct",
        "is-incorrect"
    );

    document.getElementById(
        "defeatVoice-result-message"
    ).textContent = "";

    const resultImage = document.getElementById(
        "defeatVoice-result-image"
    );

    resultImage.hidden = true;

    resultImage.removeAttribute("src");

    document.getElementById(
        "defeatVoice-next-button"
    ).hidden = true;

    // キャラクター一覧を作成
    createCharacterList(
        "defeatVoice",
        selectDefeatVoiceCharacter
    );

}


/* =========================
   キャラクターを選択
========================= */

function selectDefeatVoiceCharacter(character) {

    selectedDefeatVoiceCharacterId = character.id;

    const input = document.getElementById(
        "defeatVoice-character-input"
    );

    input.value = character.name;

    // 一覧を閉じる
    document.getElementById(
        "defeatVoice-character-list"
    ).hidden = true;

}


/* =========================
   キャラクター検索
========================= */

function filterDefeatVoiceCharacters() {

    // 入力中は選択状態を解除
    selectedDefeatVoiceCharacterId = null;

    filterCharacters("defeatVoice");

}


/* =========================
   回答を確認
========================= */

function checkDefeatVoiceAnswer() {

    const result = document.getElementById(
        "defeatVoice-result"
    );

    const message = document.getElementById(
        "defeatVoice-result-message"
    );

    const resultImage = document.getElementById(
        "defeatVoice-result-image"
    );

    // キャラクターが選択されていない場合
    if (!selectedDefeatVoiceCharacterId) {

        alert("キャラクターを選択してください。");

        return;

    }

    // 正解のキャラクターを取得
    const correctCharacter = getCharacter(
        currentDefeatVoiceQuestion.answerId
    );

    result.hidden = false;

    // 正解の場合
    if (
        selectedDefeatVoiceCharacterId ===
        currentDefeatVoiceQuestion.answerId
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
            "defeatVoice-answer-button"
        ).hidden = true;

        // 次の問題ボタンを表示
        document.getElementById(
            "defeatVoice-next-button"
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
            "defeatVoice-show-answer-button"
        ).hidden = false;

    }

}


/* =========================
   答えを見る
========================= */

function showDefeatVoiceAnswer() {

    const correctCharacter = getCharacter(
        currentDefeatVoiceQuestion.answerId
    );

    const result = document.getElementById(
        "defeatVoice-result"
    );

    const message = document.getElementById(
        "defeatVoice-result-message"
    );

    const resultImage = document.getElementById(
        "defeatVoice-result-image"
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
        "defeatVoice-answer-button"
    ).hidden = true;

    document.getElementById(
        "defeatVoice-show-answer-button"
    ).hidden = true;

    // 次の問題ボタンを表示
    document.getElementById(
        "defeatVoice-next-button"
    ).hidden = false;

}


/* =========================
   次の問題
========================= */

function nextDefeatVoiceQuestion() {

    defeatVoiceQuestionIndex++;

    // すべての問題を出題したら順番をシャッフル
    if (
        defeatVoiceQuestionIndex >=
        defeatVoiceQuestionOrder.length
    ) {

        defeatVoiceQuestionOrder = shuffleArray(
            defeatVoiceQuestions.map(
                (question, index) => index
            )
        );

        defeatVoiceQuestionIndex = 0;

    }

    loadDefeatVoiceQuestion();

}


/* =========================
   イベント設定
========================= */

// 回答ボタン
document.getElementById(
    "defeatVoice-answer-button"
).addEventListener("click", checkDefeatVoiceAnswer);

// ヒントボタン
document.getElementById(
    "defeatVoice-hint-button"
).addEventListener("click", showNextDefeatVoiceHint);


// 答えを見るボタン
document.getElementById(
    "defeatVoice-show-answer-button"
).addEventListener("click", showDefeatVoiceAnswer);


// 次の問題ボタン
document.getElementById(
    "defeatVoice-next-button"
).addEventListener("click", nextDefeatVoiceQuestion);


// 入力欄
const defeatVoiceInput = document.getElementById(
    "defeatVoice-character-input"
);

// 入力欄をクリックしたとき
defeatVoiceInput.addEventListener("focus", () => {

    filterCharacters("defeatVoice");

});

// 入力したとき
defeatVoiceInput.addEventListener(
    "input",
    filterDefeatVoiceCharacters
);

// Enterキー
defeatVoiceInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        event.preventDefault();

        checkDefeatVoiceAnswer();

    }

});


/* =========================
   初期設定
========================= */

// 問題の順番をシャッフル
defeatVoiceQuestionOrder = shuffleArray(
    defeatVoiceQuestions.map(
        (question, index) => index
    )
);

// 最初の問題を読み込む
loadDefeatVoiceQuestion();