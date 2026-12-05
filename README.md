# Bé học tiếng Anh: Lớp 1 cùng Bon, Lớp 3 cùng Bi

Trang web học tiếng Anh cho học sinh tiểu học, theo khung chương trình GDPT 2018.

- **Lớp 1 (bạn Bon):** 12 bài làm quen. Mỗi bài có 3–5 từ, 1 mẫu câu và 1 bài vè. Có thêm bảng chữ cái A–Z và phần tập tô chữ.
- **Lớp 3 (bạn Bi):** 20 Unit chia theo 4 chủ điểm, cùng 7 chủ điểm ngữ pháp. Bước khởi động của mỗi Unit ôn lại từ lớp 1, và phần Ôn tập có bài **Kiểm tra kiến thức Lớp 1**.
- **Mỗi bài có 5 bước:** Khởi động → Học từ mới → Luyện tập → Trò chơi → Vận dụng, kèm Góc phụ huynh.
- **Trò chơi:** Nghe và chạm tranh, Chạm cơ thể, Đếm và chọn, Tô màu theo lời, Chữ cái còn thiếu, Lật thẻ, Bắn bóng bay, Đoàn tàu xếp câu, Trò chuyện với Bi, Đúng hay sai.
- **Âm thanh:** từ và câu tiếng Anh do giọng đọc của máy đọc. Các tiếng ting, bụp, kèn chiến thắng được tạo ngay trong trang, không cần file âm thanh.
- **Đăng nhập Google** (không bắt buộc) để lưu tiến độ và học tiếp trên máy khác.

Trang chỉ gồm các file tĩnh (HTML, CSS, JS) nên đưa lên **GitHub Pages** được ngay.

---

## 1. Đưa lên GitHub Pages (khoảng 5 phút)

