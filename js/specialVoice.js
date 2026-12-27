/* =========================
   宝具ボイスクイズ
========================= */

// 現在の問題
let currentSpecialVoiceQuestion;

// 選択したキャラクター
let selectedSpecialVoiceCharacterId = null;

// 問題の順番
let specialVoiceQuestionOrder = [];

// 現在の問題番号
let specialVoiceQuestionIndex = 0;
// 現在表示しているボイスの数
let specialVoiceHintCount = 1;

// ボイスを順番に並べたもの
let specialVoiceItems = [];


/* =========================
  ボイス一覧を表示
========================= */

function displaySpecialVoiceTable(voiceColumns) {

    const display = document.getElementById(
        "specialVoice-display"
    );

    // ボイスを順番に並べる
    specialVoiceItems = [];

    voiceColumns.forEach((column, columnIndex) => {

        column.voices.forEach((voice, voiceIndex) => {

            specialVoiceItems.push({
                title: column.title,
                columnIndex: columnIndex,
                voice: voice,
                isFirst: voiceIndex === 0
            });

        });

    });

    // 最初の1つだけ表示
    specialVoiceHintCount = 1;

    renderSpecialVoiceHints();

    // ボタンを初期状態に戻す
    const hintButton = document.getElementById(
        "specialVoice-hint-button"
    );

    hintButton.disabled = false;
    hintButton.textContent = "次のヒントを表示";

}


/* =========================
  ボイスを描画
========================= */

