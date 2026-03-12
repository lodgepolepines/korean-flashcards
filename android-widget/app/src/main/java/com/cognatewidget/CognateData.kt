package com.cognatewidget

data class CognateWord(
    val hanzi: String,
    val hangul: String,
    val pinyin: String,
    val english: String
)

/**
 * Chinese-Korean cognate words (同源词/동원어).
 * These share the same Chinese character (Hanzi/Hanja) origins.
 */
val COGNATE_WORDS = listOf(
    // Education & Academia
    CognateWord("学生", "학생", "xuéshēng", "student"),
    CognateWord("先生", "선생", "xiānshēng", "teacher"),
    CognateWord("大学", "대학", "dàxué", "university"),
    CognateWord("教育", "교육", "jiàoyù", "education"),
    CognateWord("教科书", "교과서", "jiàokēshū", "textbook"),
    CognateWord("文法", "문법", "wénfǎ", "grammar"),
    CognateWord("图书馆", "도서관", "túshūguǎn", "library"),
    CognateWord("教室", "교실", "jiàoshì", "classroom"),
    CognateWord("词汇", "어휘", "cíhuì", "vocabulary"),
    CognateWord("文章", "문장", "wénzhāng", "sentence; article"),
    CognateWord("名词", "명사", "míngcí", "noun"),
    CognateWord("动词", "동사", "dòngcí", "verb"),
    CognateWord("考试", "고시", "kǎoshì", "exam"),
    CognateWord("毕业", "졸업", "bìyè", "graduation"),
    CognateWord("入学", "입학", "rùxué", "enrollment"),

    // Nature & Weather
    CognateWord("气温", "기온", "qìwēn", "temperature"),
    CognateWord("天气", "천기", "tiānqì", "weather"),
    CognateWord("暴雨", "폭우", "bàoyǔ", "heavy rain"),
    CognateWord("暴雪", "폭설", "bàoxuě", "heavy snowfall"),
    CognateWord("山", "산", "shān", "mountain"),
    CognateWord("江", "강", "jiāng", "river"),
    CognateWord("海", "해", "hǎi", "sea; ocean"),
    CognateWord("自然", "자연", "zìrán", "nature"),
    CognateWord("动物", "동물", "dòngwù", "animal"),
    CognateWord("植物", "식물", "zhíwù", "plant"),

    // Time & Calendar
    CognateWord("时间", "시간", "shíjiān", "time"),
    CognateWord("期间", "기간", "qījiān", "period; duration"),
    CognateWord("月曜日", "월요일", "yuèyàorì", "Monday"),
    CognateWord("年", "년", "nián", "year"),
    CognateWord("未来", "미래", "wèilái", "future"),
    CognateWord("过去", "과거", "guòqù", "the past"),
    CognateWord("现在", "현재", "xiànzài", "present; now"),

    // People & Society
    CognateWord("家族", "가족", "jiāzú", "family"),
    CognateWord("父母", "부모", "fùmǔ", "parents"),
    CognateWord("兄弟", "형제", "xiōngdì", "brothers"),
    CognateWord("朋友", "친구", "péngyǒu", "friend"),
    CognateWord("人间", "인간", "rénjiān", "human being"),
    CognateWord("社会", "사회", "shèhuì", "society"),
    CognateWord("国家", "국가", "guójiā", "nation; country"),
    CognateWord("政府", "정부", "zhèngfǔ", "government"),
    CognateWord("经济", "경제", "jīngjì", "economy"),
    CognateWord("文化", "문화", "wénhuà", "culture"),
    CognateWord("历史", "역사", "lìshǐ", "history"),
    CognateWord("世界", "세계", "shìjiè", "world"),
    CognateWord("民族", "민족", "mínzú", "ethnic group; people"),

    // Daily Life
    CognateWord("食堂", "식당", "shítáng", "restaurant; dining hall"),
    CognateWord("料理", "요리", "liàolǐ", "cooking; cuisine"),
    CognateWord("音乐", "음악", "yīnyuè", "music"),
    CognateWord("电话", "전화", "diànhuà", "telephone"),
    CognateWord("新闻", "신문", "xīnwén", "news; newspaper"),
    CognateWord("运动", "운동", "yùndòng", "exercise; sports"),
    CognateWord("旅行", "여행", "lǚxíng", "travel"),
    CognateWord("医院", "병원", "yīyuàn", "hospital"),
    CognateWord("银行", "은행", "yínháng", "bank"),
    CognateWord("公园", "공원", "gōngyuán", "park"),
    CognateWord("约束", "약속", "yuēshù", "promise; appointment"),

    // Abstract Concepts
    CognateWord("幸福", "행복", "xìngfú", "happiness"),
    CognateWord("感谢", "감사", "gǎnxiè", "gratitude; thanks"),
    CognateWord("注意", "주의", "zhùyì", "attention; caution"),
    CognateWord("准备", "준비", "zhǔnbèi", "preparation"),
    CognateWord("安全", "안전", "ānquán", "safety"),
    CognateWord("问题", "문제", "wèntí", "problem; question"),
    CognateWord("关系", "관계", "guānxì", "relationship"),
    CognateWord("经验", "경험", "jīngyàn", "experience"),
    CognateWord("意见", "의견", "yìjiàn", "opinion"),
    CognateWord("理由", "이유", "lǐyóu", "reason"),
    CognateWord("努力", "노력", "nǔlì", "effort"),
    CognateWord("成功", "성공", "chénggōng", "success"),
    CognateWord("可能", "가능", "kěnéng", "possibility"),
    CognateWord("必要", "필요", "bìyào", "necessity"),
    CognateWord("重要", "중요", "zhòngyào", "important"),

    // Science & Technology
    CognateWord("科学", "과학", "kēxué", "science"),
    CognateWord("数学", "수학", "shùxué", "mathematics"),
    CognateWord("化学", "화학", "huàxué", "chemistry"),
    CognateWord("物理", "물리", "wùlǐ", "physics"),
    CognateWord("电子", "전자", "diànzǐ", "electronics"),
    CognateWord("计算", "계산", "jìsuàn", "calculation"),

    // Body & Health
    CognateWord("健康", "건강", "jiànkāng", "health"),
    CognateWord("感冒", "감기", "gǎnmào", "cold (illness)"),
    CognateWord("心脏", "심장", "xīnzàng", "heart"),
    CognateWord("头痛", "두통", "tóutòng", "headache"),

    // Directions & Places
    CognateWord("东", "동", "dōng", "east"),
    CognateWord("西", "서", "xī", "west"),
    CognateWord("南", "남", "nán", "south"),
    CognateWord("北", "북", "běi", "north"),
    CognateWord("中心", "중심", "zhōngxīn", "center"),
    CognateWord("空港", "공항", "kōnggǎng", "airport"),
    CognateWord("地铁", "지하철", "dìtiě", "subway"),

    // More useful words
    CognateWord("简单", "간단", "jiǎndān", "simple"),
    CognateWord("复杂", "복잡", "fùzá", "complicated"),
    CognateWord("特别", "특별", "tèbié", "special"),
    CognateWord("普通", "보통", "pǔtōng", "ordinary; common"),
    CognateWord("正确", "정확", "zhèngquè", "correct; accurate"),
    CognateWord("练习", "연습", "liànxí", "practice"),
    CognateWord("生活", "생활", "shēnghuó", "life; daily living"),
    CognateWord("结婚", "결혼", "jiéhūn", "marriage"),
    CognateWord("职业", "직업", "zhíyè", "occupation; career"),
    CognateWord("工作", "공작", "gōngzuò", "work"),
    CognateWord("会议", "회의", "huìyì", "meeting; conference"),
    CognateWord("发展", "발전", "fāzhǎn", "development"),
    CognateWord("研究", "연구", "yánjiū", "research"),
    CognateWord("交通", "교통", "jiāotōng", "transportation"),
    CognateWord("环境", "환경", "huánjìng", "environment")
)