1. Đăng nhập [github.com](https://github.com) và bấm **New repository**. Đặt tên, ví dụ `be-hoc-tieng-anh`, chọn **Public** rồi bấm **Create repository**.
2. Trong repository vừa tạo, bấm **Add file → Upload files** và kéo thả **toàn bộ nội dung** của thư mục này vào: `index.html`, `README.md`, `firestore.rules`, file `.nojekyll`, thư mục `css` và thư mục `js`. Bấm **Commit changes**.
   - File `.nojekyll` là file ẩn. Nếu máy không hiện nó cũng không sao, trang vẫn chạy.
3. Vào **Settings → Pages**. Ở mục **Build and deployment**, chọn **Source: Deploy from a branch**, **Branch: main**, thư mục **/(root)**, rồi bấm **Save**.
4. Chờ 1–2 phút rồi tải lại trang Settings → Pages. Địa chỉ trang web hiện ở đầu trang, dạng:
   `https://<tên-tài-khoản>.github.io/be-hoc-tieng-anh/`

Đến đây trang đã chạy được. Chưa bật đăng nhập Google thì tiến độ của bé được lưu trên máy đang dùng.

## 2. Bật đăng nhập Google (không bắt buộc)

Phần này dùng **Firebase** của Google, gói miễn phí là đủ.

1. Vào [console.firebase.google.com](https://console.firebase.google.com), bấm **Create a project** (hoặc **Add project**), đặt tên rồi làm theo các bước. Có thể tắt Google Analytics.
2. **Bật đăng nhập Google:** vào **Build → Authentication → Get started**, chọn thẻ **Sign-in method**, bấm **Google**, gạt **Enable**, chọn email hỗ trợ rồi bấm **Save**.
3. **Cho phép địa chỉ GitHub Pages:** vẫn trong **Authentication**, chọn **Settings → Authorized domains → Add domain** và thêm `<tên-tài-khoản>.github.io`.
4. **Tạo kho lưu tiến độ:** vào **Build → Firestore Database → Create database**, chọn vùng gần Việt Nam (ví dụ `asia-southeast1`), chọn **Start in production mode**.
   Sau đó mở thẻ **Rules**, xóa hết nội dung cũ, dán nội dung file `firestore.rules` vào rồi bấm **Publish**. Quy tắc này đảm bảo mỗi tài khoản chỉ đọc và ghi được tiến độ của chính mình.
5. **Lấy mã cấu hình:** bấm ⚙️ **Project settings**. Ở mục **Your apps**, bấm biểu tượng web `</>`, đặt tên app rồi bấm **Register app**. Firebase sẽ hiện một đoạn `firebaseConfig = { apiKey: ..., authDomain: ..., ... }`.
6. Trên GitHub, mở file `js/config.js` và bấm biểu tượng bút ✏️ để sửa. Thay các chữ `DIEN_...` bằng giá trị tương ứng trong đoạn `firebaseConfig`, rồi bấm **Commit changes**.
7. Chờ 1–2 phút rồi mở lại trang web. Nút **Đăng nhập Google** sẽ hiện ở góc trên và trong Cài đặt.

> Mã `apiKey` của Firebase dùng cho trang web được phép để công khai. Phần bảo vệ dữ liệu nằm ở quy tắc Firestore tại bước 4.
>
> Trẻ em nên đăng nhập bằng **tài khoản Google của phụ huynh**. Trang chỉ lưu tiến độ học (sao, bài đã học, từ hay nhầm), không lưu thông tin nào khác.

## 3. Sửa hoặc thêm nội dung bài học

Toàn bộ nội dung nằm trong hai file, có ghi chú tiếng Việt ở đầu file:

| File | Nội dung |
|---|---|
| `js/data-lop1.js` | 12 bài Lớp 1 (từ, mẫu câu, câu ngắn, bài vè, góc phụ huynh) và bảng chữ cái |
| `js/data-lop3.js` | 20 Unit Lớp 3 (từ, mẫu câu, hỏi – đáp, hội thoại, bài đọc, phát âm, góc phụ huynh) và 7 bài ngữ pháp |

Một số lưu ý khi sửa:
- Hình minh họa (`e`) có thể là emoji (`"🐱"`), màu (`"col:#E53935"`), số (`"num:3"`) hoặc hình vẽ sẵn (`"svg:desk"`, `"svg:top"`, `"svg:rubber"`, `"svg:table"`, `"svg:pencilcase"`).
- Ở câu hỏi trắc nghiệm, **đáp án đúng luôn đặt đầu tiên** (`a: 0`). Trang sẽ tự đảo thứ tự khi hiện cho bé.
- `key` trong mẫu câu là từ sẽ bị che ở bài điền từ, và phải xuất hiện đúng như vậy trong câu.
- Sửa xong, mở trang và thử lại bài vừa sửa. Nếu trang trắng, thường là do thiếu dấu phẩy hoặc dấu ngoặc.

## 4. Thiết bị nên dùng

- **Giọng đọc:** Chrome, Edge và Safari đều đọc được. Trên iPhone/iPad, bé chạm vào màn hình một lần là máy bắt đầu đọc. Nếu không nghe tiếng, kiểm tra nút gạt im lặng và âm lượng.
- **Luyện nói bằng micro:** dùng được trên Chrome và Edge (máy tính và Android). Trên các trình duyệt khác, bé vẫn luyện được: nghe mẫu, nói theo rồi tự chấm.
- Tiến độ lưu trên máy nằm trong trình duyệt. Xóa dữ liệu trình duyệt sẽ mất tiến độ, trừ khi đã đăng nhập Google.

## 5. Cấu trúc thư mục

```
index.html            Trang chính
css/style.css         Giao diện
js/config.js          Mã Firebase (điền ở mục 2)
js/data-lop1.js       Nội dung Lớp 1
js/data-lop3.js       Nội dung Lớp 3
js/art.js             Hình Bon, Bi và các hình vẽ
js/audio.js           Âm thanh, giọng đọc, micro
js/store.js           Lưu tiến độ
js/app.js             Các trang và bài tập
js/games.js           Trò chơi
js/firebase-sync.js   Đăng nhập Google, đồng bộ tiến độ
firestore.rules       Quy tắc bảo vệ dữ liệu (dán vào Firebase)
```
