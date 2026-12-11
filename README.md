# BELLA / IMPOSTER — Cùng hội. Cháy hết mình!

Web app tiếng Việt để 3–20 người chơi trên một điện thoại. React + TypeScript + Vite, không backend, không tài khoản, không biến môi trường.

## Giao diện BELLA 1.1

Bản UI dựa trên [thiết kế BELLA đã duyệt](https://www.figma.com/design/jeZus11kj79MjZ2dOwdjfQ?node-id=2-47): nền cam đỏ ô lưới, thẻ navy, nút vàng, logo BELLA gốc, phông Baloo 2 và Be Vietnam Pro. Phông chữ và tài nguyên thương hiệu được đóng gói tại máy để dùng ngoại tuyến. Màu và lớp trình bày nằm trong `src/style.css` và `src/bella.css`.

Luật, kho từ, phân vai, tiến trình, thao tác vuốt giữ, đồng hồ, bỏ phiếu, nhập/xuất và định dạng bản lưu giữ nguyên. Bản lưu vẫn dùng khóa `imposter-viet-v1`. Link công khai: **[imposter-viet.vercel.app](https://imposter-viet.vercel.app)**. Với bản đã cài ngoại tuyến, chọn cập nhật khi kết thúc ván để nhận giao diện mới.

## Mở ngay trên máy hiện tại

Bản production đã được build trong `dist/`. Nhấp đúp **Choi-ngay.cmd** trên Windows. Tệp mở máy chủ cục bộ và trình duyệt tại **http://127.0.0.1:4173/**. Nếu cổng đang dùng bởi bản xem trước Imposter, dùng luôn trang đó. Đây là địa chỉ trên máy tính này; không phải link công khai và điện thoại khác không truy cập được địa chỉ loopback này.

Để chạy từ mã nguồn, cài Node.js LTS (22 trở lên, kèm npm), mở terminal trong **thư mục chứa package.json này**, chạy:

```sh
npm ci
npm run dev
```

Vite in địa chỉ thực tế, mặc định `http://127.0.0.1:5173/`. Dừng bằng Ctrl+C. Không mở `index.html` bằng cách nhấp đúp: app cần máy chủ HTTP.

```sh
npm run check    # TypeScript, kiểm thử luật/tương tác/lưu trữ, kiểm định kho từ
npm run test     # Kiểm thử Vitest
npm run build    # TypeScript + production build vào dist
npm run preview  # Xem bản production tại địa chỉ Vite in ra
```

## Cách chơi

1. Chọn Chơi ngay, thêm 3–20 tên khác nhau hoặc dùng tên nhanh. Lưu nhóm nếu muốn.
2. Chọn số imposter (1 đến floor((n−1)/2)), chủ đề, độ khó, nguồn từ và thời gian. Độ khó mặc định là Dễ; chế độ Khó có một số khái niệm chuyên hơn.
3. Chuyền máy đúng tên. **Kéo thẻ lên và giữ**, đọc từ, **thả ngón tay để che**. Chỉ khi thẻ đóng hoàn toàn mới có Continue. Bàn phím: giữ phím cách hoặc mũi tên lên, thả để che.
4. Mỗi người còn chơi mô tả một câu ngắn, không nói từ bí mật. Hết giờ chỉ báo, nhóm tự chuyển lượt. Sau đó thảo luận và chuyền máy bỏ phiếu kín. Có thể sửa lựa chọn trước khi xác nhận. Không tự bầu.
5. Người nhiều phiếu nhất bị loại và công bố vai. Người bị loại không mô tả/bỏ phiếu nữa. Khi hòa, ứng viên giải thích thêm và mọi người còn sống bầu lại giữa các ứng viên hòa. Hòa lần nữa thì không loại ai, chuyển vòng mới.
6. Dân thường thắng khi không còn imposter. Nếu còn imposter và số imposter sống bằng hoặc lớn hơn dân thường sống, imposter thắng.
7. Không có lượt đoán từ: imposter cuối cùng bị loại là dân thường thắng ngay (ở chế độ Mở rộng, dân phải loại cả Mr. White).

### Chế độ Mở rộng: vai đặc biệt

Ở màn thiết lập có hai tab. **Truyền thống**: chỉ dân thường và imposter (chỉnh được số imposter). **Mở rộng**: chỉnh số lượng từng vai, số dân thường tự tính.

| Vai | Phe | Nhận gì | Thắng khi |
| --- | --- | --- | --- |
| Thủ lĩnh (tối đa 1) | Imposter | Từ B + tên các imposter khác | Thắng cùng phe imposter |
| Mr. White (tối đa 2) | Một mình | Không có từ | Còn sống sau 3 vòng bầu (hoặc khi bàn chỉ còn 2 người) |
| Chú Hề (tối đa 1) | Một mình | Từ A, biết mình là Chú Hề | Bị bầu loại là thắng ngay |
| Tiên tri Ánh Sáng (tối đa 2) | Dân | Từ A + tên 1 đồng đội (1 dân thường) | Thắng cùng phe dân |
| Tiên tri Bóng Tối (tối đa 2) | Imposter | Từ B + tên 1 đồng đội (1 imposter khác) | Thắng cùng phe imposter |

Thẻ của cả hai loại tiên tri chỉ ghi chung là "Tiên tri", nên người nhận vai không biết mình thuộc phe nào; tên thật chỉ lộ khi bị loại và ở màn kết quả. Tổng imposter + Thủ lĩnh + Tiên tri Bóng Tối + Mr. White không vượt floor((n−1)/2), luôn còn ít nhất 1 dân thường. Người có vai đặc biệt được báo vai trên thẻ; dân thường và imposter thường thì không. Nút **?** ở màn xem từ giải thích các vai có trong ván. Dân thắng khi hết cả imposter lẫn Mr. White.

Một hoặc nhiều imposter cùng nhận từ B; dân thường nhận từ A. A/B đổi ngẫu nhiên từng ván. Không ai được báo vai hoặc đồng đội khi nhận từ. Giảm lặp vai là trọng số ngẫu nhiên, không bảo đảm miễn vai. Tránh lặp cặp trong tập lọc đến khi hết.

## Kho từ và cách thêm

Kho có **2.282 từ/cụm từ riêng biệt, 1.183 cặp không đảo chiều trùng, 25 chủ đề**. Các tệp `*-plus.json` là bộ cặp từ thông dụng, dễ nhầm bổ sung tháng 12/2026. Báo cáo thực tế ở `reports/data-audit.json`; lệnh `npm run check` cập nhật báo cáo. Kho tách theo chủ đề trong `src/data/*.json`. Bộ lọc dùng độ khó Dễ/Vừa/Khó/Trộn và một/nhiều/tất cả chủ đề.

Trong app, mở **Kho từ → Thêm cặp từ**, hoặc sao chép cặp có sẵn thành bản tự tạo. Chỉ cặp tự tạo được sửa/xóa. Nhập JSON có bước xem trước, bỏ qua cặp trùng/đảo chiều và cấp ID mới khi trùng ID, không ghi đè âm thầm. Xuất chỉ chứa bộ tự tạo.

Ví dụ tệp nhập (cũng dùng được mảng trực tiếp):

```json
{"version":1,"pairs":[{"id":"hoi-ban-001","a":"Bánh quy","b":"Bánh gạo","topic":"Món ăn","difficulty":"easy","source":"custom","aliasesA":[],"aliasesB":[]}]}
```

Để bổ sung kho có sẵn: thêm đối tượng vào tệp chủ đề thích hợp, ID duy nhất ổn định, source `builtin`, difficulty `easy`/`medium`/`hard`; rồi chạy `npm run check`. Chọn cặp có điểm chung và khác biệt, không phải đồng nghĩa hay ghép tùy tiện. Nhập JSON giới hạn 3 MB, tối đa 5.000 cặp/lần.

Các cặp được chọn và đọc rà soát về nghĩa; đã thay các cặp trùng giữa chủ đề. **Chưa có đánh giá độc lập hoặc playtest cân bằng độ khó với nhóm người thật.** Kiểm định tự động chỉ chứng minh cấu trúc, số lượng, ID và trùng lặp.

## Lưu và khôi phục

Một bản lưu có phiên bản `1` trong localStorage (`imposter-viet-v1`): nhóm, thiết lập, từ riêng, ván đang chơi, 50 ván gần nhất, đánh giá, cặp đã dùng và lịch sử vai. Mỗi ván giữ bản chụp cặp từ nên sửa kho không đổi từ ván đó. Phiếu xác nhận được lưu thành một lần ghi cùng toàn bộ trạng thái ván, có số phiên bản thao tác để chống ghi lặp. Tải lại lúc xem từ quay về đúng người, luôn che và yêu cầu xem lại; tải lại bỏ phiếu giữ các phiếu khóa và che lựa chọn.

Dữ liệu chỉ nằm trong trình duyệt hiện tại, không tự đồng bộ. Khi JSON lỗi, app phục hồi phần hợp lệ và báo ngắn gọn. Bộ nhớ bị chặn/đầy sẽ có thông báo. Hủy ván và xóa toàn bộ có xác nhận. Trình duyệt ẩn danh hoặc xóa dữ liệu website sẽ mất bản lưu. App che nội dung khi thả tay, pointer cancel, blur hoặc chuyển ứng dụng nhưng không bảo đảm chống gian lận tuyệt đối trên thiết bị chung.

## Kiến trúc

- `src/engine.ts`: phân vai, chọn cặp, luật, chuyển trạng thái có khóa phiên bản.
- `src/types.ts`: mô hình dữ liệu và mặc định.
- `src/storage.ts`: lưu, phục hồi và xem trước nhập JSON.
- `src/data/`: kho theo chủ đề; `src/data.ts`: tổng hợp bộ từ.
- `src/components.tsx`: thẻ giữ để xem và đồng hồ tính theo deadline thực.
- `src/App.tsx`: các màn hình và điều phối ván.
- `vite.config.ts`: manifest, cache app + kho từ bằng Workbox, cập nhật chủ động.
- `src/*.test.*`, `scripts/check-data.ts`: kiểm thử và kiểm định dữ liệu.

## GitHub → Vercel

Kho GitHub đích: **[peterdeptrai191/imposter-viet](https://github.com/peterdeptrai191/imposter-viet)**, nhánh **main**. Mã nguồn đặt ngay ở gốc kho. Dự án đã kết nối Vercel; đẩy commit lên `main` sẽ kích hoạt triển khai. Hướng dẫn bên dưới dùng khi cần nhập lại dự án. Không cần gửi mật khẩu/token cho Codex.

1. Mở kho GitHub trên, kiểm tra nhánh **main** có `package.json`, `package-lock.json`, `src/` và `vercel.json` ở gốc. Nếu đang chờ đăng nhập của Git Credential Manager, hoàn tất xác nhận trên trang GitHub chính thức để công cụ đẩy mã. Không cần tải `node_modules` hay `dist` lên GitHub.
2. Đăng nhập Vercel bằng tài khoản của bạn. Chọn **Add New → Project**, kết nối GitHub, Import kho.
3. Chọn chính xác:

| Trường | Giá trị |
| --- | --- |
| Framework Preset | **Vite** |
| Root Directory | **.** nếu package.json ở gốc kho (cách bàn giao này). Nếu đẩy nguyên thư mục cha của chat, chọn **outputs/imposter** |
| Install Command | **npm ci** |
| Build Command | **npm run build** |
| Output Directory | **dist** |
| Environment Variables | **Để trống, không cần** |

4. Bấm **Deploy**. Khi Vercel báo thành công, mở URL deployment để kiểm tra. URL Production trong dashboard là link chia sẻ chính; các deployment nhánh khác là bản Preview riêng. Không nhầm link localhost với link Vercel.
5. Mở link HTTPS trên điện thoại, chơi thử; Chrome Android: menu → Thêm vào màn hình chính/Cài đặt ứng dụng. Safari iPhone: Chia sẻ → Thêm vào màn hình chính. Đợi app tải xong, vào Cài đặt kiểm tra ngoại tuyến, rồi tắt mạng và mở lại. Gửi link production cho bạn bè.

Cấu hình Vite/SPA được đối chiếu với [tài liệu Vercel chính thức](https://vercel.com/docs/frameworks/frontend/vite). `vercel.json` có rewrite để tải lại đường dẫn không bị 404; app hiện dùng một URL và lưu bước chơi bằng trạng thái, không bắt buộc router riêng.

### Cập nhật sau này

Yêu cầu Codex sửa tính năng, kiểm tra và đẩy lên nhánh production đã kết nối; Vercel sẽ tạo deployment mới. Kiểm tra Build Logs và link. Người đang chơi giữ phiên bản cache cũ đến khi chủ động chọn **Cập nhật ứng dụng** ngoài ván; app không tự tải lại giữa ván. Kho từ và mã được precache cùng phiên bản. HTML/service worker có cấu hình revalidate, không đặt cache HTML cũ vô hạn.

### Lỗi triển khai thường gặp

- **Không thấy package.json**: chọn sai Root Directory. Chọn thư mục có tệp này, không chọn `src` hoặc `dist`.
- **Không tìm thấy output**: Output Directory phải là `dist`, Build Command `npm run build`.
- **npm ci báo lockfile lệch**: sau thay dependencies phải chạy `npm install` và commit cả `package-lock.json`.
- **TypeScript/build thất bại**: gửi phần Build Logs từ dòng lỗi đầu tiên đến dòng `Error: Command ... exited` cho Codex; không cần tự sửa mã.
- **Trang trắng/404**: kiểm tra URL production, cấu hình Vite, `vercel.json`, và tải lại; gửi lỗi đầu tiên trong Console nếu có. Không mở file HTML trực tiếp.
- **Chưa offline**: phải dùng production build trên HTTPS (hoặc localhost), chờ lần tải đầu thành công. Dev server không bật service worker. Một số chế độ riêng tư chặn cache.
- **Chưa thấy bản mới**: kết thúc ván rồi chọn cập nhật khi banner xuất hiện. Giữ nguyên domain production để giữ localStorage. Đổi domain/từ preview sang production là vùng lưu khác.

Kết quả kiểm tra và giới hạn thử nghiệm được ghi trong `reports/verification.md`.
