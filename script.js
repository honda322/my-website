// ========================================
// 1. LANGUAGE SETTINGS
// 言語設定
// ========================================

const translations = {

    // JAPANESE
    ja: {
        navAbout: "プロフィール",
        navHobbies: "趣味",
        navUniversity: "大学生活",
        navProjects: "制作サイト",
        navMiyazaki: "宮崎県の紹介",

        heroText: "学びと新しい挑戦を通して、自分の可能性を広げています。",
        heroButton: "プロフィールを見る ↓",

        aboutTitle: "自己紹介",
        aboutLead: "はじめまして。桑畑弘徳です。",
        aboutText: "現在、台湾の大学に通っています。日々の学びやさまざまな経験を通して、専門知識だけでなく、新しい視点や考え方も身につけたいと考えています。",

        factName: "名前",
        factStudy: "在学",
        factStudyValue: "台湾の大学",
        factGrad: "卒業予定",
        factGradValue: "2027年6月",

        hobbiesTitle: "趣味・興味",
        hobbiesIntro: "知識を深めることも、体を動かすことも好きです。現在、特に関心を持っていることを紹介します。",

        englishTitle: "英語の勉強",
        englishText: "語彙や文法、自然な表現を学び、英語でより円滑にコミュニケーションできる力を伸ばしています。",

        programmingTitle: "プログラミング",
        programmingText: "コードを書きながら仕組みを理解し、自分のアイデアを実際に動くものにすることに面白さを感じています。",

        accountingTitle: "会計の勉強",
        accountingText: "会計の基礎を学び、企業のお金の流れや経営活動を数字から理解することに取り組んでいます。",

        sportsTitle: "スポーツ",
        sportsText: "バドミントンをはじめ、さまざまなスポーツを楽しんでいます。体を動かすことは良い気分転換にもなっています。",

        universityTitle: "台湾での大学生活",
        universityText: "現在は台湾の大学で学んでいます。授業や日常生活を通して、専門分野の知識に加え、異なる文化や価値観に触れる経験も重ねています。2027年6月の卒業を予定しており、残りの学生生活も一日一日を大切に過ごしたいと思っています。",

        graduationLabel: "EXPECTED GRADUATION",
        graduationDate: "JUNE 2027",

        projectsTitle: "制作したWebサイト",
        projectsIntro: "これまでに制作したWebサイトを紹介します。今後も新しい作品を随時追加していく予定です。",
        projectOpen: "サイトを見る ↗",
        projectUnavailable: "URL未設定",

        miyazakiTitle: "宮崎県の紹介",
        miyazakiIntro: "宮崎県は九州の南東部に位置し、温暖な気候と豊かな自然に恵まれた地域です。美しい海岸線や渓谷、地域に根付いた食文化など、さまざまな魅力があります。",

        natureTag: "NATURE",
        takachihoTitle: "高千穂峡",
        takachihoText: "柱状節理の断崖と渓谷を流れる滝が印象的な景勝地です。遊歩道から景色を眺めたり、貸しボートで水面から渓谷を楽しんだりできます。",

        foodTag: "FOOD CULTURE",
        foodTitle: "宮崎の食文化",
        foodText: "チキン南蛮や地鶏料理など、宮崎ならではの味を楽しめます。自然の恵みを生かした食材や郷土料理も、県の大きな魅力の一つです。",

        miyazakiNote: "自然、食、観光など、宮崎県には訪れる人を惹きつける多彩な魅力があります。"
    },


    // TRADITIONAL CHINESE
    zh: {
        navAbout: "關於我",
        navHobbies: "興趣",
        navUniversity: "大學生活",
        navProjects: "作品網站",
        navMiyazaki: "宮崎縣介紹",

        heroText: "透過學習與不斷挑戰，持續拓展自己的可能性。",
        heroButton: "查看個人簡介 ↓",

        aboutTitle: "自我介紹",
        aboutLead: "你好，很高興認識你！我是桑畑弘德。",
        aboutText: "目前我在台灣的大學就讀。透過每天的學習與各種經驗，我希望不只累積專業知識，也能培養更多元的觀點與思考方式。",

        factName: "姓名",
        factStudy: "就讀地點",
        factStudyValue: "台灣的大學",
        factGrad: "預計畢業",
        factGradValue: "2027年6月",

        hobbiesTitle: "興趣與嗜好",
        hobbiesIntro: "我喜歡學習新知識，也喜歡透過運動活動身體。以下介紹目前特別感興趣的領域。",

        englishTitle: "英文學習",
        englishText: "我持續學習英文單字、文法及自然的表達方式，希望提升英文能力，讓溝通更加流暢。",

        programmingTitle: "程式設計",
        programmingText: "我喜歡透過撰寫程式了解系統的運作方式，並將自己的想法轉化成實際可運作的成果。",

        accountingTitle: "會計學習",
        accountingText: "我持續學習會計基礎，希望能透過數字了解企業的資金流動與經營活動。",

        sportsTitle: "各種運動",
        sportsText: "我喜歡打羽球，也享受各種不同的運動。運動能幫助我轉換心情，讓生活更加充實。",

        universityTitle: "在台灣的大學生活",
        universityText: "目前我在台灣的大學就讀。除了專業領域的知識，也透過課堂與日常生活接觸不同文化及價值觀。預計於2027年6月畢業，希望能珍惜剩下的大學時光，讓每一天都過得充實。",

        graduationLabel: "預計畢業時間",
        graduationDate: "2027年6月",

        projectsTitle: "我製作的網站",
        projectsIntro: "以下介紹我至今製作的網站。未來也會持續新增作品。",
        projectOpen: "前往網站 ↗",
        projectUnavailable: "尚未設定網址",

        miyazakiTitle: "宮崎縣介紹",
        miyazakiIntro: "宮崎縣位於日本九州東南部，氣候溫暖，擁有豐富的自然景觀。從美麗的海岸線、壯觀的峽谷，到具有地方特色的飲食文化，都展現出宮崎縣的多元魅力。",

        natureTag: "自然景觀",
        takachihoTitle: "高千穗峽",
        takachihoText: "高千穗峽以柱狀節理的峭壁與峽谷中的瀑布聞名。遊客可以沿著步道欣賞景色，也能搭乘划船從水面近距離感受峽谷之美。",

        foodTag: "飲食文化",
        foodTitle: "宮崎的飲食文化",
        foodText: "宮崎有許多具有代表性的地方料理，例如南蠻雞與地雞料理。善用當地食材的美食及傳統料理，也是宮崎縣的重要魅力之一。",

        miyazakiNote: "從自然景觀、美食到觀光景點，宮崎縣擁有許多值得探索的特色。"
    },


    // ENGLISH
    en: {
        navAbout: "About Me",
        navHobbies: "Hobbies",
        navUniversity: "University",
        navProjects: "My Projects",
        navMiyazaki: "About Miyazaki",

        heroText: "I keep expanding my horizons through learning and new challenges.",
        heroButton: "Explore my profile ↓",

        aboutTitle: "About Me",
        aboutLead: "Hello, nice to meet you. I'm Kuwabata Hironori.",
        aboutText: "I am currently attending a university in Taiwan. Through my studies and everyday experiences, I hope to develop not only academic knowledge but also new perspectives and ways of thinking.",

        factName: "Name",
        factStudy: "Studying at",
        factStudyValue: "A university in Taiwan",
        factGrad: "Graduation",
        factGradValue: "June 2027",

        hobbiesTitle: "Hobbies & Interests",
        hobbiesIntro: "I enjoy both expanding my knowledge and staying active. Here are some of the areas I am especially interested in.",

        englishTitle: "Learning English",
        englishText: "I study vocabulary, grammar, and natural expressions to improve my ability to communicate smoothly in English.",

        programmingTitle: "Programming",
        programmingText: "I enjoy understanding how things work through code and turning my ideas into practical, working projects.",

        accountingTitle: "Studying Accounting",
        accountingText: "I am learning the fundamentals of accounting to better understand business activities and how money flows through companies.",

        sportsTitle: "Sports",
        sportsText: "I enjoy badminton as well as a variety of other sports. Staying active is also a great way for me to refresh my mind.",

        universityTitle: "University Life in Taiwan",
        universityText: "I am currently studying at a university in Taiwan. Along with gaining knowledge in my field, I am learning about different cultures and perspectives through classes and everyday life. I expect to graduate in June 2027 and hope to make the most of my remaining time as a student.",

        graduationLabel: "EXPECTED GRADUATION",
        graduationDate: "JUNE 2027",

        projectsTitle: "Websites I've Created",
        projectsIntro: "Here are some websites I have created. I plan to add more projects in the future.",
        projectOpen: "Visit Website ↗",
        projectUnavailable: "URL not available",

        miyazakiTitle: "Discover Miyazaki",
        miyazakiIntro: "Located in southeastern Kyushu, Miyazaki Prefecture is known for its mild climate and rich natural environment. Its scenic coastline, dramatic gorges, and distinctive local food culture are among its many attractions.",

        natureTag: "NATURE",
        takachihoTitle: "Takachiho Gorge",
        takachihoText: "Takachiho Gorge is famous for its columnar rock cliffs and waterfall flowing through the valley. Visitors can enjoy the scenery from walking paths or take a rental boat to experience the gorge from the water.",

        foodTag: "FOOD CULTURE",
        foodTitle: "Miyazaki Food",
        foodText: "Miyazaki is known for local specialties such as chicken nanban and dishes made with local chicken. Regional cuisine and ingredients that make the most of the area's natural bounty are an important part of its appeal.",

        miyazakiNote: "From beautiful landscapes and local cuisine to sightseeing spots, Miyazaki offers plenty to discover."
    }

};


