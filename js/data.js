const VOCAB_DATA = {
  level1: {
    name: "한글 친해지기",
    description: "기본 단어와 뜻을 익혀요",
    type: "matching",
    instruction: "같은 뜻의 카드를 짝지어 보세요!",
    words: [
      { ko: "학교", en: "school", meaning: "공부하는 곳", emoji: "🏫" },
      { ko: "집", en: "house", meaning: "사는 곳", emoji: "🏠" },
      { ko: "고양이", en: "cat", meaning: "귀여운 동물", emoji: "🐱" },
      { ko: "책", en: "book", meaning: "읽는 것", emoji: "📚" },
      { ko: "물", en: "water", meaning: "마시는 것", emoji: "💧" },
      { ko: "커피", en: "coffee", meaning: "쓴 음료", emoji: "☕" },
      { ko: "친구", en: "friend", meaning: "잘 지내는 사람", emoji: "👫" },
      { ko: "나라", en: "country", meaning: "국가", emoji: "🇰🇷" },
      { ko: "사람", en: "person", meaning: "인간", emoji: "👤" },
      { ko: "시간", en: "time", meaning: "시계로 재는 것", emoji: "⏰" },
      { ko: "음식", en: "food", meaning: "먹는 것", emoji: "🍚" },
      { ko: "버스", en: "bus", meaning: "타고 가는 것", emoji: "🚌" }
    ]
  },
  level2: {
    name: "단어 마스터",
    description: "동사와 형용사를 배워요",
    type: "quiz",
    instruction: "올바른 뜻을 선택하세요!",
    words: [
      { ko: "먹다", en: "to eat", options: ["to eat", "to drink", "to go", "to see"] },
      { ko: "마시다", en: "to drink", options: ["to drink", "to eat", "to sleep", "to run"] },
      { ko: "가다", en: "to go", options: ["to go", "to come", "to stand", "to sit"] },
      { ko: "오다", en: "to come", options: ["to come", "to go", "to return", "to leave"] },
      { ko: "보다", en: "to see", options: ["to see", "to hear", "to speak", "to write"] },
      { ko: "예쁘다", en: "pretty", options: ["pretty", "ugly", "big", "small"] },
      { ko: "크다", en: "big", options: ["big", "small", "long", "short"] },
      { ko: "작다", en: "small", options: ["small", "big", "many", "few"] },
      { ko: "좋다", en: "good", options: ["good", "bad", "difficult", "easy"] },
      { ko: "재미있다", en: "fun", options: ["fun", "boring", "sad", "angry"] },
      { ko: "배고프다", en: "hungry", options: ["hungry", "full", "thirsty", "tired"] },
      { ko: "피곤하다", en: "tired", options: ["tired", "energetic", "sick", "happy"] }
    ]
  },
  level3: {
    name: "문장 퍼즐",
    description: "문장을 완성해요",
    type: "input",
    instruction: "빈칸에 알맞은 단어를 입력하세요!",
    questions: [
      { sentence: "저는 ___ 입니다.", answer: "학생", hint: "학...", meaning: "I am a student." },
      { sentence: "이것은 ___ 입니다.", answer: "책", hint: "책", meaning: "This is a book." },
      { sentence: "___ 가/이 맛있습니다.", answer: "김치", hint: "한국 음식", meaning: "Kimchi is delicious." },
      { sentence: "___ 에 갑니다.", answer: "학교", hint: "공부하는 곳", meaning: "I go to school." },
      { sentence: "___ 를/을 마십니다.", answer: "커피", hint: "쓴 음료", meaning: "I drink coffee." },
      { sentence: "___ 이/가 예쁩니다.", answer: "꽃", hint: "플라워", meaning: "The flower is pretty." },
      { sentence: "___ 을/를 봅니다.", answer: "영화", hint: "movie", meaning: "I watch a movie." },
      { sentence: "___ 에 삽니다.", answer: "서울", hint: "한국의 수도", meaning: "I live in Seoul." },
      { sentence: "___ 이/가 좋습니다.", answer: "한국어", hint: "Korean language", meaning: "I like Korean." },
      { sentence: "___ 을/를 만납니다.", answer: "친구", hint: "friend", meaning: "I meet a friend." }
    ]
  },
  level4: {
    name: "일상 회화",
    description: "상황에 맞는 대화를 완성해요",
    type: "dialogue",
    instruction: "상황에 맞는 응답을 선택하세요!",
    scenarios: [
      {
        situation: "아침에 학교에서 친구를 만났습니다.",
        dialogue: "A: 안녕하세요!\nB: ",
        options: ["안녕하세요!", "안녕히 가세요.", "감사합니다.", "죄송합니다."],
        answer: "안녕하세요!",
        meaning: "Greeting a friend at school in the morning."
      },
      {
        situation: "식당에서 직원에게 주문합니다.",
        dialogue: "A: 뭐 드릴까요?\nB: ",
        options: ["불고기 하나 주세요.", "안녕하세요.", "감사합니다.", "죄송합니다."],
        answer: "불고기 하나 주세요.",
        meaning: "Ordering food at a restaurant."
      },
      {
        situation: "길을 잃어서 사람에게 물어봅니다.",
        dialogue: "A: 실례합니다. 화장실이 어디 있어요?\nB: ",
        options: ["저쪽에 있어요.", "네, 알겠습니다.", "반갑습니다.", "잘 가요."],
        answer: "저쪽에 있어요.",
        meaning: "Asking for directions to the restroom."
      },
      {
        situation: "가게에서 물건을 샀습니다.",
        dialogue: "A: 얼마예요?\nB: 5,000원입니다.\nA: ",
        options: ["여기 있어요.", "맛있어요.", "커요.", "어디예요?"],
        answer: "여기 있어요.",
        meaning: "Paying for an item at a store."
      },
      {
        situation: "전화를 받을 때",
        dialogue: "(전화 벨 소리)\nA: ",
        options: ["여보세요?", "안녕하세요!", "감사합니다!", "잘 가요!"],
        answer: "여보세요?",
        meaning: "Answering the phone."
      },
      {
        situation: "날씨가 추울 때",
        dialogue: "A: 날씨가 정말 추워요.\nB: ",
        options: ["네, 정말 추워요.", "네, 정말 더워요.", "네, 정말 비가 와요.", "네, 정말 바람이 불어요."],
        answer: "네, 정말 추워요.",
        meaning: "Commenting on cold weather."
      },
      {
        situation: "저녁에 헤어질 때",
        dialogue: "A: 내일 봐요!\nB: ",
        options: ["안녕히 주무세요!", "안녕히 가세요!", "안녕히 계세요!", "잘 먹겠습니다!"],
        answer: "안녕히 주무세요!",
        meaning: "Saying goodbye in the evening."
      },
      {
        situation: "음식을 먹기 전에",
        dialogue: "A: ",
        options: ["잘 먹겠습니다!", "감사합니다!", "맛있어요!", "배고파요!"],
        answer: "잘 먹겠습니다!",
        meaning: "Saying before eating."
      }
    ]
  },
  level5: {
    name: "종합 도전",
    description: "모든 내용을 섞어서 도전!",
    type: "mixed",
    instruction: "랜덤으로 출제되는 문제를 풀어보세요!",
    questions: [
      { type: "quiz", ko: "학교", options: ["school", "house", "hospital", "store"], answer: "school", meaning: "공부하는 곳" },
      { type: "quiz", ko: "먹다", options: ["to eat", "to drink", "to sleep", "to run"], answer: "to eat", meaning: "음식을 섭취하다" },
      { type: "input", sentence: "저는 ___ 에 삽니다.", answer: "한국", hint: "대한민국", meaning: "I live in Korea." },
      { type: "dialogue", situation: "인사할 때", dialogue: "A: ", options: ["안녕하세요!", "감사합니다!", "죄송합니다!", "안녕히 가세요!"], answer: "안녕하세요!", meaning: "Greeting someone." },
      { type: "quiz", ko: "예쁘다", options: ["pretty", "ugly", "big", "small"], answer: "pretty", meaning: "아름답다" },
      { type: "input", sentence: "___ 가 맛있어요.", answer: "김치찌개", hint: "한국 음식", meaning: "Kimchi stew is delicious." },
      { type: "dialogue", situation: "식당에서", dialogue: "A: 주문하시겠어요?\nB: ", options: ["비빔밥 하나 주세요.", "안녕하세요.", "감사합니다.", "죄송합니다."], answer: "비빔밥 하나 주세요.", meaning: "Ordering at a restaurant." },
      { type: "quiz", ko: "커피", options: ["coffee", "tea", "water", "juice"], answer: "coffee", meaning: "쓴 음료" },
      { type: "input", sentence: "오늘 ___ 이/가 좋아요.", answer: "날씨", hint: "weather", meaning: "The weather is nice today." },
      { type: "dialogue", situation: "감사할 때", dialogue: "A: 도와줘서 고마워요.\nB: ", options: ["천만에요.", "미안해요.", "안녕하세요.", "잘 가요."], answer: "천만에요.", meaning: "Responding to thanks." },
      { type: "quiz", ko: "피곤하다", options: ["tired", "energetic", "hungry", "thirsty"], answer: "tired", meaning: "피로하다" },
      { type: "input", sentence: "___ 를/를 공부합니다.", answer: "한국어", hint: "Korean language", meaning: "I study Korean." }
    ]
  }
};

// Export for module usage if needed
if (typeof module !== 'undefined' && module.exports) {
  module.exports = VOCAB_DATA;
}
