/* =========================
   プロフィールクイズ
========================= */

// 現在の問題
let profileCurrentQuestion;

// 現在のヒント数
let profileHintCount = 1;

// 選択したキャラクターのID
let profileSelectedCharacterId = null;

// 問題の順番
let profileQuestionOrder = [];

// 現在の問題番号
let profileQuestionIndex = 0;


/* =========================
   問題の読み込み
========================= */

function loadProfileQuestion() {

    // 問題を取得
    profileCurrentQuestion =
        profileQuestions[profileQuestionOrder[profileQuestionIndex]];

    // 状態をリセット
    profileHintCount = 1;
    profileSelectedCharacterId = null;


    // HTMLの要素を取得
    const hintList =
        document.getElementById("profile-hint-list");

    const input =
        document.getElementById("profile-character-input");

    const characterList =
        document.getElementById("profile-character-list");

    const result =
        document.getElementById("profile-result");

    const resultMessage =
        document.getElementById("profile-result-message");

    const resultImage =
        document.getElementById("profile-result-image");

    const answerButton =
        document.getElementById("profile-answer-button");

    const showAnswerButton =
        document.getElementById("profile-show-answer-button");

    const nextButton =
        document.getElementById("profile-next-button");

    const hintButton =
        document.getElementById("profile-hint-button");


    // 画面をリセット
    hintList.innerHTML = "";

    input.value = "";

    characterList.hidden = true;

    result.hidden = true;
    result.classList.remove("is-correct");
    result.classList.remove("is-incorrect");

    resultMessage.textContent = "";

    setImage(resultImage, null);

    answerButton.disabled = false;

    showAnswerButton.hidden = true;

    nextButton.hidden = true;

    hintButton.disabled = false;

    hintButton.textContent = "次のヒントを表示";


    // キャラクター詳細を最初から表示
    const characterDetail = document.createElement("div");

    characterDetail.className = "hint-item";

    characterDetail.textContent =
        profileCurrentQuestion.hints[0];

    hintList.appendChild(characterDetail);


    // キャラクター一覧を作成
    createCharacterList(
        "profile",
        selectProfileCharacter
    );

}

/* =========================
   キャラクター選択
========================= */

function selectProfileCharacter(character) {

    const input =
        document.getElementById("profile-character-input");

    const list =
        document.getElementById("profile-character-list");


    // 選択したキャラクターを記録
    profileSelectedCharacterId = character.id;

    // 入力欄に名前を表示
    input.value = character.name;

    // 一覧を閉じる
    list.hidden = true;
}


/* =========================
   キャラクター検索
========================= */

function filterProfileCharacters() {

    // 手入力された場合は選択状態を解除
    profileSelectedCharacterId = null;

    filterCharacters("profile");
}


/* =========================
   ヒント表示
========================= */

function showNextProfileHint() {

    const hintList =
        document.getElementById("profile-hint-list");

    const hintButton =
        document.getElementById("profile-hint-button");

    const hints = profileCurrentQuestion.hints;


    // すべてのヒントを表示済みなら終了
    if (profileHintCount >= hints.length) {
        return;
    }


    // ヒントを追加
    const hint = document.createElement("div");

    hint.className = "hint-item";

    hint.textContent =
        hints[profileHintCount];

    hintList.appendChild(hint);


    // ヒント数を増やす
    profileHintCount++;


    // ボタンの表示を変更
    if (profileHintCount >= hints.length) {

        hintButton.textContent = "ヒントは以上です";

        hintButton.disabled = true;

    } else {

        hintButton.textContent = "次のヒントを表示";
    }
}


/* =========================
   回答
========================= */

function checkProfileAnswer() {

    const result =
        document.getElementById("profile-result");

    const resultMessage =
        document.getElementById("profile-result-message");

    const resultImage =
        document.getElementById("profile-result-image");

    const answerButton =
        document.getElementById("profile-answer-button");

    const showAnswerButton =
        document.getElementById("profile-show-answer-button");

    const nextButton =
        document.getElementById("profile-next-button");

    const characterList =
        document.getElementById("profile-character-list");


    // キャラクターが選択されていない場合
    if (!profileSelectedCharacterId) {

        result.hidden = false;

        resultMessage.textContent =
            "キャラクターを選択してください。";

        setImage(resultImage, null);

        return;
    }


    // 正解判定
    if (
        profileSelectedCharacterId ===
        profileCurrentQuestion.answerId
    ) {

        // 正解
        const character =
            getCharacter(profileCurrentQuestion.answerId);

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

        resultMessage.textContent = "真名看破ならず...";
        result.classList.remove("is-correct");
        result.classList.add("is-incorrect");

        setImage(resultImage, null);

        showAnswerButton.hidden = false;
    }
}


/* =========================
   答えを見る
========================= */

function showProfileAnswer() {

    const character =
        getCharacter(profileCurrentQuestion.answerId);

    const result =
        document.getElementById("profile-result");

    const resultMessage =
        document.getElementById("profile-result-message");

    const resultImage =
        document.getElementById("profile-result-image");

    const answerButton =
        document.getElementById("profile-answer-button");

    const showAnswerButton =
        document.getElementById("profile-show-answer-button");

    const nextButton =
        document.getElementById("profile-next-button");

    const characterList =
        document.getElementById("profile-character-list");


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

function nextProfileQuestion() {

    profileQuestionIndex++;

    // すべての問題が終わったら順番を再設定
    if (profileQuestionIndex >= profileQuestionOrder.length) {
        profileQuestionOrder =
            shuffleArray(profileQuestions.map((_, index) => index)
        );

        profileQuestionIndex = 0;
    }

    loadProfileQuestion();
}


/* =========================
   イベント設定
========================= */

// ヒントボタン
document
    .getElementById("profile-hint-button")
    .addEventListener("click", showNextProfileHint);


// 回答ボタン
document
    .getElementById("profile-answer-button")
    .addEventListener("click", checkProfileAnswer);


// 答えを見るボタン
document
    .getElementById("profile-show-answer-button")
    .addEventListener("click", showProfileAnswer);


// 次の問題ボタン
document
    .getElementById("profile-next-button")
    .addEventListener("click", nextProfileQuestion);


// 検索欄
const profileInput =
    document.getElementById("profile-character-input");

profileInput.addEventListener("focus", filterProfileCharacters);

profileInput.addEventListener("input", filterProfileCharacters);


// Enterキーでも回答できるようにする
profileInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        checkProfileAnswer();
    }
});


/* =========================
   クイズ開始
========================= */

// 問題をランダムな順番にする
profileQuestionOrder =
    shuffleArray(profileQuestions.map((_, index) => index)
);

// 最初の問題を表示
loadProfileQuestion();