// ========================================
// 2. PROJECT DATA
// 制作したWebサイトの情報
// ========================================

/*
    新しいWebサイトを追加するときは、
    この projects の中にデータを追加してください。

    title       : サイト名
    subtitle    : 英語名など
    description : 日本語・繁體中文・英語の紹介文
    url         : 公開URL
*/

const projects = [

    {
        title: "注音學習網站",

        subtitle: "Bopomofo Learning Platform",

        description: {
            ja: "台湾の注音符号37個を学習できるWebサイトです。各記号の解説やクイズ機能を備えており、楽しみながら注音を学習できます。",

            zh: "提供台灣37個注音符號的學習平台，包含符號說明及測驗功能，讓使用者能透過互動方式學習注音。",

            en: "A learning platform for the 37 Taiwanese Bopomofo symbols, featuring explanations and interactive quizzes."
        },

        url: "https://honda322.github.io/zhuyin-typing/"
    },

    {
        title: "華語書寫",

        subtitle: "nothing",

        description: {
            ja: "nothing",

            zh: "nothing",

            en: "nothing"
        },

        url: ""
    }
    /*
    {
        title: "注音打字練習",

        subtitle: "Zhuyin Typing Practice",

        description: {
            ja: "注音キーボードを使って中国語のタイピングを練習できるWebサイトです。入力の正確率やミスの回数、練習時間などを確認できます。",

            zh: "透過注音鍵盤練習中文打字，並可查看輸入正確率、錯誤次數及練習時間。",

            en: "A Chinese typing practice website using the Zhuyin keyboard, with accuracy, error count, and practice time tracking."
        },

        url: ""
    }
    */

];