function renderSpecialVoiceHints() {

    const display = document.getElementById(
        "specialVoice-display"
    );

    display.innerHTML = "";

    let currentSection = null;

    for (let i = 0; i < specialVoiceHintCount; i++) {

        const item = specialVoiceItems[i];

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

function showNextSpecialVoiceHint() {

    // すべて表示済みなら終了
    if (specialVoiceHintCount >= specialVoiceItems.length) {
        return;
    }

    // 表示するボイスを1つ増やす
    specialVoiceHintCount++;

    renderSpecialVoiceHints();

    // すべて表示したらボタンを無効化
    const hintButton = document.getElementById(
        "specialVoice-hint-button"
    );

    if (specialVoiceHintCount >= specialVoiceItems.length) {

        hintButton.textContent = "ヒントは以上です";
        hintButton.disabled = true;

    }

}


/* =========================
   問題を読み込む
========================= */

function loadSpecialVoiceQuestion() {

    currentSpecialVoiceQuestion =
        specialVoiceQuestions[
            specialVoiceQuestionOrder[specialVoiceQuestionIndex]
        ];

    // ボイス一覧を表示
    displaySpecialVoiceTable(
     currentSpecialVoiceQuestion.voiceColumns
    );

    // 入力欄
    const input = document.getElementById(
        "specialVoice-character-input"
    );

    input.value = "";

    // キャラクター一覧
    const list = document.getElementById(
        "specialVoice-character-list"
    );

    list.hidden = true;

    // 選択状態をリセット
    selectedSpecialVoiceCharacterId = null;

    // ボタン
    document.getElementById(
        "specialVoice-answer-button"
    ).hidden = false;

    document.getElementById(
        "specialVoice-show-answer-button"
    ).hidden = true;

    // 結果表示をリセット
    const result = document.getElementById(
        "specialVoice-result"
    );

    result.hidden = true;

    result.classList.remove(
        "is-correct",
        "is-incorrect"
    );

    document.getElementById(
        "specialVoice-result-message"
    ).textContent = "";

    const resultImage = document.getElementById(
        "specialVoice-result-image"
    );

    resultImage.hidden = true;

    resultImage.removeAttribute("src");

    document.getElementById(
        "specialVoice-next-button"
    ).hidden = true;

    // キャラクター一覧を作成
    createCharacterList(
        "specialVoice",
        selectSpecialVoiceCharacter
    );

}


/* =========================
   キャラクターを選択
========================= */

function selectSpecialVoiceCharacter(character) {

    selectedSpecialVoiceCharacterId = character.id;

    const input = document.getElementById(
        "specialVoice-character-input"
    );

    input.value = character.name;

    // 一覧を閉じる
    document.getElementById(
        "specialVoice-character-list"
    ).hidden = true;

}


/* =========================
   キャラクター検索
========================= */

function filterSpecialVoiceCharacters() {

    // 入力中は選択状態を解除
    selectedSpecialVoiceCharacterId = null;

    filterCharacters("specialVoice");

}


/* =========================
   回答を確認
========================= */

function checkSpecialVoiceAnswer() {

    const result = document.getElementById(
        "specialVoice-result"
    );

    const message = document.getElementById(
        "specialVoice-result-message"
    );

    const resultImage = document.getElementById(
        "specialVoice-result-image"
    );

    // キャラクターが選択されていない場合
    if (!selectedSpecialVoiceCharacterId) {

        alert("キャラクターを選択してください。");

        return;

    }

    // 正解のキャラクターを取得
    const correctCharacter = getCharacter(
        currentSpecialVoiceQuestion.answerId
    );

    result.hidden = false;

    // 正解の場合
    if (
        selectedSpecialVoiceCharacterId ===
        currentSpecialVoiceQuestion.answerId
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
            "specialVoice-answer-button"
        ).hidden = true;

        // 次の問題ボタンを表示
        document.getElementById(
            "specialVoice-next-button"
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
            "specialVoice-show-answer-button"
        ).hidden = false;

    }

}


/* =========================
   答えを見る
========================= */

function showSpecialVoiceAnswer() {

    const correctCharacter = getCharacter(
        currentSpecialVoiceQuestion.answerId
    );

    const result = document.getElementById(
        "specialVoice-result"
    );

    const message = document.getElementById(
        "specialVoice-result-message"
    );

    const resultImage = document.getElementById(
        "specialVoice-result-image"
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
        "specialVoice-answer-button"
    ).hidden = true;

    document.getElementById(
        "specialVoice-show-answer-button"
    ).hidden = true;

    // 次の問題ボタンを表示
    document.getElementById(
        "specialVoice-next-button"
    ).hidden = false;

}


/* =========================
   次の問題
========================= */

function nextSpecialVoiceQuestion() {

    specialVoiceQuestionIndex++;

    // すべての問題を出題したら順番をシャッフル
    if (
        specialVoiceQuestionIndex >=
        specialVoiceQuestionOrder.length
    ) {

        specialVoiceQuestionOrder = shuffleArray(
            specialVoiceQuestions.map(
                (question, index) => index
            )
        );

        specialVoiceQuestionIndex = 0;

    }

    loadSpecialVoiceQuestion();

}


/* =========================
   イベント設定
========================= */

// 回答ボタン
document.getElementById(
    "specialVoice-answer-button"
).addEventListener("click", checkSpecialVoiceAnswer);

// ヒントボタン
document.getElementById(
    "specialVoice-hint-button"
).addEventListener("click", showNextSpecialVoiceHint);


// 答えを見るボタン
document.getElementById(
    "specialVoice-show-answer-button"
).addEventListener("click", showSpecialVoiceAnswer);


// 次の問題ボタン
document.getElementById(
    "specialVoice-next-button"
).addEventListener("click", nextSpecialVoiceQuestion);


// 入力欄
const specialVoiceInput = document.getElementById(
    "specialVoice-character-input"
);

// 入力欄をクリックしたとき
specialVoiceInput.addEventListener("focus", () => {

    filterCharacters("specialVoice");

});

// 入力したとき
specialVoiceInput.addEventListener(
    "input",
    filterSpecialVoiceCharacters
);

// Enterキー
specialVoiceInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        event.preventDefault();

        checkSpecialVoiceAnswer();

    }

});


/* =========================
   初期設定
========================= */

// 問題の順番をシャッフル
specialVoiceQuestionOrder = shuffleArray(
    specialVoiceQuestions.map(
        (question, index) => index
    )
);

// 最初の問題を読み込む
loadSpecialVoiceQuestion();