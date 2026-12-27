/* =========================
   スキルクイズ
========================= */

// 現在の問題
let abilityCurrentQuestion;

// 選択したキャラクターのID
let abilitySelectedCharacterId = null;

// 問題の順番
let abilityQuestionOrder = [];

// 現在の問題番号
let abilityQuestionIndex = 0;


/* =========================
   問題の読み込み
========================= */

function loadAbilityQuestion() {

    abilityCurrentQuestion =
        abilityQuestionOrder[abilityQuestionIndex];

    abilitySelectedCharacterId = null;


    // HTMLの要素を取得

    const questionImage =
        document.getElementById("ability-question-image");

    const input =
        document.getElementById("ability-character-input");

    const characterList =
        document.getElementById("ability-character-list");

    const result =
        document.getElementById("ability-result");

    const resultMessage =
        document.getElementById("ability-result-message");

    const resultImage =
        document.getElementById("ability-result-image");

    const answerButton =
        document.getElementById("ability-answer-button");

    const showAnswerButton =
        document.getElementById("ability-show-answer-button");

    const nextButton =
        document.getElementById("ability-next-button");


   // 問題を表示
const skillsContainer =
    document.getElementById("ability-skills");

// 前の問題の表示を消す
skillsContainer.innerHTML = "";

// 3つのスキルを順番に表示
abilityCurrentQuestion.skills.forEach((skill) => {

    const skillElement = document.createElement("div");

    skillElement.classList.add("ability-item");

    skillElement.innerHTML = `
    <div class="ability-name">${skill.name}</div>
    <div class="ability-description">${skill.description}</div>
    `;

    skillsContainer.appendChild(skillElement);

});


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

    nextButton.hidden = true;


    // キャラクター一覧を作成
    createCharacterList(
        "ability",
        selectAbilityCharacter
    );
}


/* =========================
   キャラクター選択
========================= */

function selectAbilityCharacter(character) {

    const input =
        document.getElementById("ability-character-input");

    const list =
        document.getElementById("ability-character-list");


    abilitySelectedCharacterId = character.id;

    input.value = character.name;

    list.hidden = true;
}


/* =========================
   キャラクター検索
========================= */

function filterAbilityCharacters() {

    // 手入力された場合は選択状態を解除
    abilitySelectedCharacterId = null;

    filterCharacters("ability");
}


/* =========================
   回答
========================= */

function checkAbilityAnswer() {

    const result =
        document.getElementById("ability-result");

    const resultMessage =
        document.getElementById("ability-result-message");

    const resultImage =
        document.getElementById("ability-result-image");

    const answerButton =
        document.getElementById("ability-answer-button");

    const showAnswerButton =
        document.getElementById("ability-show-answer-button");

    const nextButton =
        document.getElementById("ability-next-button");

    const characterList =
        document.getElementById("ability-character-list");


    // キャラクターが選択されていない場合
    if (!abilitySelectedCharacterId) {

        result.hidden = false;

        resultMessage.textContent =
            "キャラクターを選択してください。";

        setImage(resultImage, null);

        return;
    }


    // 正解判定
    if (
        abilitySelectedCharacterId ===
        abilityCurrentQuestion.answerId
    ) {

        const character =
            getCharacter(abilityCurrentQuestion.answerId);

        result.hidden = false;

        result.classList.remove("is-incorrect");
        result.classList.add("is-correct");

        resultMessage.textContent = "真名看破";

        setImage(resultImage, character.image);

        answerButton.disabled = true;

        showAnswerButton.hidden = true;

        nextButton.hidden = false;

        characterList.hidden = true;

    } else {

        result.hidden = false;

        result.classList.remove("is-correct");
        result.classList.add("is-incorrect");


        resultMessage.textContent =
            "真名看破ならず...";

        setImage(resultImage, null);

        showAnswerButton.hidden = false;
    }
}


/* =========================
   答えを見る
========================= */

function showAbilityAnswer() {

    const character =
        getCharacter(abilityCurrentQuestion.answerId);

    const result =
        document.getElementById("ability-result");

    const resultMessage =
        document.getElementById("ability-result-message");

    const resultImage =
        document.getElementById("ability-result-image");

    const answerButton =
        document.getElementById("ability-answer-button");

    const showAnswerButton =
        document.getElementById("ability-show-answer-button");

    const nextButton =
        document.getElementById("ability-next-button");

    const characterList =
        document.getElementById("ability-character-list");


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

function nextAbilityQuestion() {

    abilityQuestionIndex++;

    // すべての問題が終わったら順番を再設定
    if (abilityQuestionIndex >= abilityQuestionOrder.length) {

        abilityQuestionOrder =
            shuffleArray(abilityQuestions);

        abilityQuestionIndex = 0;
    }

    loadAbilityQuestion();
}


/* =========================
   イベント設定
========================= */

// 回答ボタン
document
    .getElementById("ability-answer-button")
    .addEventListener("click", checkAbilityAnswer);


// 答えを見るボタン
document
    .getElementById("ability-show-answer-button")
    .addEventListener("click", showAbilityAnswer);


// 次の問題ボタン
document
    .getElementById("ability-next-button")
    .addEventListener("click", nextAbilityQuestion);


// 検索欄
const abilityInput =
    document.getElementById("ability-character-input");

abilityInput.addEventListener("focus", filterAbilityCharacters);

abilityInput.addEventListener("input", filterAbilityCharacters);


// Enterキーでも回答できるようにする
abilityInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        checkAbilityAnswer();
    }
});


/* =========================
   クイズ開始
========================= */

// 問題をランダムな順番にする
abilityQuestionOrder =
    shuffleArray(abilityQuestions);

// 最初の問題を表示
loadAbilityQuestion();