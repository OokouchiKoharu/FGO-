/* =========================
   共通処理
   ※全クイズで使用する
========================= */


/* =========================
   キャラクター関連
========================= */

// IDからキャラクターを探す
function getCharacter(id) {
    return characters.find(character => character.id === id);
}


// キャラクターの画像を設定する
function setImage(element, path) {

    if (path) {
        element.src = path;
        element.hidden = false;

    } else {
        element.removeAttribute("src");
        element.hidden = true;
    }
}


/* =========================
   配列関連
========================= */

// 配列をランダムな順番にする
function shuffleArray(array) {

    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {

        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


/* =========================
   キャラクター一覧
========================= */

// キャラクター一覧を作成する
function createCharacterList(prefix, onSelect) {

    const list = document.getElementById(
        `${prefix}-character-list`
    );

    list.innerHTML = "";

    characters.forEach(character => {

        const item = document.createElement("div");

        item.className = "character-item";

        item.dataset.id = character.id;


        // アイコン画像
        const icon = document.createElement("img");

        icon.src = character.icon;

        icon.alt = "";


        // キャラクター名
        const name = document.createElement("span");

        name.textContent = character.name;


        // 一覧に追加
        item.appendChild(icon);

        item.appendChild(name);


        // キャラクターを選択したとき
        item.addEventListener("click", () => {

            onSelect(character);

        });

        list.appendChild(item);

    });
}


/* =========================
   キャラクター検索
========================= */

// 入力した文字でキャラクターを絞り込む
function filterCharacters(prefix) {
    const input = document.getElementById(`${prefix}-character-input`);
    const list = document.getElementById(`${prefix}-character-list`);
    const searchText = input.value.trim().toLowerCase();

    list.hidden = false;

    const items = list.querySelectorAll(".character-item");

    items.forEach(item => {
        const character = getCharacter(item.dataset.id);

        // キャラクター名で検索
        const nameMatches = character.name.toLowerCase().includes(searchText);

        // 別名・コードネームで検索
        const aliasMatches = (character.aliases || []).some(alias =>
            alias.toLowerCase().includes(searchText)
        );

        // 名前または別名が一致すれば表示
        item.hidden = !(nameMatches || aliasMatches);
    });
}
/* =========================
   クイズ一覧メニュー
========================= */

const menuButton = document.getElementById("menu-button");
const quizMenu = document.getElementById("quiz-menu");

if (menuButton && quizMenu) {

    menuButton.addEventListener("click", () => {

        quizMenu.hidden = !quizMenu.hidden;

    });

}