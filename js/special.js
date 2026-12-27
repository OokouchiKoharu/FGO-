/* =========================
   宝具クイズ
========================= */

// 現在の問題
let specialCurrentQuestion = null;

// 選択したキャラクターのID
let specialSelectedCharacterId = null;

// 問題の順番
let specialQuestionOrder = [];

// 現在の問題番号
let specialQuestionIndex = 0;


/* =========================
   問題の読み込み
========================= */

function loadSpecialQuestion() {

    // 問題を取得
    specialCurrentQuestion =
        specialQuestions[specialQuestionOrder[specialQuestionIndex]];

    // 選択状態をリセット
    specialSelectedCharacterId = null;


    // HTMLの要素を取得
    const input =
        document.getElementById("special-character-input");

    const characterList =
        document.getElementById("special-character-list");

    const result =
        document.getElementById("special-result");

    const resultMessage =
        document.getElementById("special-result-message");

    const resultImage =
        document.getElementById("special-result-image");

    const answerButton =
        document.getElementById("special-answer-button");

    const showAnswerButton =
        document.getElementById("special-show-answer-button");

    const nextButton =
        document.getElementById("special-next-button");


    // 宝具の情報を表示
    document.getElementById("special-furigana").textContent =
        specialCurrentQuestion.furigana;

    document.getElementById("special-name").textContent =
        specialCurrentQuestion.name;

    document.getElementById("special-attribute").textContent =
        specialCurrentQuestion.attribute;

    document.getElementById("special-rank").textContent =
        specialCurrentQuestion.rank;

    document.getElementById("special-type").textContent =
        specialCurrentQuestion.type;

    document.getElementById("special-performance").textContent =
        specialCurrentQuestion.performance;


    // 画面をリセット
    input.value = "";

    characterList.hidden = true;

    result.hidden = true;

    result.classList.remove("is-correct");
    result.classList.remove("is-incorrect");

    resultMessage.textContent = "";

    setImage(resultImage, null);

    answerButton.disabled = false;

    showAnswerButton.hidden = true;
    showAnswerButton.disabled = false;

    nextButton.hidden = true;


    // キャラクター一覧を作成
    createCharacterList(
        "special",
        selectSpecialCharacter
    );
}


/* =========================
   キャラクター選択
========================= */

function selectSpecialCharacter(character) {

    const input =
        document.getElementById("special-character-input");

    const list =
        document.getElementById("special-character-list");


    // 選択したキャラクターを記録
    specialSelectedCharacterId = character.id;

    // 入力欄に名前を表示
    input.value = character.name;

    // 一覧を閉じる
    list.hidden = true;
}


/* =========================
   キャラクター検索
========================= */

function filterSpecialCharacters() {

    // 手入力された場合は選択状態を解除
    specialSelectedCharacterId = null;

    filterCharacters("special");
}


/* =========================
   回答
========================= */

function checkSpecialAnswer() {

    const result =
        document.getElementById("special-result");

    const resultMessage =
        document.getElementById("special-result-message");

    const resultImage =
        document.getElementById("special-result-image");

    const answerButton =
        document.getElementById("special-answer-button");

    const showAnswerButton =
        document.getElementById("special-show-answer-button");

    const nextButton =
        document.getElementById("special-next-button");

    const characterList =
        document.getElementById("special-character-list");


    // キャラクターが選択されていない場合
    if (!specialSelectedCharacterId) {

        result.hidden = false;

        resultMessage.textContent =
            "キャラクターを選択してください。";

        result.classList.remove("is-correct");
        result.classList.remove("is-incorrect");

        setImage(resultImage, null);

        return;
    }


    // 正解判定
    if (
        specialSelectedCharacterId ===
        specialCurrentQuestion.answerId
    ) {

        // 正解キャラクターを取得
        const character =
            getCharacter(specialCurrentQuestion.answerId);


        // 正解
        result.hidden = false;

        resultMessage.textContent = "真名看破";

        result.classList.remove("is-incorrect");
        result.classList.add("is-correct");

        setImage(resultImage, character.image);

        answerButton.disabled = true;

        showAnswerButton.hidden = true;

        nextButton.hidden = false;

        characterList.hidden = true;

    } else {

        // 不正解
        result.hidden = false;

        resultMessage.textContent =
            "真名看破ならず...";

        result.classList.remove("is-correct");
        result.classList.add("is-incorrect");

        setImage(resultImage, null);

        showAnswerButton.hidden = false;
    }
}


/* =========================
   答えを見る
========================= */

function showSpecialAnswer() {

    const character =
        getCharacter(specialCurrentQuestion.answerId);

    const result =
        document.getElementById("special-result");

    const resultMessage =
        document.getElementById("special-result-message");

    const resultImage =
        document.getElementById("special-result-image");

    const answerButton =
        document.getElementById("special-answer-button");

    const showAnswerButton =
        document.getElementById("special-show-answer-button");

    const nextButton =
        document.getElementById("special-next-button");

    const characterList =
        document.getElementById("special-character-list");


    // 答えを表示
    result.hidden = false;

    result.classList.remove("is-incorrect");
    result.classList.add("is-correct");

    resultMessage.textContent =
        "真名「" + character.name + "」";

    setImage(resultImage, character.image);

    answerButton.disabled = true;

    showAnswerButton.hidden = true;

    nextButton.hidden = false;

    characterList.hidden = true;
}


/* =========================
   次の問題
========================= */

function nextSpecialQuestion() {

    specialQuestionIndex++;

    // すべての問題が終わったら順番を再設定
    if (
        specialQuestionIndex >=
        specialQuestionOrder.length
    ) {

        specialQuestionOrder =
            shuffleArray(
                specialQuestions.map((_, index) => index)
            );

        specialQuestionIndex = 0;
    }

    loadSpecialQuestion();
}


/* =========================
   イベント設定
========================= */

// 回答ボタン
document
    .getElementById("special-answer-button")
    .addEventListener("click", checkSpecialAnswer);


// 答えを見るボタン
document
    .getElementById("special-show-answer-button")
    .addEventListener("click", showSpecialAnswer);


// 次の問題ボタン
document
    .getElementById("special-next-button")
    .addEventListener("click", nextSpecialQuestion);


// 検索欄
const specialInput =
    document.getElementById("special-character-input");

specialInput.addEventListener(
    "focus",
    filterSpecialCharacters
);

specialInput.addEventListener(
    "input",
    filterSpecialCharacters
);


// Enterキーでも回答できるようにする
specialInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        checkSpecialAnswer();
    }
});


/* =========================
   クイズ開始
========================= */

// 問題をランダムな順番にする
specialQuestionOrder =
    shuffleArray(
        specialQuestions.map((_, index) => index)
    );


// 最初の問題を表示
loadSpecialQuestion();