/* =========================================================
   NỘI DUNG LỚP 1 – BẠN ĐỒNG HÀNH: BON
   Theo khung GDPT 2018 (Làm quen tiếng Anh, Pre-A1)
   Mỗi bài: 3–5 từ mới + 1 mẫu câu, học 10–15 phút.

   Cách sửa nội dung: đổi chữ trong dấu nháy. Không xóa dấu phẩy, ngoặc.
   - e: hình minh họa. Có thể là emoji ("🐱"), màu ("col:#E53935"),
        số ("num:3") hoặc hình vẽ sẵn ("svg:desk", "svg:top", "svg:rubber", "svg:table").
   - pattern.key: từ sẽ bị che khi làm bài điền từ.
   ========================================================= */
var LOP1 = {
  grade: 1,
  buddy: "Bon",
  lessons: [
    {
      id: "l1", title: "Chào hỏi", en: "Hello!", icon: "👋",
      words: [
        { w: "hello", vi: "xin chào", e: "👋" },
        { w: "hi", vi: "chào (thân mật)", e: "😄" },
        { w: "goodbye", vi: "tạm biệt", e: "🙋" }
      ],
      pattern: { en: "Hi, I'm Bon.", vi: "Chào bạn, mình là Bon.", key: "Hi" },
      sents: [
        { en: "Hello, Bon!", vi: "Xin chào, Bon!", e: "👋" },
        { en: "Hi, Mai!", vi: "Chào Mai!", e: "😄" },
        { en: "Goodbye, Nam!", vi: "Tạm biệt Nam!", e: "🙋" }
      ],
      chant: ["Hello, hello, hello to you!", "Hi, hi, hi! I'm Bon. Who are you?", "Goodbye, goodbye, see you soon!", "Wave your hand and sing this tune!"],
      parent: [
        { q: "Hello! I'm Mum.", a: "Hi, I'm (tên con).", vi: "Mẹ chào con và giới thiệu tên, con chào lại và nói tên mình." },
        { q: "Goodbye!", a: "Goodbye, Mum!", vi: "Mỗi sáng đưa con đi học, hai mẹ con tạm biệt nhau bằng tiếng Anh." }
      ]
    },
    {
      id: "l2", title: "Bạn khỏe không?", en: "How are you?", icon: "😊",
      words: [
        { w: "fine", vi: "khỏe", e: "👍" },
        { w: "thanks", vi: "cảm ơn", e: "🙏" },
        { w: "happy", vi: "vui", e: "😊" },
        { w: "sad", vi: "buồn", e: "😢" }
      ],
      pattern: { en: "How are you? I'm fine, thanks.", vi: "Bạn khỏe không? Mình khỏe, cảm ơn.", key: "fine" },
      sents: [
        { en: "I'm fine.", vi: "Mình khỏe.", e: "👍" },
        { en: "I'm happy.", vi: "Mình vui.", e: "😊" },
        { en: "I'm sad.", vi: "Mình buồn.", e: "😢" }
      ],
      chant: ["How are you? How are you?", "I'm fine, thanks! I'm fine, thanks!", "Are you happy? Clap, clap, clap!", "Happy, happy, clap your hands!"],
      parent: [
        { q: "How are you?", a: "I'm fine, thanks.", vi: "Hỏi con mỗi chiều đi học về." },
        { q: "Are you happy?", a: "Yes! I'm happy.", vi: "Chỉ vào mặt cười, mặt mếu để con nói happy hoặc sad." }
      ]
    },
    {
      id: "l3", title: "Gia đình", en: "My family", icon: "👨‍👩‍👦",
      words: [
        { w: "mother", vi: "mẹ", e: "👩" },
        { w: "father", vi: "bố", e: "👨" },
        { w: "brother", vi: "anh/em trai", e: "👦" },
        { w: "sister", vi: "chị/em gái", e: "👧" },
        { w: "baby", vi: "em bé", e: "👶" }
      ],
      pattern: { en: "This is my mother.", vi: "Đây là mẹ của mình.", key: "mother" },
      sents: [
        { en: "This is my father.", vi: "Đây là bố của mình.", e: "👨" },
        { en: "This is my sister.", vi: "Đây là chị của mình.", e: "👧" },
        { en: "It's a baby.", vi: "Đó là một em bé.", e: "👶" }
      ],
      chant: ["Mother, father, sister, brother,", "We all love one another!", "Baby, baby, say hello,", "This is my family, here we go!"],
      parent: [
        { q: "Who is this?", a: "This is my mother.", vi: "Mở ảnh gia đình, chỉ vào từng người để con giới thiệu." },
        { q: "Where is the baby?", a: "(Con chỉ vào em bé)", vi: "Con chỉ đúng người là đã hiểu từ." }
      ]
    },
    {
      id: "l4", title: "Cơ thể", en: "My body", icon: "🙋‍♂️",
      words: [
        { w: "head", vi: "cái đầu", e: "👦" },
        { w: "hair", vi: "tóc", e: "💇‍♂️" },
        { w: "face", vi: "khuôn mặt", e: "😊" },
        { w: "hand", vi: "bàn tay", e: "✋" },
        { w: "foot", vi: "bàn chân", e: "🦶" }
      ],
      pattern: { en: "Touch your head.", vi: "Chạm vào đầu của bạn.", key: "head" },
      sents: [
        { en: "Touch your hair.", vi: "Chạm vào tóc.", e: "💇‍♂️" },
        { en: "Touch your face.", vi: "Chạm vào mặt.", e: "😊" },
        { en: "Touch your foot.", vi: "Chạm vào bàn chân.", e: "🦶" }
      ],
      chant: ["Head, head, touch your head!", "Hair, hair, touch your hair!", "Hand, hand, wave your hand!", "Foot, foot, stamp your foot!"],
      parent: [
        { q: "Touch your head!", a: "(Con chạm vào đầu)", vi: "Chơi trò 'Bon bảo': ba mẹ nói, con chạm thật nhanh." },
        { q: "Show me your hand.", a: "(Con giơ tay)", vi: "Đổi vai: con ra lệnh, ba mẹ làm theo." }
      ]
    },
    {
      id: "l5", title: "Đồ dùng học tập", en: "School things", icon: "🎒",
      words: [
        { w: "book", vi: "quyển sách", e: "📕" },
        { w: "pen", vi: "bút mực", e: "🖊️" },
        { w: "pencil", vi: "bút chì", e: "✏️" },
        { w: "bag", vi: "cặp sách", e: "🎒" },
        { w: "desk", vi: "bàn học", e: "svg:desk" }
      ],
      pattern: { en: "This is my book.", vi: "Đây là quyển sách của mình.", key: "book" },
      sents: [
        { en: "This is my pen.", vi: "Đây là bút mực của mình.", e: "🖊️" },
        { en: "This is my bag.", vi: "Đây là cặp sách của mình.", e: "🎒" },
        { en: "It's a pencil.", vi: "Đó là một cây bút chì.", e: "✏️" }
      ],
      chant: ["Book, book, open your book!", "Pen, pen, look, look, look!", "Pencil, pencil, draw a line,", "Bag, bag, now it's time!"],
      parent: [
        { q: "What is this?", a: "This is my bag.", vi: "Khi soạn cặp, chỉ vào từng đồ dùng để con nói." },
        { q: "Show me your pencil.", a: "(Con giơ bút chì)", vi: "Con lấy đúng đồ là đã nhớ từ." }
      ]
    },
    {
      id: "l6", title: "Đồ chơi", en: "My toys", icon: "🧸",
      words: [
        { w: "ball", vi: "quả bóng", e: "⚽" },
        { w: "bike", vi: "xe đạp", e: "🚲" },
        { w: "car", vi: "ô tô", e: "🚗" },
        { w: "teddy bear", vi: "gấu bông", e: "🧸" },
        { w: "top", vi: "con quay", e: "svg:top" }
      ],
      pattern: { en: "I have a car.", vi: "Mình có một chiếc ô tô.", key: "car" },
      sents: [
        { en: "I have a ball.", vi: "Mình có một quả bóng.", e: "⚽" },
        { en: "I have a bike.", vi: "Mình có một chiếc xe đạp.", e: "🚲" },
        { en: "I have a teddy bear.", vi: "Mình có một con gấu bông.", e: "🧸" }
      ],
      chant: ["Ball, ball, bounce the ball!", "Car, car, zoom down the hall!", "Teddy bear, hug it tight,", "Top, top, spin all night!"],
      parent: [
        { q: "Show me your toys!", a: "I have a ball.", vi: "Con lấy đồ chơi ra và nói I have a…" },
        { q: "What is this?", a: "It's a car.", vi: "Ba mẹ cầm một món đồ chơi để con gọi tên." }
      ]
    },
    {
      id: "l7", title: "Màu sắc", en: "Colours", icon: "🎨",
      words: [
        { w: "red", vi: "màu đỏ", e: "col:#E53935" },
        { w: "blue", vi: "màu xanh dương", e: "col:#1E88E5" },
        { w: "yellow", vi: "màu vàng", e: "col:#FDD835" },
        { w: "green", vi: "màu xanh lá", e: "col:#43A047" },
        { w: "orange", vi: "màu cam", e: "col:#FB8C00" }
      ],
      pattern: { en: "What colour is it? It's red.", vi: "Nó màu gì? Nó màu đỏ.", key: "red" },
      sents: [
        { en: "It's blue.", vi: "Nó màu xanh dương.", e: "col:#1E88E5" },
        { en: "A red apple.", vi: "Một quả táo đỏ.", e: "🍎" },
        { en: "A yellow banana.", vi: "Một quả chuối vàng.", e: "🍌" }
      ],
      chant: ["Red, red, like an apple.", "Yellow, yellow, like the sun.", "Green, green, like a leaf.", "Blue, blue, like the sky. Colours are fun!"],
      parent: [
        { q: "What colour is it?", a: "It's red.", vi: "Chỉ vào đồ vật trong nhà và hỏi màu." },
        { q: "Find something blue!", a: "(Con tìm đồ màu xanh)", vi: "Trò truy tìm màu sắc trong nhà." }
      ]
    },
    {
      id: "l8", title: "Số 1 đến 5", en: "One to five", icon: "🖐️",
      words: [
        { w: "one", vi: "số một", e: "num:1" },
        { w: "two", vi: "số hai", e: "num:2" },
        { w: "three", vi: "số ba", e: "num:3" },
        { w: "four", vi: "số bốn", e: "num:4" },
        { w: "five", vi: "số năm", e: "num:5" }
      ],
      pattern: { en: "How many apples? Three.", vi: "Có bao nhiêu quả táo? Ba quả.", key: "Three" },
      sents: [
        { en: "One cat.", vi: "Một con mèo.", e: "🐱" },
        { en: "Two cars.", vi: "Hai chiếc ô tô.", e: "🚗🚗" },
        { en: "Three balls.", vi: "Ba quả bóng.", e: "⚽⚽⚽" }
      ],
      chant: ["One, two, three, four, five,", "Clap your hands and jump up high!", "Five, four, three, two, one,", "Counting numbers is so much fun!"],
      parent: [
        { q: "How many spoons?", a: "Three.", vi: "Đếm đồ vật trên bàn ăn cùng con." },
        { q: "Show me four fingers.", a: "(Con giơ 4 ngón tay)", vi: "Đọc số, con giơ đúng số ngón tay." }
      ]
    },
    {
      id: "l9", title: "Số 6 đến 10", en: "Six to ten", icon: "🔟",
      words: [
        { w: "six", vi: "số sáu", e: "num:6" },
        { w: "seven", vi: "số bảy", e: "num:7" },
        { w: "eight", vi: "số tám", e: "num:8" },
        { w: "nine", vi: "số chín", e: "num:9" },
        { w: "ten", vi: "số mười", e: "num:10" }
      ],
      pattern: { en: "How many ducks? Seven.", vi: "Có bao nhiêu con vịt? Bảy con.", key: "Seven" },
      sents: [
        { en: "Six stars.", vi: "Sáu ngôi sao.", e: "⭐⭐⭐⭐⭐⭐" },
        { en: "Eight fish.", vi: "Tám con cá.", e: "🐟🐟🐟🐟🐟🐟🐟🐟" },
        { en: "Ten fingers.", vi: "Mười ngón tay.", e: "🖐️🖐️" }
      ],
      chant: ["Six, seven, eight, nine, ten,", "Let's count them all again!", "Ten little fingers, ten little toes,", "Count them, count them, here it goes!"],
      parent: [
        { q: "How many fingers?", a: "Ten.", vi: "Cùng con đếm ngón tay từ one đến ten." },
        { q: "Count to ten!", a: "One, two, three… ten!", vi: "Đếm khi lên cầu thang, mỗi bậc một số." }
      ]
    },
    {
      id: "l10", title: "Con vật", en: "Animals", icon: "🐶",
      words: [
        { w: "cat", vi: "con mèo", e: "🐱" },
        { w: "dog", vi: "con chó", e: "🐶" },
        { w: "duck", vi: "con vịt", e: "🦆" },
        { w: "monkey", vi: "con khỉ", e: "🐵" },
        { w: "tiger", vi: "con hổ", e: "🐯" }
      ],
      pattern: { en: "What is this? It's a cat.", vi: "Đây là con gì? Đó là con mèo.", key: "cat" },
      sents: [
        { en: "It's a dog.", vi: "Đó là con chó.", e: "🐶" },
        { en: "It's a duck.", vi: "Đó là con vịt.", e: "🦆" },
        { en: "It's a monkey.", vi: "Đó là con khỉ.", e: "🐵" }
      ],
      chant: ["Cat says meow, dog says woof,", "Duck says quack up on the roof!", "Monkey jumps up in the tree,", "Tiger roars: one, two, three!"],
      parent: [
        { q: "What is this?", a: "It's a cat.", vi: "Xem tranh con vật hoặc sách truyện, hỏi con." },
        { q: "What does a duck say?", a: "Quack, quack!", vi: "Con bắt chước tiếng kêu và gọi tên con vật." }
      ]
    },
    {
      id: "l11", title: "Đồ ăn", en: "Food", icon: "🍎",
      words: [
        { w: "apple", vi: "quả táo", e: "🍎" },
        { w: "banana", vi: "quả chuối", e: "🍌" },
        { w: "cake", vi: "bánh ngọt", e: "🍰" },
        { w: "milk", vi: "sữa", e: "🥛" },
        { w: "noodles", vi: "mì, phở", e: "🍜" }
      ],
      pattern: { en: "I like milk.", vi: "Mình thích sữa.", key: "milk" },
      sents: [
        { en: "I like cake.", vi: "Mình thích bánh ngọt.", e: "🍰" },
        { en: "I like noodles.", vi: "Mình thích mì.", e: "🍜" },
        { en: "I like bananas.", vi: "Mình thích chuối.", e: "🍌" }
      ],
      chant: ["Apple, banana, yummy, yum!", "Cake and milk in my tum!", "Noodles, noodles, long and hot,", "I like them a lot, a lot!"],
      parent: [
        { q: "Do you like milk?", a: "Yes! I like milk.", vi: "Hỏi trong bữa ăn sáng." },
        { q: "What is this?", a: "It's a banana.", vi: "Chỉ vào trái cây trong bếp." }
      ]
    },
    {
      id: "l12", title: "Nơi quen thuộc", en: "Places", icon: "🏞️",
      words: [
        { w: "school", vi: "trường học", e: "🏫" },
        { w: "park", vi: "công viên", e: "🏞️" },
        { w: "zoo", vi: "sở thú", e: "🦒" },
        { w: "garden", vi: "khu vườn", e: "🌻" },
        { w: "bedroom", vi: "phòng ngủ", e: "🛏️" }
      ],
      pattern: { en: "This is the park.", vi: "Đây là công viên.", key: "park" },
      sents: [
        { en: "This is the zoo.", vi: "Đây là sở thú.", e: "🦒" },
        { en: "This is my school.", vi: "Đây là trường của mình.", e: "🏫" },
        { en: "This is my bedroom.", vi: "Đây là phòng ngủ của mình.", e: "🛏️" }
      ],
      chant: ["School in the morning, park in the sun,", "Zoo with the animals, oh what fun!", "Garden with flowers, red and blue,", "Bedroom at night, sweet dreams to you!"],
      parent: [
        { q: "Where are we?", a: "This is the park.", vi: "Khi đi chơi, hỏi con đang ở đâu." },
        { q: "Is this your bedroom?", a: "Yes! This is my bedroom.", vi: "Trước giờ ngủ, nói chuyện bằng tiếng Anh vài câu." }
      ]
    }
  ],
  /* Bảng chữ cái: mỗi chữ có 1 từ khóa có hình */
  alphabet: [
    { l: "A", w: "apple", e: "🍎" }, { l: "B", w: "ball", e: "⚽" }, { l: "C", w: "cat", e: "🐱" },
    { l: "D", w: "dog", e: "🐶" }, { l: "E", w: "egg", e: "🥚" }, { l: "F", w: "fish", e: "🐟" },
    { l: "G", w: "goat", e: "🐐" }, { l: "H", w: "hat", e: "🎩" }, { l: "I", w: "insect", e: "🐛" },
    { l: "J", w: "juice", e: "🧃" }, { l: "K", w: "kite", e: "🪁" }, { l: "L", w: "lion", e: "🦁" },
    { l: "M", w: "monkey", e: "🐵" }, { l: "N", w: "nose", e: "👃" }, { l: "O", w: "octopus", e: "🐙" },
    { l: "P", w: "pig", e: "🐷" }, { l: "Q", w: "queen", e: "👸" }, { l: "R", w: "rabbit", e: "🐰" },
    { l: "S", w: "sun", e: "☀️" }, { l: "T", w: "tiger", e: "🐯" }, { l: "U", w: "umbrella", e: "☂️" },
    { l: "V", w: "van", e: "🚐" }, { l: "W", w: "water", e: "💧" }, { l: "X", w: "fox", e: "🦊" },
    { l: "Y", w: "yo-yo", e: "🪀" }, { l: "Z", w: "zebra", e: "🦓" }
  ]
};