// ========================================
// 3. PROJECT DISPLAY
// 制作サイトを画面に表示する
// ========================================

function renderProjects(language) {

    const container = document.getElementById("projectsList");

    // 以前のカードを削除
    container.innerHTML = "";

    // 制作サイトを1つずつ表示
    projects.forEach((project, index) => {

        const card = document.createElement("article");
        card.className = "project-card";


        // プロジェクト番号
        const number = document.createElement("div");

        number.className = "project-number";

        number.textContent =
            `PROJECT ${String(index + 1).padStart(2, "0")}`;


        // カードの内容
        const content = document.createElement("div");

        content.className = "project-content";


        // サイト名
        const title = document.createElement("h3");

        title.textContent = project.title;


        // 英語名
        const subtitle = document.createElement("p");

        subtitle.className = "project-subtitle";

        subtitle.textContent = project.subtitle;


        // 紹介文
        const description = document.createElement("p");

        description.className = "project-description";

        description.textContent =
            project.description[language] || project.description.ja;


        // URLが設定されているか確認
        if (project.url && project.url.trim() !== "") {

            const link = document.createElement("a");

            link.href = project.url;

            link.target = "_blank";

            link.rel = "noopener noreferrer";

            link.className = "project-link";

            link.textContent =
                translations[language].projectOpen;

            content.appendChild(link);

        } else {

            const unavailable = document.createElement("span");

            unavailable.className = "project-link disabled";

            unavailable.textContent =
                translations[language].projectUnavailable;

            content.appendChild(unavailable);

        }


        // カードに情報を追加
        content.prepend(description);

        content.prepend(subtitle);

        content.prepend(title);

        card.appendChild(number);

        card.appendChild(content);

        container.appendChild(card);

    });

}


// ========================================
// 4. LANGUAGE SWITCHING
// 言語を切り替える
// ========================================

const languageSelect = document.getElementById("language");


function setLanguage(language) {

    const dictionary =
        translations[language] || translations.ja;


    // data-i18nが設定されたHTMLを翻訳
    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (dictionary[key] !== undefined) {

            element.textContent = dictionary[key];

        }

    });


    // HTMLの言語設定を変更
    document.documentElement.lang =
        language === "zh" ? "zh-Hant" : language;


    // 選択した言語を保存
    languageSelect.value = language;

    localStorage.setItem("preferredLanguage", language);


    // 制作サイトの紹介文も更新
    renderProjects(language);

}


// 言語選択時の処理
languageSelect.addEventListener("change", event => {

    setLanguage(event.target.value);

});


// ========================================
// 5. INITIAL SETTINGS
// 初期設定
// ========================================

// 前回選択した言語を読み込む
const savedLanguage =
    localStorage.getItem("preferredLanguage") || "ja";

// 言語を設定
setLanguage(savedLanguage);

// フッターの年を自動設定
document.getElementById("year").textContent =
    new Date().getFullYear();