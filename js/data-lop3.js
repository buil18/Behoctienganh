/* =========================================================
   NỘI DUNG LỚP 3 – BẠN ĐỒNG HÀNH: BI
   Theo khung GDPT 2018 (hướng tới A1): 4 chủ điểm, 20 Unit.
   Mỗi Unit: 6–8 từ, 1–2 cấu trúc, hội thoại 2–4 lượt lời, bài đọc ≤ 50 từ.
   link: các bài Lớp 1 được ôn lại ở bước Khởi động của Unit.
   gram: bài ngữ pháp liên quan (xem phần grammar ở cuối file).
   tpl: câu mẫu để luyện nghe, {w} là chỗ đặt từ.
   ========================================================= */
var LOP3 = {
  grade: 3,
  buddy: "Bi",
  themes: [
    { n: "Me and My Friends", vi: "Em và bạn bè", icon: "🧑‍🤝‍🧑" },
    { n: "Me and My School", vi: "Em và trường học", icon: "🏫" },
    { n: "Me and My Family", vi: "Em và gia đình", icon: "🏠" },
    { n: "Me and the World Around", vi: "Em và thế giới quanh em", icon: "🌳" }
  ],
  /* Giọng đọc từng nhân vật: f = nữ, m = nam, p = cao độ */
  people: {
    "Bi": { g: "m", p: 1.35 }, "Nam": { g: "m", p: 1.2 }, "Ben": { g: "m", p: 1.15 },
    "Mai": { g: "f", p: 1.35 }, "Lucy": { g: "f", p: 1.3 }, "Linh": { g: "f", p: 1.25 },
    "Ms Hoa": { g: "f", p: 1.0 }, "Mum": { g: "f", p: 1.05 }, "Dad": { g: "m", p: 0.85 }
  },
  units: [
    /* ---------------- CHỦ ĐIỂM 1 ---------------- */
    {
      id: "u1", theme: 0, title: "Hello", vi: "Chào hỏi", icon: "👋", link: ["l1", "l2"], gram: "g1",
      words: [
        { w: "hello", vi: "xin chào", e: "👋" }, { w: "hi", vi: "chào", e: "😄" },
        { w: "goodbye", vi: "tạm biệt", e: "🙋" }, { w: "bye", vi: "tạm biệt (thân mật)", e: "🤚" },
        { w: "fine", vi: "khỏe", e: "👍" }, { w: "thank you", vi: "cảm ơn", e: "🙏" },
        { w: "nice to meet you", vi: "rất vui được gặp bạn", e: "🤝" }
      ],
      pat: [
        { en: "Hello, I'm Bi.", vi: "Xin chào, mình là Bi.", key: "Hello" },
        { en: "How are you? I'm fine, thank you.", vi: "Bạn khỏe không? Mình khỏe, cảm ơn.", key: "fine" }
      ],
      qa: [{ q: "How are you?", a: "I'm fine, thank you.", vi: "Bạn khỏe không? – Mình khỏe, cảm ơn." },
           { q: "Hello, I'm Bi.", a: "Hi, Bi. I'm Mai.", vi: "Xin chào, mình là Bi. – Chào Bi, mình là Mai." }],
      dlg: [
        ["Bi", "Hello, I'm Bi.", "Xin chào, mình là Bi."],
        ["Mai", "Hi, Bi. I'm Mai. Nice to meet you.", "Chào Bi. Mình là Mai. Rất vui được gặp bạn."],
        ["Bi", "Nice to meet you, too. How are you?", "Mình cũng rất vui được gặp bạn. Bạn khỏe không?"],
        ["Mai", "I'm fine, thank you.", "Mình khỏe, cảm ơn bạn."]
      ],
      dq: [{ q: "What's the girl's name?", o: ["Mai", "Lucy", "Linh"], a: 0 },
           { q: "How is Mai?", o: ["She's fine.", "She's sad.", "She's eight."], a: 0 }],
      read: {
        t: "Hello, friends!",
        s: [["Hello! I'm Bi.", "Xin chào! Mình là Bi."], ["I'm in class 3A.", "Mình học lớp 3A."],
            ["This is my friend Mai.", "Đây là bạn mình, Mai."], ["Every morning, we say hello.", "Sáng nào chúng mình cũng chào nhau."],
            ["\"How are you, Mai?\" \"I'm fine, thank you.\"", "\"Bạn khỏe không, Mai?\" \"Mình khỏe, cảm ơn.\""],
            ["After school, we say goodbye.", "Tan học, chúng mình chào tạm biệt."]],
        q: [{ q: "What class is Bi in?", o: ["3A", "3B", "3C"], a: 0, vi: "Bi học lớp nào?" },
            { q: "Who is Bi's friend?", o: ["Mai", "Nam", "Lucy"], a: 0, vi: "Bạn của Bi là ai?" },
            { q: "When do they say goodbye?", o: ["after school", "in the morning", "at lunch"], a: 0, vi: "Khi nào các bạn chào tạm biệt?" }]
      },
      ph: { s: "h", ipa: "/h/", w: [["hello", "👋"], ["hi", "😄"], ["house", "🏠"]] },
      tpl: null,
      parent: [{ q: "Hello! How are you?", a: "I'm fine, thank you.", vi: "Hỏi con mỗi chiều đi học về." },
               { q: "Nice to meet you!", a: "Nice to meet you, too.", vi: "Đóng vai hai bạn mới gặp nhau." }]
    },
    {
      id: "u2", theme: 0, title: "Our names", vi: "Tên của chúng mình", icon: "📛", link: ["l8", "l9"], gram: "g1",
      words: [
        { w: "name", vi: "tên", e: "📛" }, { w: "how old", vi: "bao nhiêu tuổi", e: "🎂" },
        { w: "years old", vi: "tuổi", e: "🎈" }, { w: "seven", vi: "số bảy", e: "num:7" },
        { w: "eight", vi: "số tám", e: "num:8" }, { w: "nine", vi: "số chín", e: "num:9" },
        { w: "ten", vi: "số mười", e: "num:10" }
      ],
      pat: [
        { en: "What's your name? My name's Linh.", vi: "Bạn tên là gì? Mình tên là Linh.", key: "name's" },
        { en: "How old are you? I'm eight years old.", vi: "Bạn bao nhiêu tuổi? Mình tám tuổi.", key: "eight" }
      ],
      qa: [{ q: "What's your name?", a: "My name's Bi.", vi: "Bạn tên là gì? – Mình tên là Bi." },
           { q: "How old are you?", a: "I'm eight years old.", vi: "Bạn bao nhiêu tuổi? – Mình tám tuổi." }],
      dlg: [
        ["Ms Hoa", "What's your name?", "Em tên là gì?"],
        ["Bi", "My name's Bi.", "Em tên là Bi ạ."],
        ["Ms Hoa", "How old are you, Bi?", "Bi bao nhiêu tuổi?"],
        ["Bi", "I'm eight years old.", "Em tám tuổi ạ."]
      ],
      dq: [{ q: "Who asks Bi?", o: ["Ms Hoa", "Mai", "Dad"], a: 0 },
           { q: "How old is Bi?", o: ["eight", "seven", "nine"], a: 0 }],
      read: {
        t: "My name's Linh",
        s: [["My name's Linh.", "Mình tên là Linh."], ["I'm eight years old.", "Mình tám tuổi."],
            ["I'm in class 3B.", "Mình học lớp 3B."], ["My friend's name is Nam.", "Bạn mình tên là Nam."],
            ["He's nine years old.", "Bạn ấy chín tuổi."], ["We are good friends.", "Chúng mình là bạn thân."]],
        q: [{ q: "How old is Linh?", o: ["eight", "nine", "seven"], a: 0, vi: "Linh bao nhiêu tuổi?" },
            { q: "What's her friend's name?", o: ["Nam", "Bi", "Ben"], a: 0, vi: "Bạn của Linh tên gì?" },
            { q: "How old is Nam?", o: ["nine", "eight", "ten"], a: 0, vi: "Nam bao nhiêu tuổi?" }]
      },
      ph: { s: "m", ipa: "/m/", w: [["mother", "👩"], ["monkey", "🐵"], ["milk", "🥛"]] },
      tpl: "I'm {w} years old.", tplOnly: ["seven", "eight", "nine", "ten"],
      parent: [{ q: "What's your name?", a: "My name's (tên con).", vi: "Hỏi tên con như cô giáo hỏi." },
               { q: "How old are you?", a: "I'm eight years old.", vi: "Hỏi tuổi của con và của anh chị em." }]
    },
    {
      id: "u3", theme: 0, title: "Our friends", vi: "Bạn của chúng mình", icon: "🧑‍🤝‍🧑", link: ["l1", "l3"], gram: "g2",
      words: [
        { w: "friend", vi: "bạn", e: "🧑‍🤝‍🧑" }, { w: "this", vi: "đây, cái này (gần)", e: "👇" },
        { w: "that", vi: "kia, cái kia (xa)", e: "👉" }, { w: "he", vi: "bạn ấy (con trai)", e: "👦" },
        { w: "she", vi: "bạn ấy (con gái)", e: "👧" }, { w: "yes", vi: "đúng, vâng", e: "✅" },
        { w: "no", vi: "không", e: "❌" }
      ],
      pat: [
        { en: "This is Mai. That is Nam.", vi: "Đây là Mai. Kia là Nam.", key: "That" },
        { en: "Is this Lucy? Yes, it is.", vi: "Đây có phải Lucy không? Đúng rồi.", key: "Yes" }
      ],
      qa: [{ q: "Is this Lucy?", a: "Yes, it is.", vi: "Đây có phải Lucy không? – Đúng rồi." },
           { q: "Is that your friend?", a: "Yes. That's Ben.", vi: "Kia có phải bạn của bạn không? – Đúng. Đó là Ben." }],
      dlg: [
        ["Bi", "Look! This is my friend, Ben.", "Nhìn này! Đây là bạn mình, Ben."],
        ["Mai", "Hi, Ben. Is that your friend, too?", "Chào Ben. Kia cũng là bạn của bạn à?"],
        ["Bi", "Yes, it is. That's Lucy.", "Đúng rồi. Đó là Lucy."],
        ["Mai", "Hello, Lucy!", "Chào Lucy!"]
      ],
      dq: [{ q: "Who is Bi's friend?", o: ["Ben", "Nam", "Mai"], a: 0 },
           { q: "Who is that?", o: ["Lucy", "Linh", "Ms Hoa"], a: 0 }],
      read: {
        t: "My friends",
        s: [["Hi! I'm Mai.", "Chào! Mình là Mai."], ["This is my friend Ben.", "Đây là bạn mình, Ben."],
            ["He's nine years old.", "Bạn ấy chín tuổi."], ["And that is Lucy.", "Còn kia là Lucy."],
            ["She's eight years old.", "Bạn ấy tám tuổi."], ["Ben and Lucy are my friends.", "Ben và Lucy là bạn của mình."]],
        q: [{ q: "How old is Ben?", o: ["nine", "eight", "ten"], a: 0, vi: "Ben bao nhiêu tuổi?" },
            { q: "How old is Lucy?", o: ["eight", "nine", "seven"], a: 0, vi: "Lucy bao nhiêu tuổi?" },
            { q: "Is Ben Mai's friend?", o: ["Yes, he is.", "No, he isn't.", "Yes, she is."], a: 0, vi: "Ben có phải bạn của Mai không?" }]
      },
      ph: { s: "th", ipa: "/ð/", w: [["this", "👇"], ["that", "👉"], ["brother", "👦"]] },
      tpl: null,
      parent: [{ q: "Who is this?", a: "This is my friend, Nam.", vi: "Xem ảnh lớp, con giới thiệu bạn." },
               { q: "Is that your teacher?", a: "Yes, it is. / No, it isn't.", vi: "Chỉ vào người trong ảnh để con trả lời." }]
    },
    {
      id: "u4", theme: 0, title: "Our bodies", vi: "Cơ thể chúng mình", icon: "🧍", link: ["l4"], gram: "g3",
      words: [
        { w: "eye", vi: "mắt", e: "👁️" }, { w: "ear", vi: "tai", e: "👂" },
        { w: "nose", vi: "mũi", e: "👃" }, { w: "mouth", vi: "miệng", e: "👄" },
        { w: "face", vi: "khuôn mặt", e: "😊" }, { w: "hand", vi: "bàn tay", e: "✋" },
        { w: "hair", vi: "tóc", e: "💇‍♂️" }
      ],
      pat: [
        { en: "Touch your nose.", vi: "Chạm vào mũi của bạn.", key: "nose" },
        { en: "Open your mouth. Close your eyes.", vi: "Mở miệng ra. Nhắm mắt lại.", key: "Close" }
      ],
      qa: [{ q: "What's this?", a: "It's my nose.", vi: "Đây là gì? – Đó là mũi của mình." },
           { q: "Touch your ear, please.", a: "OK!", vi: "Hãy chạm vào tai. – Được thôi!" }],
      dlg: [
        ["Ms Hoa", "Let's play a game. Touch your nose!", "Chơi trò chơi nhé. Chạm vào mũi!"],
        ["Bi", "OK! This is my nose.", "Vâng! Đây là mũi của em."],
        ["Ms Hoa", "Good! Now open your mouth.", "Tốt lắm! Giờ mở miệng ra."],
        ["Nam", "Ha ha! Close your eyes, Bi!", "Ha ha! Nhắm mắt lại đi Bi!"]
      ],
      dq: [{ q: "What does Bi touch first?", o: ["his nose", "his ear", "his hair"], a: 0 },
           { q: "What does Ms Hoa say next?", o: ["Open your mouth.", "Sit down.", "Close your book."], a: 0 }],
      read: {
        t: "My face",
        s: [["This is my face.", "Đây là khuôn mặt của mình."], ["I have two eyes and two ears.", "Mình có hai mắt và hai tai."],
            ["I have one nose.", "Mình có một cái mũi."], ["I have a small mouth.", "Mình có một cái miệng nhỏ."],
            ["I touch my nose with my hand.", "Mình chạm vào mũi bằng tay."], ["I like my face!", "Mình thích khuôn mặt của mình!"]],
        q: [{ q: "How many eyes are there?", o: ["two", "one", "three"], a: 0, vi: "Có mấy con mắt?" },
            { q: "How many noses are there?", o: ["one", "two", "four"], a: 0, vi: "Có mấy cái mũi?" },
            { q: "What is small?", o: ["the mouth", "the nose", "the ear"], a: 0, vi: "Cái gì nhỏ?" }]
      },
      ph: { s: "f", ipa: "/f/", w: [["face", "😊"], ["foot", "🦶"], ["fish", "🐟"]] },
      tpl: "Touch your {w}.",
      parent: [{ q: "Touch your ear!", a: "(Con chạm vào tai)", vi: "Chơi 'Bi bảo': nói nhanh dần để con phản xạ." },
               { q: "What's this?", a: "It's my nose.", vi: "Chỉ vào bộ phận trên mặt để con gọi tên." }]
    },
    {
      id: "u5", theme: 0, title: "My hobbies", vi: "Sở thích của em", icon: "🎨", link: ["l7"], gram: "g4",
      words: [
        { w: "singing", vi: "hát", e: "🎤" }, { w: "dancing", vi: "nhảy múa", e: "💃" },
        { w: "drawing", vi: "vẽ (bằng bút)", e: "🖍️" }, { w: "painting", vi: "vẽ màu, tô màu", e: "🎨" },
        { w: "swimming", vi: "bơi", e: "🏊" }, { w: "cooking", vi: "nấu ăn", e: "🍳" },
        { w: "running", vi: "chạy bộ", e: "🏃" }
      ],
      pat: [
        { en: "What's your hobby? I like drawing.", vi: "Sở thích của bạn là gì? Mình thích vẽ.", key: "drawing" }
      ],
      qa: [{ q: "What's your hobby?", a: "I like singing.", vi: "Sở thích của bạn là gì? – Mình thích hát." }],
      dlg: [
        ["Mai", "What's your hobby, Bi?", "Sở thích của bạn là gì, Bi?"],
        ["Bi", "I like drawing. What's your hobby?", "Mình thích vẽ. Còn sở thích của bạn?"],
        ["Mai", "I like singing.", "Mình thích hát."],
        ["Bi", "Great!", "Tuyệt quá!"]
      ],
      dq: [{ q: "What's Bi's hobby?", o: ["drawing", "singing", "swimming"], a: 0 },
           { q: "What's Mai's hobby?", o: ["singing", "dancing", "cooking"], a: 0 }],
      read: {
        t: "Our hobbies",
        s: [["Hi, I'm Nam.", "Chào, mình là Nam."], ["My hobby is swimming.", "Sở thích của mình là bơi."],
            ["My sister's hobby is dancing.", "Sở thích của chị mình là nhảy múa."], ["Bi's hobby is drawing.", "Sở thích của Bi là vẽ."],
            ["He draws cats and dogs.", "Bạn ấy vẽ mèo và chó."], ["What's your hobby?", "Sở thích của bạn là gì?"]],
        q: [{ q: "What's Nam's hobby?", o: ["swimming", "drawing", "dancing"], a: 0, vi: "Sở thích của Nam là gì?" },
            { q: "Whose hobby is dancing?", o: ["Nam's sister", "Bi", "Nam"], a: 0, vi: "Ai thích nhảy múa?" },
            { q: "What does Bi draw?", o: ["cats and dogs", "cars", "flowers"], a: 0, vi: "Bi vẽ gì?" }]
      },
      ph: { s: "s", ipa: "/s/", w: [["singing", "🎤"], ["swimming", "🏊"], ["sun", "☀️"]] },
      tpl: "I like {w}.",
      parent: [{ q: "What's your hobby?", a: "I like drawing.", vi: "Hỏi con và để con hỏi lại ba mẹ." },
               { q: "Do you like singing?", a: "Yes, I do. / No, I don't.", vi: "Hỏi thêm vài sở thích khác." }]
    },

    /* ---------------- CHỦ ĐIỂM 2 ---------------- */
    {
      id: "u6", theme: 1, title: "Our school", vi: "Trường của chúng mình", icon: "🏫", link: ["l12"], gram: "g2",
      words: [
        { w: "school", vi: "trường học", e: "🏫" }, { w: "classroom", vi: "lớp học", e: "🧑‍🏫" },
        { w: "library", vi: "thư viện", e: "📚" }, { w: "computer room", vi: "phòng máy tính", e: "💻" },
        { w: "gym", vi: "phòng thể dục", e: "🤸" }, { w: "playground", vi: "sân chơi", e: "🛝" },
        { w: "music room", vi: "phòng âm nhạc", e: "🎵" }
      ],
      pat: [
        { en: "This is our school. That's the library.", vi: "Đây là trường mình. Kia là thư viện.", key: "library" },
        { en: "Is this the gym? Yes, it is.", vi: "Đây có phải phòng thể dục không? Đúng rồi.", key: "gym" }
      ],
      qa: [{ q: "Is that the library?", a: "No, it isn't. It's the computer room.", vi: "Kia là thư viện à? – Không. Đó là phòng máy tính." },
           { q: "Is this the gym?", a: "Yes, it is.", vi: "Đây là phòng thể dục à? – Đúng rồi." }],
      dlg: [
        ["Bi", "Look, Mai! Is that the library?", "Nhìn kìa Mai! Kia là thư viện à?"],
        ["Mai", "No, it isn't. It's the computer room.", "Không phải. Đó là phòng máy tính."],
        ["Bi", "Is this the gym?", "Đây là phòng thể dục à?"],
        ["Mai", "Yes, it is.", "Đúng rồi."]
      ],
      dq: [{ q: "What is that room?", o: ["the computer room", "the library", "the gym"], a: 0 },
           { q: "Is this the gym?", o: ["Yes, it is.", "No, it isn't.", "It's the library."], a: 0 }],
      read: {
        t: "Our school",
        s: [["This is our school.", "Đây là trường của chúng mình."], ["It's big and nice.", "Trường to và đẹp."],
            ["That is our classroom.", "Kia là lớp học của chúng mình."], ["This is the library.", "Đây là thư viện."],
            ["We read books there.", "Chúng mình đọc sách ở đó."], ["That is the playground.", "Kia là sân chơi."],
            ["We play there at break time.", "Chúng mình chơi ở đó vào giờ ra chơi."]],
        q: [{ q: "Is the school big?", o: ["Yes, it is.", "No, it isn't.", "It's small."], a: 0, vi: "Trường có to không?" },
            { q: "Where do they read books?", o: ["in the library", "in the gym", "in the playground"], a: 0, vi: "Các bạn đọc sách ở đâu?" },
            { q: "When do they play in the playground?", o: ["at break time", "in the morning", "at night"], a: 0, vi: "Khi nào các bạn chơi ở sân chơi?" }]
      },
      ph: { s: "l", ipa: "/l/", w: [["library", "📚"], ["lion", "🦁"], ["lamp", "💡"]] },
      tpl: "This is the {w}.", tplSkip: ["school"],
      parent: [{ q: "Is this your school?", a: "Yes, it is.", vi: "Đi ngang trường, hỏi con bằng tiếng Anh." },
               { q: "Where's the library?", a: "It's there.", vi: "Nhờ con chỉ các phòng ở trường." }]
    },
    {
      id: "u7", theme: 1, title: "Classroom instructions", vi: "Mệnh lệnh trong lớp", icon: "🧑‍🏫", link: ["l5"], gram: "g3",
      words: [
        { w: "stand up", vi: "đứng lên", e: "🧍" }, { w: "sit down", vi: "ngồi xuống", e: "🪑" },
        { w: "open", vi: "mở", e: "📖" }, { w: "close", vi: "đóng", e: "📕" },
        { w: "come in", vi: "đi vào", e: "🚪" }, { w: "go out", vi: "đi ra ngoài", e: "🚶" },
        { w: "be quiet", vi: "giữ trật tự", e: "🤫" }
      ],
      pat: [
        { en: "Stand up, please. Sit down, please.", vi: "Các em đứng lên. Các em ngồi xuống.", key: "Sit" },
        { en: "May I come in? Yes, you can.", vi: "Em vào lớp được không ạ? Được, em vào đi.", key: "May" }
      ],
      qa: [{ q: "May I come in?", a: "Yes, you can.", vi: "Em vào được không ạ? – Được, em vào đi." },
           { q: "May I go out?", a: "No, you can't.", vi: "Em ra ngoài được không ạ? – Không được em nhé." }],
      dlg: [
        ["Bi", "Excuse me, Ms Hoa. May I come in?", "Thưa cô Hoa. Em vào lớp được không ạ?"],
        ["Ms Hoa", "Yes, you can. Sit down, please.", "Được em. Em ngồi xuống đi."],
        ["Bi", "Thank you.", "Em cảm ơn cô."],
        ["Ms Hoa", "Now, open your books.", "Bây giờ các em mở sách ra."]
      ],
      dq: [{ q: "What does Bi ask?", o: ["May I come in?", "May I go out?", "How are you?"], a: 0 },
           { q: "What does Ms Hoa say at the end?", o: ["Open your books.", "Close your books.", "Stand up."], a: 0 }],
      read: {
        t: "In class",
        s: [["Ms Hoa says, \"Stand up, please.\"", "Cô Hoa nói: \"Các em đứng lên.\""], ["We stand up.", "Chúng mình đứng lên."],
            ["She says, \"Sit down and open your books.\"", "Cô nói: \"Ngồi xuống và mở sách ra.\""],
            ["We sit down and open our books.", "Chúng mình ngồi xuống và mở sách."],
            ["Nam asks, \"May I go out?\"", "Nam hỏi: \"Em ra ngoài được không ạ?\""], ["Ms Hoa says, \"Yes, you can.\"", "Cô Hoa nói: \"Được em.\""]],
        q: [{ q: "Who is the teacher?", o: ["Ms Hoa", "Nam", "Mai"], a: 0, vi: "Ai là cô giáo?" },
            { q: "What do the children open?", o: ["their books", "the door", "their bags"], a: 0, vi: "Các bạn mở cái gì?" },
            { q: "What does Nam ask?", o: ["May I go out?", "May I come in?", "May I sit down?"], a: 0, vi: "Nam hỏi gì?" }]
      },
      ph: { s: "c", ipa: "/k/", w: [["come in", "🚪"], ["cat", "🐱"], ["cake", "🍰"]] },
      tpl: "{W}, please.", tplSkip: ["open", "close"],
      parent: [{ q: "Stand up, please!", a: "(Con đứng lên)", vi: "Chơi 'cô giáo nhỏ': ba mẹ ra lệnh, con làm theo rồi đổi vai." },
               { q: "May I come in?", a: "Yes, you can.", vi: "Gõ cửa phòng con và hỏi bằng tiếng Anh." }]
    },
    {
      id: "u8", theme: 1, title: "My school things", vi: "Đồ dùng học tập", icon: "✏️", link: ["l5"], gram: "g4",
      words: [
        { w: "ruler", vi: "thước kẻ", e: "📏" }, { w: "pencil case", vi: "hộp bút", e: "svg:pencilcase" },
        { w: "rubber", vi: "cục tẩy", e: "svg:rubber" }, { w: "notebook", vi: "vở", e: "📓" },
        { w: "school bag", vi: "cặp sách", e: "🎒" }, { w: "pen", vi: "bút mực", e: "🖊️" },
        { w: "crayon", vi: "bút sáp màu", e: "🖍️" }
      ],
      pat: [
        { en: "Do you have a ruler? Yes, I do.", vi: "Bạn có thước kẻ không? Có, mình có.", key: "ruler" },
        { en: "I have a pencil case.", vi: "Mình có một hộp bút.", key: "have" }
      ],
      qa: [{ q: "Do you have a ruler?", a: "Yes, I do.", vi: "Bạn có thước kẻ không? – Có." },
           { q: "Do you have a rubber?", a: "No, I don't.", vi: "Bạn có cục tẩy không? – Không." }],
      dlg: [
        ["Mai", "Do you have a ruler, Bi?", "Bi có thước kẻ không?"],
        ["Bi", "Yes, I do. Here you are.", "Có. Của bạn đây."],
        ["Mai", "Thank you. Do you have a rubber?", "Cảm ơn. Bạn có cục tẩy không?"],
        ["Bi", "No, I don't.", "Không, mình không có."]
      ],
      dq: [{ q: "Does Bi have a ruler?", o: ["Yes, he does.", "No, he doesn't.", "It's red."], a: 0 },
           { q: "What doesn't Bi have?", o: ["a rubber", "a ruler", "a pen"], a: 0 }],
      read: {
        t: "My school bag",
        s: [["This is my school bag.", "Đây là cặp sách của mình."], ["It's blue.", "Nó màu xanh dương."],
            ["I have a pencil case in my bag.", "Mình có một hộp bút trong cặp."], ["I have three pencils, a pen and a ruler.", "Mình có ba bút chì, một bút mực và một thước kẻ."],
            ["I don't have a rubber.", "Mình không có cục tẩy."], ["My friend Mai has a pink rubber.", "Bạn Mai có một cục tẩy màu hồng."]],
        q: [{ q: "What colour is the school bag?", o: ["blue", "pink", "red"], a: 0, vi: "Cặp sách màu gì?" },
            { q: "How many pencils are there?", o: ["three", "two", "one"], a: 0, vi: "Có mấy cây bút chì?" },
            { q: "Who has a pink rubber?", o: ["Mai", "Bi", "Nam"], a: 0, vi: "Ai có cục tẩy màu hồng?" }]
      },
      ph: { s: "r", ipa: "/r/", w: [["ruler", "📏"], ["rabbit", "🐰"], ["red", "col:#E53935"]] },
      tpl: "I have a {w}.",
      parent: [{ q: "Do you have a ruler?", a: "Yes, I do.", vi: "Khi soạn cặp, hỏi con từng đồ dùng." },
               { q: "What's in your bag?", a: "I have a pen and a notebook.", vi: "Con kể tên đồ trong cặp." }]
    },
    {
      id: "u9", theme: 1, title: "Colours", vi: "Màu sắc", icon: "🌈", link: ["l7"], gram: "g2",
      words: [
        { w: "red", vi: "màu đỏ", e: "col:#E53935" }, { w: "blue", vi: "màu xanh dương", e: "col:#1E88E5" },
        { w: "green", vi: "màu xanh lá", e: "col:#43A047" }, { w: "yellow", vi: "màu vàng", e: "col:#FDD835" },
        { w: "black", vi: "màu đen", e: "col:#212121" }, { w: "white", vi: "màu trắng", e: "col:#FFFFFF" },
        { w: "pink", vi: "màu hồng", e: "col:#F06292" }, { w: "brown", vi: "màu nâu", e: "col:#795548" }
      ],
      pat: [
        { en: "What colour is it? It's blue.", vi: "Nó màu gì? Nó màu xanh dương.", key: "blue" },
        { en: "What colour are they? They're green.", vi: "Chúng màu gì? Chúng màu xanh lá.", key: "They're" }
      ],
      qa: [{ q: "What colour is your pen?", a: "It's red.", vi: "Bút của bạn màu gì? – Nó màu đỏ." },
           { q: "What colour are your books?", a: "They're green.", vi: "Sách của bạn màu gì? – Chúng màu xanh lá." }],
      dlg: [
        ["Bi", "What colour is your pen?", "Bút của bạn màu gì?"],
        ["Mai", "It's red.", "Nó màu đỏ."],
        ["Bi", "And what colour are your books?", "Còn sách của bạn màu gì?"],
        ["Mai", "They're green.", "Chúng màu xanh lá."]
      ],
      dq: [{ q: "What colour is Mai's pen?", o: ["red", "green", "blue"], a: 0 },
           { q: "What colour are Mai's books?", o: ["green", "red", "black"], a: 0 }],
      read: {
        t: "My colourful things",
        s: [["Look at my things!", "Nhìn đồ dùng của mình này!"], ["My school bag is black.", "Cặp sách của mình màu đen."],
            ["My ruler is yellow.", "Thước kẻ của mình màu vàng."], ["My pencils are red and blue.", "Bút chì của mình màu đỏ và xanh dương."],
            ["My notebooks are green.", "Vở của mình màu xanh lá."], ["What colour is your school bag?", "Cặp sách của bạn màu gì?"]],
        q: [{ q: "What colour is the school bag?", o: ["black", "yellow", "green"], a: 0, vi: "Cặp sách màu gì?" },
            { q: "What colour is the ruler?", o: ["yellow", "red", "blue"], a: 0, vi: "Thước kẻ màu gì?" },
            { q: "What colour are the notebooks?", o: ["green", "black", "pink"], a: 0, vi: "Vở màu gì?" }]
      },
      ph: { s: "bl", ipa: "/bl/", w: [["blue", "col:#1E88E5"], ["black", "col:#212121"], ["blocks", "🧱"]] },
      tpl: "It's {w}.",
      parent: [{ q: "What colour is it?", a: "It's pink.", vi: "Chỉ vào đồ vật quanh nhà." },
               { q: "What colour are your shoes?", a: "They're white.", vi: "Luyện câu số nhiều với They're." }]
    },
    {
      id: "u10", theme: 1, title: "Break time activities", vi: "Giờ ra chơi", icon: "⚽", link: ["l6"], gram: "g5",
      words: [
        { w: "play football", vi: "chơi bóng đá", e: "⚽" }, { w: "play basketball", vi: "chơi bóng rổ", e: "🏀" },
        { w: "play volleyball", vi: "chơi bóng chuyền", e: "🏐" }, { w: "play badminton", vi: "chơi cầu lông", e: "🏸" },
        { w: "play chess", vi: "chơi cờ vua", e: "♟️" }, { w: "play table tennis", vi: "chơi bóng bàn", e: "🏓" },
        { w: "do puzzles", vi: "chơi xếp hình", e: "🧩" }
      ],
      pat: [
        { en: "What do you do at break time? I play chess.", vi: "Bạn làm gì vào giờ ra chơi? Mình chơi cờ vua.", key: "chess" }
      ],
      qa: [{ q: "What do you do at break time?", a: "I play football.", vi: "Giờ ra chơi bạn làm gì? – Mình chơi bóng đá." }],
      dlg: [
        ["Nam", "What do you do at break time, Bi?", "Giờ ra chơi bạn làm gì, Bi?"],
        ["Bi", "I play football. And you?", "Mình chơi bóng đá. Còn bạn?"],
        ["Nam", "I play chess with Mai.", "Mình chơi cờ vua với Mai."],
        ["Bi", "That's fun!", "Vui thế!"]
      ],
      dq: [{ q: "What does Bi do at break time?", o: ["He plays football.", "He plays chess.", "He reads books."], a: 0 },
           { q: "Who plays chess with Nam?", o: ["Mai", "Bi", "Lucy"], a: 0 }],
      read: {
        t: "Break time",
        s: [["At break time, we go to the playground.", "Giờ ra chơi, chúng mình ra sân chơi."],
            ["Nam and I play football.", "Nam và mình chơi bóng đá."], ["Mai and Linh play badminton.", "Mai và Linh chơi cầu lông."],
            ["Ben plays chess in the classroom.", "Ben chơi cờ vua trong lớp."], ["We have fun at break time!", "Giờ ra chơi chúng mình rất vui!"]],
        q: [{ q: "What do Nam and Bi play?", o: ["football", "chess", "badminton"], a: 0, vi: "Nam và Bi chơi gì?" },
            { q: "What do Mai and Linh play?", o: ["badminton", "football", "chess"], a: 0, vi: "Mai và Linh chơi gì?" },
            { q: "Where does Ben play chess?", o: ["in the classroom", "in the playground", "at home"], a: 0, vi: "Ben chơi cờ ở đâu?" }]
      },
      ph: { s: "p", ipa: "/p/", w: [["play", "▶️"], ["pen", "🖊️"], ["pig", "🐷"]] },
      tpl: "I {w}.",
      parent: [{ q: "What do you do at break time?", a: "I play football.", vi: "Hỏi con sau giờ học." },
               { q: "Do you play chess?", a: "Yes, I do.", vi: "Hỏi thêm các trò khác." }]
    },

    /* ---------------- CHỦ ĐIỂM 3 ---------------- */
    {
      id: "u11", theme: 2, title: "My family", vi: "Gia đình em", icon: "👨‍👩‍👧‍👦", link: ["l3"], gram: "g1",
      words: [
        { w: "grandfather", vi: "ông", e: "👴" }, { w: "grandmother", vi: "bà", e: "👵" },
        { w: "father", vi: "bố", e: "👨" }, { w: "mother", vi: "mẹ", e: "👩" },
        { w: "brother", vi: "anh/em trai", e: "👦" }, { w: "sister", vi: "chị/em gái", e: "👧" },
        { w: "family", vi: "gia đình", e: "👨‍👩‍👧‍👦" }
      ],
      pat: [
        { en: "Who's that? It's my brother.", vi: "Đó là ai? Đó là anh trai mình.", key: "brother" },
        { en: "How old is he? He's twelve.", vi: "Anh ấy bao nhiêu tuổi? Anh ấy mười hai tuổi.", key: "He's" }
      ],
      qa: [{ q: "Who's that?", a: "It's my sister.", vi: "Đó là ai? – Đó là chị mình." },
           { q: "How old is your brother?", a: "He's twelve.", vi: "Anh bạn bao nhiêu tuổi? – Anh ấy mười hai tuổi." }],
      dlg: [
        ["Mai", "Who's that man?", "Người đàn ông kia là ai thế?"],
        ["Bi", "He's my father.", "Đó là bố mình."],
        ["Mai", "And who's that girl?", "Còn bạn gái kia là ai?"],
        ["Bi", "She's my sister, Na. She's five years old.", "Đó là em gái mình, Na. Em ấy năm tuổi."]
      ],
      dq: [{ q: "Who's the man?", o: ["Bi's father", "Bi's brother", "Bi's grandfather"], a: 0 },
           { q: "How old is Na?", o: ["five", "eight", "twelve"], a: 0 }],
      read: {
        t: "My family",
        s: [["This is my family.", "Đây là gia đình mình."], ["There are five people in my family.", "Nhà mình có năm người."],
            ["My father, my mother, my brother, my sister and me.", "Bố, mẹ, anh trai, em gái và mình."],
            ["My brother is twelve years old.", "Anh trai mình mười hai tuổi."], ["My sister is five.", "Em gái mình năm tuổi."], ["I love my family!", "Mình yêu gia đình mình!"]],
        q: [{ q: "How many people are there in the family?", o: ["five", "four", "six"], a: 0, vi: "Gia đình có mấy người?" },
            { q: "How old is the brother?", o: ["twelve", "five", "eight"], a: 0, vi: "Anh trai bao nhiêu tuổi?" },
            { q: "How old is the sister?", o: ["five", "twelve", "nine"], a: 0, vi: "Em gái bao nhiêu tuổi?" }]
      },
      ph: { s: "br", ipa: "/br/", w: [["brother", "👦"], ["bread", "🍞"], ["brown", "col:#795548"]] },
      tpl: "This is my {w}.",
      parent: [{ q: "Who's that?", a: "It's my grandmother.", vi: "Xem ảnh gia đình cùng con." },
               { q: "How old is your sister?", a: "She's five.", vi: "Hỏi tuổi các thành viên." }]
    },
    {
      id: "u12", theme: 2, title: "Jobs", vi: "Nghề nghiệp", icon: "🧑‍⚕️", link: ["l3"], gram: "g1",
      words: [
        { w: "teacher", vi: "giáo viên", e: "🧑‍🏫" }, { w: "doctor", vi: "bác sĩ", e: "🩺" },
        { w: "nurse", vi: "y tá", e: "👩‍⚕️" }, { w: "farmer", vi: "nông dân", e: "🧑‍🌾" },
        { w: "driver", vi: "tài xế", e: "🚕" }, { w: "worker", vi: "công nhân", e: "👷" },
        { w: "cook", vi: "đầu bếp", e: "🧑‍🍳" }
      ],
      pat: [
        { en: "What's his job? He's a doctor.", vi: "Bố ấy làm nghề gì? Bố ấy là bác sĩ.", key: "doctor" },
        { en: "What's her job? She's a nurse.", vi: "Mẹ ấy làm nghề gì? Mẹ ấy là y tá.", key: "She's" }
      ],
      qa: [{ q: "What's your father's job?", a: "He's a driver.", vi: "Bố bạn làm nghề gì? – Bố mình là tài xế." },
           { q: "What's your mother's job?", a: "She's a teacher.", vi: "Mẹ bạn làm nghề gì? – Mẹ mình là giáo viên." }],
      dlg: [
        ["Lucy", "What's your father's job, Bi?", "Bố bạn làm nghề gì, Bi?"],
        ["Bi", "He's a driver.", "Bố mình là tài xế."],
        ["Lucy", "What's your mother's job?", "Còn mẹ bạn làm nghề gì?"],
        ["Bi", "She's a teacher.", "Mẹ mình là giáo viên."]
      ],
      dq: [{ q: "What's Bi's father's job?", o: ["a driver", "a doctor", "a farmer"], a: 0 },
           { q: "What's Bi's mother's job?", o: ["a teacher", "a nurse", "a cook"], a: 0 }],
      read: {
        t: "Lucy's family",
        s: [["My name is Lucy.", "Mình tên là Lucy."], ["My father is a doctor.", "Bố mình là bác sĩ."],
            ["My mother is a nurse.", "Mẹ mình là y tá."], ["My grandfather is a farmer.", "Ông mình là nông dân."],
            ["My grandmother is a cook.", "Bà mình là đầu bếp."], ["What's your father's job?", "Bố bạn làm nghề gì?"]],
        q: [{ q: "What's Lucy's father's job?", o: ["a doctor", "a farmer", "a cook"], a: 0, vi: "Bố Lucy làm nghề gì?" },
            { q: "Who is a nurse?", o: ["Lucy's mother", "Lucy's grandmother", "Lucy"], a: 0, vi: "Ai là y tá?" },
            { q: "What's her grandfather's job?", o: ["a farmer", "a doctor", "a driver"], a: 0, vi: "Ông của Lucy làm nghề gì?" }]
      },
      ph: { s: "d", ipa: "/d/", w: [["doctor", "🩺"], ["driver", "🚕"], ["dog", "🐶"]] },
      tpl: "He's a {w}.",
      parent: [{ q: "What's my job?", a: "You're a … (nghề của ba mẹ).", vi: "Kể cho con nghề của ba mẹ bằng tiếng Anh." },
               { q: "What's his job?", a: "He's a doctor.", vi: "Xem tranh nghề nghiệp để con trả lời." }]
    },
    {
      id: "u13", theme: 2, title: "My house", vi: "Ngôi nhà của em", icon: "🏠", link: ["l12"], gram: "g7",
      words: [
        { w: "house", vi: "ngôi nhà", e: "🏠" }, { w: "living room", vi: "phòng khách", e: "🛋️" },
        { w: "kitchen", vi: "nhà bếp", e: "🍳" }, { w: "bedroom", vi: "phòng ngủ", e: "🛏️" },
        { w: "bathroom", vi: "phòng tắm", e: "🛁" }, { w: "dining room", vi: "phòng ăn", e: "🍽️" },
        { w: "garden", vi: "khu vườn", e: "🌻" }
      ],
      pat: [
        { en: "Where's the kitchen? It's here.", vi: "Nhà bếp ở đâu? Ở đây.", key: "here" },
        { en: "Where's the bathroom? It's there.", vi: "Phòng tắm ở đâu? Ở kia.", key: "there" }
      ],
      qa: [{ q: "Where's the bedroom?", a: "It's there.", vi: "Phòng ngủ ở đâu? – Ở kia." },
           { q: "Is this your house?", a: "Yes, it is. Come in, please.", vi: "Đây là nhà bạn à? – Đúng rồi. Mời bạn vào." }],
      dlg: [
        ["Lucy", "Is this your house, Bi?", "Đây là nhà bạn à, Bi?"],
        ["Bi", "Yes, it is. Come in, please.", "Đúng rồi. Mời bạn vào."],
        ["Lucy", "Where's the bathroom?", "Phòng tắm ở đâu?"],
        ["Bi", "It's there.", "Ở đằng kia."]
      ],
      dq: [{ q: "Whose house is it?", o: ["Bi's", "Lucy's", "Mai's"], a: 0 },
           { q: "What does Lucy ask about?", o: ["the bathroom", "the kitchen", "the garden"], a: 0 }],
      read: {
        t: "My house",
        s: [["This is my house.", "Đây là nhà mình."], ["It's small but nice.", "Nhà nhỏ nhưng đẹp."],
            ["This is the living room.", "Đây là phòng khách."], ["The kitchen is there.", "Nhà bếp ở đằng kia."],
            ["My bedroom is here.", "Phòng ngủ của mình ở đây."], ["There is a small garden.", "Có một khu vườn nhỏ."], ["I like my house.", "Mình thích nhà mình."]],
        q: [{ q: "Is the house big?", o: ["No, it's small.", "Yes, it's big.", "It's a garden."], a: 0, vi: "Ngôi nhà có to không?" },
            { q: "Where is the kitchen?", o: ["It's there.", "It's here.", "In the garden."], a: 0, vi: "Nhà bếp ở đâu?" },
            { q: "Is there a garden?", o: ["Yes, a small garden.", "No, there isn't.", "Yes, a big garden."], a: 0, vi: "Có khu vườn không?" }]
      },
      ph: { s: "b", ipa: "/b/", w: [["bathroom", "🛁"], ["bedroom", "🛏️"], ["ball", "⚽"]] },
      tpl: "This is the {w}.", tplSkip: ["house"],
      parent: [{ q: "Where's the kitchen?", a: "It's there.", vi: "Đi một vòng nhà, con chỉ và nói." },
               { q: "Where are you?", a: "I'm in the bedroom.", vi: "Chơi trốn tìm, gọi nhau bằng tiếng Anh." }]
    },
    {
      id: "u14", theme: 2, title: "My bedroom", vi: "Phòng ngủ của em", icon: "🛏️", link: ["l6"], gram: "g7",
      words: [
        { w: "bed", vi: "cái giường", e: "🛏️" }, { w: "chair", vi: "cái ghế", e: "🪑" },
        { w: "table", vi: "cái bàn", e: "svg:table" }, { w: "lamp", vi: "cái đèn", e: "💡" },
        { w: "door", vi: "cửa ra vào", e: "🚪" }, { w: "window", vi: "cửa sổ", e: "🪟" },
        { w: "picture", vi: "bức tranh", e: "🖼️" }
      ],
      pat: [
        { en: "Where's the lamp? It's on the table.", vi: "Cái đèn ở đâu? Nó ở trên bàn.", key: "on" },
        { en: "The ball is in the box.", vi: "Quả bóng ở trong hộp.", key: "in" }
      ],
      qa: [{ q: "Where's your school bag?", a: "It's on the chair.", vi: "Cặp của con đâu? – Ở trên ghế ạ." },
           { q: "Where's the ball?", a: "It's in the box.", vi: "Quả bóng ở đâu? – Ở trong hộp." }],
      dlg: [
        ["Mum", "Bi, where's your school bag?", "Bi ơi, cặp của con đâu?"],
        ["Bi", "It's on the chair, Mum.", "Ở trên ghế ạ, mẹ."],
        ["Mum", "And where are your books?", "Thế sách của con đâu?"],
        ["Bi", "They're in the bag.", "Ở trong cặp ạ."]
      ],
      dq: [{ q: "Where's Bi's school bag?", o: ["on the chair", "on the bed", "in the box"], a: 0 },
           { q: "Where are the books?", o: ["in the bag", "on the table", "on the chair"], a: 0 }],
      read: {
        t: "My bedroom",
        s: [["This is my bedroom.", "Đây là phòng ngủ của mình."], ["There is a bed and a table.", "Có một cái giường và một cái bàn."],
            ["The lamp is on the table.", "Cái đèn ở trên bàn."], ["My books are on the table, too.", "Sách của mình cũng ở trên bàn."],
            ["My teddy bear is on the bed.", "Gấu bông của mình ở trên giường."], ["My ball is in the box.", "Quả bóng của mình ở trong hộp."]],
        q: [{ q: "Where's the lamp?", o: ["on the table", "on the bed", "in the box"], a: 0, vi: "Cái đèn ở đâu?" },
            { q: "Where's the teddy bear?", o: ["on the bed", "on the table", "in the box"], a: 0, vi: "Gấu bông ở đâu?" },
            { q: "Where's the ball?", o: ["in the box", "on the bed", "on the chair"], a: 0, vi: "Quả bóng ở đâu?" }]
      },
      ph: { s: "w", ipa: "/w/", w: [["window", "🪟"], ["water", "💧"], ["white", "col:#FFFFFF"]] },
      tpl: "This is my {w}.",
      parent: [{ q: "Where's your teddy bear?", a: "It's on the bed.", vi: "Giấu đồ chơi trong phòng, con tìm và nói vị trí." },
               { q: "Is the lamp on the table?", a: "Yes, it is.", vi: "Hỏi về đồ vật trong phòng con." }]
    },
    {
      id: "u15", theme: 2, title: "At the dining table", vi: "Bên bàn ăn", icon: "🍽️", link: ["l11"], gram: "g7",
      words: [
        { w: "rice", vi: "cơm", e: "🍚" }, { w: "bread", vi: "bánh mì", e: "🍞" },
        { w: "milk", vi: "sữa", e: "🥛" }, { w: "juice", vi: "nước ép", e: "🧃" },
        { w: "water", vi: "nước", e: "💧" }, { w: "chicken", vi: "thịt gà", e: "🍗" },
        { w: "fish", vi: "cá", e: "🐟" }, { w: "eggs", vi: "trứng", e: "🥚" }
      ],
      pat: [
        { en: "Would you like some juice? Yes, please.", vi: "Bạn có muốn uống nước ép không? Có, cảm ơn.", key: "juice" },
        { en: "Would you like some fish? No, thanks.", vi: "Bạn có muốn ăn cá không? Không, cảm ơn.", key: "thanks" }
      ],
      qa: [{ q: "Would you like some juice?", a: "Yes, please.", vi: "Bạn muốn uống nước ép không? – Có, cảm ơn." },
           { q: "Would you like some fish?", a: "No, thanks.", vi: "Bạn muốn ăn cá không? – Không, cảm ơn." }],
      dlg: [
        ["Mum", "Would you like some fish, Bi?", "Con có muốn ăn cá không, Bi?"],
        ["Bi", "No, thanks.", "Dạ không, cảm ơn mẹ."],
        ["Mum", "Would you like some chicken?", "Con có muốn ăn thịt gà không?"],
        ["Bi", "Yes, please. I love chicken!", "Dạ có. Con rất thích thịt gà!"]
      ],
      dq: [{ q: "Does Bi want fish?", o: ["No, he doesn't.", "Yes, he does.", "He wants milk."], a: 0 },
           { q: "What does Bi love?", o: ["chicken", "fish", "rice"], a: 0 }],
      read: {
        t: "Dinner time",
        s: [["It's dinner time.", "Đến giờ ăn tối rồi."], ["My family is at the dining table.", "Cả nhà mình ngồi bên bàn ăn."],
            ["We have rice, fish, chicken and eggs.", "Có cơm, cá, thịt gà và trứng."], ["My father would like some water.", "Bố mình muốn uống nước."],
            ["My sister would like some milk.", "Em gái mình muốn uống sữa."], ["I'd like some orange juice. Yummy!", "Mình muốn uống nước cam. Ngon quá!"]],
        q: [{ q: "What would the father like?", o: ["some water", "some milk", "some juice"], a: 0, vi: "Bố muốn uống gì?" },
            { q: "What would the sister like?", o: ["some milk", "some water", "some rice"], a: 0, vi: "Em gái muốn uống gì?" },
            { q: "What would the child like?", o: ["some orange juice", "some milk", "some fish"], a: 0, vi: "Bạn nhỏ muốn uống gì?" }]
      },
      ph: { s: "ch", ipa: "/tʃ/", w: [["chicken", "🍗"], ["chair", "🪑"], ["cheese", "🧀"]] },
      tpl: "I'd like some {w}.",
      parent: [{ q: "Would you like some milk?", a: "Yes, please. / No, thanks.", vi: "Hỏi con trong mỗi bữa ăn." },
               { q: "What would you like?", a: "I'd like some rice.", vi: "Để con tự chọn món bằng tiếng Anh." }]
    },

    /* ---------------- CHỦ ĐIỂM 4 ---------------- */
    {
      id: "u16", theme: 3, title: "My pets", vi: "Thú cưng của em", icon: "🐶", link: ["l10"], gram: "g4",
      words: [
        { w: "cat", vi: "con mèo", e: "🐱" }, { w: "dog", vi: "con chó", e: "🐶" },
        { w: "rabbit", vi: "con thỏ", e: "🐰" }, { w: "parrot", vi: "con vẹt", e: "🦜" },
        { w: "goldfish", vi: "cá vàng", e: "🐠" }, { w: "hamster", vi: "chuột hamster", e: "🐹" },
        { w: "tortoise", vi: "con rùa", e: "🐢" }
      ],
      pat: [
        { en: "Do you have any pets? Yes, I do. I have a dog.", vi: "Bạn có thú cưng không? Có. Mình có một con chó.", key: "dog" },
        { en: "He has two cats.", vi: "Bạn ấy có hai con mèo.", key: "has" }
      ],
      qa: [{ q: "Do you have any pets?", a: "Yes, I do. I have a dog.", vi: "Bạn có thú cưng không? – Có. Mình có một con chó." },
           { q: "How many cats does Lucy have?", a: "She has two cats.", vi: "Lucy có mấy con mèo? – Bạn ấy có hai con mèo." }],
      dlg: [
        ["Bi", "Do you have any pets, Lucy?", "Bạn có thú cưng không, Lucy?"],
        ["Lucy", "Yes, I do. I have two cats.", "Có. Mình có hai con mèo."],
        ["Bi", "I have a dog. His name is Lu.", "Mình có một con chó. Nó tên là Lu."],
        ["Lucy", "Cool!", "Hay quá!"]
      ],
      dq: [{ q: "How many cats does Lucy have?", o: ["two", "one", "three"], a: 0 },
           { q: "What's the dog's name?", o: ["Lu", "Bi", "Ben"], a: 0 }],
      read: {
        t: "My pets",
        s: [["I have three pets.", "Mình có ba con thú cưng."], ["I have a dog, a cat and a parrot.", "Mình có một con chó, một con mèo và một con vẹt."],
            ["My dog is black.", "Con chó của mình màu đen."], ["My cat is white.", "Con mèo của mình màu trắng."],
            ["My parrot is green and red.", "Con vẹt của mình màu xanh lá và đỏ."], ["My friend Nam has two goldfish.", "Bạn Nam có hai con cá vàng."]],
        q: [{ q: "How many pets are there?", o: ["three", "two", "four"], a: 0, vi: "Có mấy con thú cưng?" },
            { q: "What colour is the cat?", o: ["white", "black", "green"], a: 0, vi: "Con mèo màu gì?" },
            { q: "What does Nam have?", o: ["two goldfish", "a parrot", "a dog"], a: 0, vi: "Nam có gì?" }]
      },
      ph: { s: "t", ipa: "/t/", w: [["tortoise", "🐢"], ["tiger", "🐯"], ["ten", "num:10"]] },
      tpl: "I have a {w}.",
      parent: [{ q: "Do you have any pets?", a: "Yes, I do. / No, I don't.", vi: "Hỏi về thú cưng của nhà hoặc của bạn." },
               { q: "What pet do you like?", a: "I like rabbits.", vi: "Con kể con vật mình thích." }]
    },
    {
      id: "u17", theme: 3, title: "Our toys", vi: "Đồ chơi của chúng mình", icon: "🧸", link: ["l6", "l8"], gram: "g2",
      words: [
        { w: "doll", vi: "búp bê", e: "🪆" }, { w: "car", vi: "ô tô", e: "🚗" },
        { w: "ship", vi: "con tàu", e: "🚢" }, { w: "plane", vi: "máy bay", e: "✈️" },
        { w: "kite", vi: "con diều", e: "🪁" }, { w: "teddy bear", vi: "gấu bông", e: "🧸" },
        { w: "robot", vi: "người máy", e: "🤖" }, { w: "truck", vi: "xe tải", e: "🚚" }
      ],
      pat: [
        { en: "How many robots do you have? I have four robots.", vi: "Bạn có bao nhiêu người máy? Mình có bốn người máy.", key: "four" },
        { en: "I have two dolls.", vi: "Mình có hai con búp bê.", key: "dolls" }
      ],
      qa: [{ q: "How many cars do you have?", a: "I have three cars.", vi: "Bạn có mấy chiếc ô tô? – Mình có ba chiếc." },
           { q: "Do you have a kite?", a: "Yes, I do.", vi: "Bạn có con diều không? – Có." }],
      dlg: [
        ["Mai", "I like your robots! How many robots do you have?", "Mình thích người máy của bạn! Bạn có mấy người máy?"],
        ["Bi", "I have four robots.", "Mình có bốn người máy."],
        ["Mai", "I have five teddy bears.", "Mình có năm con gấu bông."],
        ["Bi", "Wow!", "Ồ!"]
      ],
      dq: [{ q: "How many robots does Bi have?", o: ["four", "five", "two"], a: 0 },
           { q: "What does Mai have?", o: ["five teddy bears", "four robots", "two dolls"], a: 0 }],
      read: {
        t: "Our toys",
        s: [["Look at my toys!", "Nhìn đồ chơi của mình này!"], ["I have two cars and a truck.", "Mình có hai ô tô và một xe tải."],
            ["I have three planes.", "Mình có ba máy bay."], ["I have one robot.", "Mình có một người máy."],
            ["My sister has four dolls and a teddy bear.", "Em gái mình có bốn búp bê và một gấu bông."], ["We play with our toys every day.", "Ngày nào chúng mình cũng chơi đồ chơi."]],
        q: [{ q: "How many planes are there?", o: ["three", "two", "one"], a: 0, vi: "Có mấy chiếc máy bay?" },
            { q: "How many dolls does the sister have?", o: ["four", "three", "one"], a: 0, vi: "Em gái có mấy búp bê?" },
            { q: "How many robots are there?", o: ["one", "two", "four"], a: 0, vi: "Có mấy người máy?" }]
      },
      ph: { s: "tr", ipa: "/tr/", w: [["truck", "🚚"], ["train", "🚂"], ["tree", "🌳"]] },
      tpl: "I have a {w}.",
      parent: [{ q: "How many cars do you have?", a: "I have three cars.", vi: "Cùng con đếm đồ chơi trong hộp." },
               { q: "What's your favourite toy?", a: "My robot!", vi: "Con kể món đồ chơi yêu thích." }]
    },
    {
      id: "u18", theme: 3, title: "Playing and doing", vi: "Đang chơi, đang làm", icon: "📖", link: ["l3"], gram: "g6",
      words: [
        { w: "reading", vi: "đang đọc", e: "📖" }, { w: "writing", vi: "đang viết", e: "✍️" },
        { w: "drawing", vi: "đang vẽ", e: "🖍️" }, { w: "singing", vi: "đang hát", e: "🎤" },
        { w: "dancing", vi: "đang nhảy", e: "💃" }, { w: "listening to music", vi: "đang nghe nhạc", e: "🎧" },
        { w: "watching TV", vi: "đang xem tivi", e: "📺" }
      ],
      pat: [
        { en: "What are you doing? I'm reading.", vi: "Bạn đang làm gì? Mình đang đọc sách.", key: "reading" },
        { en: "What's she doing? She's singing.", vi: "Bạn ấy đang làm gì? Bạn ấy đang hát.", key: "singing" }
      ],
      qa: [{ q: "What are you doing?", a: "I'm drawing a cat.", vi: "Con đang làm gì? – Con đang vẽ một con mèo." },
           { q: "What's Na doing?", a: "She's watching TV.", vi: "Na đang làm gì? – Em ấy đang xem tivi." }],
      dlg: [
        ["Mum", "Bi, what are you doing?", "Bi ơi, con đang làm gì đấy?"],
        ["Bi", "I'm drawing a cat.", "Con đang vẽ một con mèo ạ."],
        ["Mum", "What's Na doing?", "Na đang làm gì?"],
        ["Bi", "She's watching TV.", "Em ấy đang xem tivi ạ."]
      ],
      dq: [{ q: "What is Bi doing?", o: ["drawing a cat", "reading a book", "watching TV"], a: 0 },
           { q: "What is Na doing?", o: ["watching TV", "singing", "writing"], a: 0 }],
      read: {
        t: "Sunday at home",
        s: [["It's Sunday. My family is at home.", "Hôm nay là Chủ nhật. Cả nhà mình ở nhà."], ["My father is reading a book.", "Bố mình đang đọc sách."],
            ["My mother is cooking.", "Mẹ mình đang nấu ăn."], ["My sister is watching TV.", "Em gái mình đang xem tivi."],
            ["And I'm drawing a picture.", "Còn mình đang vẽ tranh."], ["What are you doing?", "Bạn đang làm gì?"]],
        q: [{ q: "What is the father doing?", o: ["reading a book", "cooking", "watching TV"], a: 0, vi: "Bố đang làm gì?" },
            { q: "Who is cooking?", o: ["the mother", "the sister", "the father"], a: 0, vi: "Ai đang nấu ăn?" },
            { q: "What is the child doing?", o: ["drawing a picture", "singing", "reading"], a: 0, vi: "Bạn nhỏ đang làm gì?" }]
      },
      ph: { s: "ing", ipa: "/ɪŋ/", w: [["singing", "🎤"], ["reading", "📖"], ["drawing", "🖍️"]] },
      tpl: "I'm {w}.",
      parent: [{ q: "What are you doing?", a: "I'm reading.", vi: "Hỏi con lúc con đang làm việc gì đó." },
               { q: "What's Dad doing?", a: "He's cooking.", vi: "Con tả việc người khác đang làm." }]
    },
    {
      id: "u19", theme: 3, title: "Outdoor activities", vi: "Hoạt động ngoài trời", icon: "🪁", link: ["l12"], gram: "g6",
      words: [
        { w: "running", vi: "đang chạy", e: "🏃" }, { w: "walking", vi: "đang đi bộ", e: "🚶" },
        { w: "flying a kite", vi: "đang thả diều", e: "🪁" }, { w: "riding a bike", vi: "đang đạp xe", e: "🚴" },
        { w: "skating", vi: "đang trượt patin", e: "🛼" }, { w: "swimming", vi: "đang bơi", e: "🏊" },
        { w: "playing football", vi: "đang chơi bóng đá", e: "⚽" }
      ],
      pat: [
        { en: "What's he doing? He's running.", vi: "Bạn ấy đang làm gì? Bạn ấy đang chạy.", key: "running" },
        { en: "What are they doing? They're flying a kite.", vi: "Các bạn ấy đang làm gì? Các bạn đang thả diều.", key: "They're" }
      ],
      qa: [{ q: "What's Nam doing?", a: "He's riding a bike.", vi: "Nam đang làm gì? – Bạn ấy đang đạp xe." },
           { q: "What are Ben and Lucy doing?", a: "They're flying a kite.", vi: "Ben và Lucy đang làm gì? – Các bạn đang thả diều." }],
      dlg: [
        ["Mai", "Look! What's Nam doing?", "Nhìn kìa! Nam đang làm gì thế?"],
        ["Bi", "He's riding a bike.", "Bạn ấy đang đạp xe."],
        ["Mai", "What are Ben and Lucy doing?", "Ben và Lucy đang làm gì?"],
        ["Bi", "They're flying a kite.", "Các bạn ấy đang thả diều."]
      ],
      dq: [{ q: "What is Nam doing?", o: ["riding a bike", "running", "skating"], a: 0 },
           { q: "What are Ben and Lucy doing?", o: ["flying a kite", "swimming", "walking"], a: 0 }],
      read: {
        t: "In the park",
        s: [["It's sunny today.", "Hôm nay trời nắng."], ["We are in the park.", "Chúng mình đang ở công viên."],
            ["Nam is riding a bike.", "Nam đang đạp xe."], ["Mai is skating.", "Mai đang trượt patin."],
            ["Ben and Lucy are flying a kite.", "Ben và Lucy đang thả diều."], ["My dog Lu is running. We are happy!", "Chó Lu của mình đang chạy. Chúng mình rất vui!"]],
        q: [{ q: "What is Mai doing?", o: ["skating", "running", "swimming"], a: 0, vi: "Mai đang làm gì?" },
            { q: "What are Ben and Lucy doing?", o: ["flying a kite", "riding a bike", "walking"], a: 0, vi: "Ben và Lucy đang làm gì?" },
            { q: "What is the dog doing?", o: ["running", "sleeping", "swimming"], a: 0, vi: "Con chó đang làm gì?" }]
      },
      ph: { s: "sk", ipa: "/sk/", w: [["skating", "🛼"], ["school", "🏫"], ["sky", "🌤️"]] },
      tpl: "He's {w}.",
      parent: [{ q: "What's that boy doing?", a: "He's running.", vi: "Đi công viên, hỏi con về người xung quanh." },
               { q: "What are they doing?", a: "They're playing football.", vi: "Luyện câu số nhiều They're." }]
    },
    {
      id: "u20", theme: 3, title: "At the zoo", vi: "Ở sở thú", icon: "🦒", link: ["l10"], gram: "g2",
      words: [
        { w: "elephant", vi: "con voi", e: "🐘" }, { w: "monkey", vi: "con khỉ", e: "🐵" },
        { w: "tiger", vi: "con hổ", e: "🐯" }, { w: "giraffe", vi: "hươu cao cổ", e: "🦒" },
        { w: "lion", vi: "sư tử", e: "🦁" }, { w: "bear", vi: "con gấu", e: "🐻" },
        { w: "zebra", vi: "ngựa vằn", e: "🦓" }, { w: "crocodile", vi: "cá sấu", e: "🐊" }
      ],
      pat: [
        { en: "What's that? It's a giraffe.", vi: "Kia là con gì? Đó là con hươu cao cổ.", key: "giraffe" },
        { en: "What are those? They're monkeys.", vi: "Những con kia là gì? Đó là những con khỉ.", key: "monkeys" }
      ],
      qa: [{ q: "What's that?", a: "It's an elephant.", vi: "Kia là con gì? – Đó là con voi." },
           { q: "What are those?", a: "They're zebras.", vi: "Những con kia là gì? – Đó là những con ngựa vằn." }],
      dlg: [
        ["Bi", "What are those, Dad?", "Bố ơi, những con kia là con gì?"],
        ["Dad", "They're zebras.", "Đó là những con ngựa vằn."],
        ["Bi", "And what's that?", "Còn con kia là con gì?"],
        ["Dad", "It's an elephant. It's very big!", "Đó là con voi. Nó to lắm!"]
      ],
      dq: [{ q: "What are those?", o: ["zebras", "monkeys", "tigers"], a: 0 },
           { q: "What is very big?", o: ["the elephant", "the zebra", "the monkey"], a: 0 }],
      read: {
        t: "At the zoo",
        s: [["Today my class is at the zoo.", "Hôm nay lớp mình đi sở thú."], ["The elephants are big.", "Những con voi rất to."],
            ["The monkeys are funny. They are climbing.", "Những con khỉ rất ngộ nghĩnh. Chúng đang leo trèo."],
            ["The tiger is sleeping.", "Con hổ đang ngủ."], ["The giraffes are eating leaves.", "Những con hươu cao cổ đang ăn lá."], ["I like the monkeys!", "Mình thích những con khỉ!"]],
        q: [{ q: "Which animals are funny?", o: ["the monkeys", "the elephants", "the tiger"], a: 0, vi: "Con vật nào ngộ nghĩnh?" },
            { q: "What is the tiger doing?", o: ["sleeping", "eating", "climbing"], a: 0, vi: "Con hổ đang làm gì?" },
            { q: "What are the giraffes doing?", o: ["eating leaves", "sleeping", "running"], a: 0, vi: "Hươu cao cổ đang làm gì?" }]
      },
      ph: { s: "z", ipa: "/z/", w: [["zoo", "🦒"], ["zebra", "🦓"], ["zero", "num:0"]] },
      tpl: "It's a {w}.",
      parent: [{ q: "What's that?", a: "It's a lion.", vi: "Xem sách hoặc video về sở thú cùng con." },
               { q: "What are those?", a: "They're monkeys.", vi: "Luyện số nhiều: thêm -s cho tên con vật." }]
    }
  ],

  /* ====================== NGỮ PHÁP (7 chủ điểm theo khung) ====================== */
  grammar: [
    {
      id: "g1", title: "Động từ To be", en: "I am, you are, he is", icon: "🙋",
      explain: "Khi nói mình là ai, bao nhiêu tuổi, khỏe hay buồn, ta dùng am / is / are. Mỗi người đi với một từ riêng:",
      table: [["I", "am", "I'm Bi."], ["You / We / They", "are", "You're my friend."], ["He / She / It", "is", "She's eight."]],
      tip: "Viết gọn: I am → I'm, he is → he's, she is → she's, it is → it's, they are → they're.",
      ex: [["I'm eight years old.", "Mình tám tuổi."], ["He's my brother.", "Đó là anh trai mình."], ["They're my friends.", "Họ là bạn của mình."]],
      qs: [
        { q: "I ___ Bi.", o: ["am", "is", "are"], a: 0, why: "I đi với am." },
        { q: "She ___ my sister.", o: ["is", "am", "are"], a: 0, why: "She đi với is." },
        { q: "They ___ my friends.", o: ["are", "is", "am"], a: 0, why: "They đi với are." },
        { q: "He ___ nine years old.", o: ["is", "are", "am"], a: 0, why: "He đi với is." },
        { q: "You ___ my friend.", o: ["are", "is", "am"], a: 0, why: "You đi với are." },
        { q: "My father ___ a doctor.", o: ["is", "are", "am"], a: 0, why: "My father = he, nên dùng is." }
      ]
    },
    {
      id: "g2", title: "This, That, These, Those và số nhiều", en: "this / that / these / those", icon: "👉",
      explain: "This (cái này) và that (cái kia) cho 1 vật. These (những cái này) và those (những cái kia) cho nhiều vật. Nhiều vật thì thêm -s vào sau từ.",
      table: [["1 vật, ở gần", "This is…", "This is a pen."], ["1 vật, ở xa", "That is…", "That's a tiger."], ["Nhiều vật, ở gần", "These are…", "These are pens."], ["Nhiều vật, ở xa", "Those are…", "Those are tigers."]],
      tip: "Thêm -s: a pen → two pens, a cat → three cats. Từ tận cùng là -x, -s, -ch, -sh thì thêm -es: a box → two boxes.",
      ex: [["This is my book.", "Đây là sách của mình."], ["Those are monkeys.", "Kia là những con khỉ."], ["I have two cats.", "Mình có hai con mèo."]],
      qs: [
        { q: "___ is my pen. (ở gần, 1 cái)", o: ["This", "These", "Those"], a: 0, why: "1 vật ở gần dùng This." },
        { q: "___ are tigers. (ở xa, nhiều con)", o: ["Those", "That", "This"], a: 0, why: "Nhiều con ở xa dùng Those." },
        { q: "I have three ___.", o: ["cats", "cat", "a cat"], a: 0, why: "Số ba là nhiều, nên thêm -s: cats." },
        { q: "These ___ my books.", o: ["are", "is", "am"], a: 0, why: "These đi với are." },
        { q: "two ___", o: ["boxes", "boxs", "box"], a: 0, why: "box tận cùng bằng -x nên thêm -es." },
        { q: "That ___ a giraffe.", o: ["is", "are", "am"], a: 0, why: "That đi với is." }
      ]
    },
    {
      id: "g3", title: "Câu mệnh lệnh và xin phép", en: "Stand up! May I…?", icon: "✋",
      explain: "Muốn bảo ai làm gì, ta bắt đầu câu bằng việc cần làm: Stand up! Open your book! Muốn xin phép thì hỏi May I…? Trả lời Yes, you can (được) hoặc No, you can't (không được).",
      table: [["Bảo làm", "Động từ + …", "Sit down, please."], ["Bảo đừng làm", "Don't + động từ", "Don't talk, please."], ["Xin phép", "May I + động từ?", "May I go out?"]],
      tip: "Thêm please ở cuối câu cho lịch sự.",
      ex: [["Open your book, please.", "Các em mở sách ra."], ["May I come in?", "Em vào lớp được không ạ?"], ["Yes, you can.", "Được em."]],
      qs: [
        { q: "___ down, please.", o: ["Sit", "Sits", "Sitting"], a: 0, why: "Câu mệnh lệnh bắt đầu bằng động từ nguyên dạng: Sit." },
        { q: "___ I come in?", o: ["May", "Do", "Am"], a: 0, why: "Xin phép dùng May I…?" },
        { q: "May I go out? – Yes, you ___.", o: ["can", "are", "do"], a: 0, why: "Trả lời đồng ý: Yes, you can." },
        { q: "___ your book, please.", o: ["Open", "Opens", "Opening"], a: 0, why: "Mệnh lệnh: Open your book." },
        { q: "Close your ___.", o: ["eyes", "eye is", "eyes are"], a: 0, why: "Close your eyes = nhắm mắt lại." },
        { q: "May I sit down? – No, you ___.", o: ["can't", "don't", "aren't"], a: 0, why: "Từ chối: No, you can't." }
      ]
    },
    {
      id: "g4", title: "Have / has và like", en: "I have… He has… I like…", icon: "🎁",
      explain: "Have / has nghĩa là có. I, you, we, they đi với have. He, she, it đi với has. Like nghĩa là thích, sau like thường là việc làm có đuôi -ing.",
      table: [["I / You / We / They", "have", "I have a ruler."], ["He / She / It", "has", "He has two cats."], ["Hỏi", "Do you have…?", "Do you have a pet? – Yes, I do."], ["Thích", "like + V-ing", "I like drawing."]],
      tip: "Trả lời Do you have…? bằng Yes, I do hoặc No, I don't.",
      ex: [["I have a pencil case.", "Mình có một hộp bút."], ["She has a pink rubber.", "Bạn ấy có một cục tẩy hồng."], ["I like swimming.", "Mình thích bơi."]],
      qs: [
        { q: "I ___ a ruler.", o: ["have", "has", "am"], a: 0, why: "I đi với have." },
        { q: "He ___ two cats.", o: ["has", "have", "is"], a: 0, why: "He đi với has." },
        { q: "Do you have a pet? – Yes, I ___.", o: ["do", "am", "have"], a: 0, why: "Trả lời câu Do you…? bằng Yes, I do." },
        { q: "I like ___.", o: ["drawing", "draw is", "draws"], a: 0, why: "Sau like dùng V-ing: drawing." },
        { q: "Mai ___ a pink rubber.", o: ["has", "have", "are"], a: 0, why: "Mai = she nên dùng has." },
        { q: "Do you have a rubber? – No, I ___.", o: ["don't", "do", "not"], a: 0, why: "Trả lời phủ định: No, I don't." }
      ]
    },
    {
      id: "g5", title: "Thì hiện tại đơn (việc làm thường ngày)", en: "I play chess.", icon: "🔁",
      explain: "Khi nói việc mình thường làm (ngày nào cũng làm, lần nào cũng làm), ta dùng động từ nguyên dạng: I play football. Với he, she thêm -s: He plays chess.",
      table: [["I / You / We / They", "play", "I play chess at break time."], ["He / She", "plays", "Ben plays chess."], ["Hỏi", "What do you do…?", "What do you do at break time?"]],
      tip: "Câu hỏi: What do you do at break time? – I play badminton.",
      ex: [["I play football at break time.", "Giờ ra chơi mình chơi bóng đá."], ["We read books in the library.", "Chúng mình đọc sách ở thư viện."], ["Ben plays chess.", "Ben chơi cờ vua."]],
      qs: [
        { q: "I ___ chess at break time.", o: ["play", "plays", "playing"], a: 0, why: "I đi với động từ nguyên dạng: play." },
        { q: "What do you ___ at break time?", o: ["do", "does", "doing"], a: 0, why: "What do you do…? là câu hỏi cố định." },
        { q: "Ben ___ chess.", o: ["plays", "play", "is play"], a: 0, why: "Ben = he, thêm -s: plays." },
        { q: "We ___ badminton.", o: ["play", "plays", "is"], a: 0, why: "We đi với play." },
        { q: "Mai and Linh ___ football.", o: ["play", "plays", "is playing"], a: 0, why: "Hai bạn = they, nên dùng play." },
        { q: "At break time, I ___ puzzles.", o: ["do", "does", "am"], a: 0, why: "do puzzles = chơi xếp hình." }
      ]
    },
    {
      id: "g6", title: "Thì hiện tại tiếp diễn (đang làm)", en: "I'm reading.", icon: "⏳",
      explain: "Khi nói việc đang xảy ra ngay lúc này, ta dùng am / is / are + động từ thêm -ing.",
      table: [["I", "am + V-ing", "I'm reading."], ["He / She", "is + V-ing", "She's singing."], ["You / We / They", "are + V-ing", "They're flying a kite."], ["Hỏi", "What are you doing?", "What's he doing?"]],
      tip: "Thêm -ing: read → reading, sing → singing. Bỏ e rồi thêm -ing: dance → dancing, write → writing. Gấp đôi chữ cuối: run → running, swim → swimming.",
      ex: [["What are you doing? – I'm drawing.", "Bạn đang làm gì? – Mình đang vẽ."], ["He's running.", "Bạn ấy đang chạy."], ["They're watching TV.", "Họ đang xem tivi."]],
      qs: [
        { q: "I'm ___ a book.", o: ["reading", "read", "reads"], a: 0, why: "Sau am dùng V-ing: reading." },
        { q: "What ___ he doing?", o: ["is", "are", "am"], a: 0, why: "He đi với is." },
        { q: "She's ___.", o: ["dancing", "danceing", "dance"], a: 0, why: "dance bỏ e rồi thêm -ing: dancing." },
        { q: "They ___ flying a kite.", o: ["are", "is", "am"], a: 0, why: "They đi với are." },
        { q: "He's ___.", o: ["running", "runing", "run"], a: 0, why: "run gấp đôi n rồi thêm -ing: running." },
        { q: "What are you doing? – I'm ___.", o: ["swimming", "swim", "swims"], a: 0, why: "Đang bơi: swimming." }
      ]
    },
    {
      id: "g7", title: "Lời mời lịch sự và giới từ nơi chốn", en: "Would you like…? in, on, here, there", icon: "🍽️",
      explain: "Mời ai ăn uống, ta hỏi Would you like some…? Đồng ý: Yes, please. Từ chối: No, thanks. Nói vật ở đâu: in (bên trong), on (bên trên), here (ở đây), there (ở kia).",
      table: [["Mời", "Would you like some…?", "Would you like some juice?"], ["Trả lời", "Yes, please. / No, thanks.", "Yes, please."], ["Trong", "in", "The ball is in the box."], ["Trên", "on", "The lamp is on the table."], ["Đây / Kia", "here / there", "The kitchen is there."]],
      tip: "Hỏi vị trí: Where's the…? – It's on / in / here / there.",
      ex: [["Would you like some milk? – Yes, please.", "Con uống sữa không? – Dạ có ạ."], ["The book is on the table.", "Quyển sách ở trên bàn."], ["Where's the bathroom? – It's there.", "Phòng tắm ở đâu? – Ở kia."]],
      qs: [
        { q: "___ you like some juice?", o: ["Would", "Do", "Are"], a: 0, why: "Lời mời: Would you like…?" },
        { q: "Would you like some fish? – No, ___.", o: ["thanks", "please", "I do"], a: 0, why: "Từ chối lịch sự: No, thanks." },
        { q: "The ball is ___ the box. (bên trong)", o: ["in", "on", "there"], a: 0, why: "Bên trong dùng in." },
        { q: "The lamp is ___ the table. (bên trên)", o: ["on", "in", "here"], a: 0, why: "Bên trên dùng on." },
        { q: "Would you like some milk? – Yes, ___.", o: ["please", "thanks", "I am"], a: 0, why: "Đồng ý: Yes, please." },
        { q: "Where's the kitchen? – It's ___.", o: ["there", "in", "on"], a: 0, why: "Chỉ chỗ ở xa: It's there." }
      ]
    }
  ]
};
