import { Gift, Classmate } from './types';

export const GIFTS: Gift[] = [
  {
    id: 1,
    name: "Hộp Quà Hóa Học",
    icon: "Gift",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Nguyên tố nào sau đây có hóa trị I?",
      options: [
        "Oxi (O)",
        "Canxi (Ca)",
        "Natri (Na)",
        "Nhôm (Al)"
      ],
      correctAnswerIndex: 2,
      hint: "Hãy nhớ đến một kim loại kiềm rất phổ biến, cháy với ngọn lửa màu vàng đặc trưng."
    }
  },
  {
    id: 2,
    name: "Hộp Quà Toán Học",
    icon: "BookOpen",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Đâu là công thức của bất đẳng thức Cô-si (AM-GM) với hai số không âm a, b?",
      options: [
        "a + b ≥ ab",
        "(a + b)² = a² + b²",
        "(a + b)/2 ≥ √ab",
        "a² + b² ≤ 2ab"
      ],
      correctAnswerIndex: 2,
      hint: "Bất đẳng thức nổi tiếng giữa trung bình cộng (AM) và trung bình nhân (GM) cho hai số không âm."
    }
  },
  {
    id: 3,
    name: "Hộp Quà Thời Gian",
    icon: "Calendar",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Theo biểu lãi suất huy động tại quầy của Agribank trong tháng 7/2026, lãi suất tiền gửi kỳ hạn 12 tháng là bao nhiêu?",
      options: [
        "5,0%/năm",
        "5,5%/năm",
        "5,9%/năm",
        "6,8%/năm"
      ],
      correctAnswerIndex: 2,
      hint: "Mức lãi suất thực tế cập nhật mới nhất cho khách hàng cá nhân gửi tiền kỳ hạn một năm tại quầy Agribank."
    }
  },
  {
    id: 4,
    name: "Hộp Quà Văn Học",
    icon: "MessageSquare",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Truyện Kiều của Nguyễn Du có bao nhiêu câu thơ?",
      options: [
        "3.168 câu",
        "3.254 câu",
        "3.342 câu",
        "3.396 câu"
      ],
      correctAnswerIndex: 1,
      hint: "Tác phẩm kiệt tác thơ lục bát kinh điển của đại thi hào Nguyễn Du."
    }
  },
  {
    id: 5,
    name: "Hộp Quà Đời Sống",
    icon: "ShieldAlert",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Một bao xi măng ở Việt Nam thường nặng bao nhiêu kg?",
      options: [
        "25 kg",
        "40 kg",
        "50 kg",
        "60 kg"
      ],
      correctAnswerIndex: 2,
      hint: "Trọng lượng đóng bao tiêu chuẩn công nghiệp của hầu hết các hãng xi măng nội địa."
    }
  },
  {
    id: 6,
    name: "Hộp Quà Kỷ Niệm",
    icon: "Sparkles",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Kỳ thi tuyển sinh đại học đợt 1 năm 2011 diễn ra vào ngày nào?",
      options: [
        "02–03/07/2011",
        "04–05/07/2011",
        "06–07/07/2011",
        "09–10/07/2011"
      ],
      correctAnswerIndex: 1,
      hint: "Đợt 1 dành cho thí sinh thi khối A và khối V trên toàn quốc năm chúng ta tốt nghiệp."
    }
  },
  {
    id: 7,
    name: "Hộp Quà Vinh Quang",
    icon: "Heart",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Ai là nhà vô địch Đường lên đỉnh Olympia đầu tiên của THPT Hàm Rồng?",
      options: [
        "Lê Xuân Mạnh",
        "Lê Văn Mạnh",
        "Nguyễn Xuân Mạnh",
        "Trần Xuân Mạnh"
      ],
      correctAnswerIndex: 0,
      hint: "Niềm tự hào to lớn của mái trường Hàm Rồng thân yêu, người đã chạm tay vào chiếc vòng nguyệt quế vinh quang năm thứ 23."
    }
  },
  {
    id: 8,
    name: "Hộp Quà Lưu Bút",
    icon: "Music",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Người bán trên Shopee phải trả khoản phí nào cho mỗi đơn hàng thành công?",
      options: [
        "Phí vận chuyển",
        "Phí xử lý giao dịch",
        "Phí đăng ký gian hàng",
        "Phí duy trì tài khoản"
      ],
      correctAnswerIndex: 1,
      hint: "Khoản phí tính trên tổng số tiền thanh toán của đơn hàng thành công."
    }
  },
  {
    id: 9,
    name: "Hộp Quà Trưởng Thành",
    icon: "Award",
    reward: "Liên hệ MC",
    condition: "Liên hệ MC",
    penalty: "Liên hệ MC",
    question: {
      questionText: "Đỗ Hoàng Bình có biệt danh là gì?",
      options: [
        "Bắc cọp",
        "Bình đen",
        "Bình lùn",
        "Bình chứa tôn"
      ],
      correctAnswerIndex: 0,
      hint: "Biệt danh siêu ngầu của Bình!"
    }
  }
];

export const CLASSMATES: Classmate[] = [
  { id: 1, name: "Lê Công Tuấn Anh", nickname: "Anh Lê", role: "Thành viên tích cực", memory: "Kỷ niệm tuổi học trò thân thương.", gender: "male", x: 13.5, y: 51.5, row: "middle" },
  { id: 2, name: "Nguyễn Quỳnh Anh", nickname: "Quỳnh Anh", role: "Hoa khôi thân thiện", memory: "Kỷ niệm tinh khôi mùa học trò.", gender: "female", x: 19.6, y: 57.5, row: "middle" },
  { id: 3, name: "Nguyễn Hoàng Anh", nickname: "Hoàng Anh", role: "Cây hài hước", memory: "Luôn mang lại tiếng cười cho lớp học.", gender: "male", x: 27.2, y: 51.5, row: "middle" },
  { id: 4, name: "Phạm Tuấn Anh", nickname: "Tuấn Anh", role: "Thần đồng thể thao", memory: "Chân sút cừ khôi của đội bóng lớp.", gender: "male", x: 32.5, y: 56.0, row: "middle" },
  { id: 5, name: "Trần Minh Anh", nickname: "Minh Anh", role: "Học bá thầm lặng", memory: "Góc học tập chứa đầy những cuốn sách hay.", gender: "male", x: 34.0, y: 50.0, row: "middle" },
  { id: 6, name: "Đỗ Hoàng Bình", nickname: "Bình Béo", role: "Trùm ăn vặt", memory: "Có hộc bàn thần kỳ luôn ngập tràn đồ ăn vặt.", gender: "male", x: 39.5, y: 53.5, row: "middle" },
  { id: 7, name: "Nguyễn Việt Cường", nickname: "Cường Đô", role: "Nhạc công guitar", memory: "Nốt nhạc trầm bổng xua tan căng thẳng thi cử.", gender: "male", x: 46.0, y: 51.5, row: "middle" },
  { id: 8, name: "Lê Anh Đức", nickname: "Đức Anh", role: "Lớp trưởng gương mẫu", memory: "Người giữ trật tự và gắn kết tập thể lớp.", gender: "male", x: 50.8, y: 51.5, row: "middle" },
  { id: 9, name: "Phan Trung Đức", nickname: "Đức Phan", role: "Nghệ sĩ hội họa", memory: "Chuyên vẽ tranh chibi các thầy cô cực dễ thương.", gender: "male", x: 56.8, y: 52.0, row: "middle" },
  { id: 10, name: "Mai Tiến Dũng", nickname: "Dũng Mai", role: "Thánh ngủ gật", memory: "Chuyên gia ngủ gật giờ Sử nhưng thi luôn điểm cao.", gender: "male", x: 60.8, y: 53.5, row: "middle" },
  { id: 11, name: "Cao Việt Dũng", nickname: "Dũng Cao", role: "Trùm cứu nét", memory: "Bậc thầy công nghệ thông tin cứu cánh cả tổ.", gender: "male", x: 63.8, y: 58.5, row: "middle" },
  { id: 12, name: "Nguyễn Đình Dương", nickname: "Dương Đình", role: "Nhà triết học", memory: "Luôn phát biểu những câu hỏi thâm sâu trong giờ Văn.", gender: "male", x: 68.2, y: 52.8, row: "middle" },
  { id: 13, name: "Nguyễn Thành Dương", nickname: "Dương Thành", role: "Thợ săn ảnh", memory: "Sở hữu những bức ảnh dìm huyền thoại của lớp.", gender: "male", x: 70.8, y: 58.5, row: "middle" },
  { id: 14, name: "Trịnh Thị Long Giang", nickname: "Giang Long", role: "Thủ quỹ nghiêm khắc", memory: "Thủ quỹ quyền lực, đòi tiền quỹ không sót một ai.", gender: "female", x: 76.5, y: 57.5, row: "middle" },
  { id: 15, name: "Chu Thị Thu Hằng", nickname: "Hằng Chu", role: "Bí thư năng nổ", memory: "Người lĩnh xướng các phong trào văn nghệ sôi nổi.", gender: "female", x: 88.0, y: 42.0, row: "middle" },
  { id: 16, name: "Nguyễn Thị Thuý Hằng", nickname: "Hằng Nguyễn", role: "Giọng ca vàng", memory: "Giọng ca ngọt ngào trong những buổi sinh hoạt lớp.", gender: "female", x: 33.6, y: 67.5, row: "front" },
  { id: 17, name: "Bùi Minh Hằng", nickname: "Hằng Bùi", role: "Nàng thơ học đường", memory: "Lời thơ nhẹ nhàng bay bổng trên cuốn lưu bút cũ.", gender: "female", x: 43.8, y: 73.0, row: "front" },
  { id: 18, name: "Lưu Văn Hậu", nickname: "Hậu Lưu", role: "Hậu vệ vững chắc", memory: "Bức tường thép cản phá mọi cú sút của lớp bạn.", gender: "male", x: 46.8, y: 82.0, row: "front" },
  { id: 19, name: "Nguyễn Thị Hiền", nickname: "Hiền Nguyễn", role: "Cô bé dịu dàng", memory: "Luôn nhẹ nhàng giúp đỡ bạn bè xung quanh.", gender: "female", x: 15.0, y: 72.0, row: "front" },
  { id: 20, name: "Lê Tất Hùng", nickname: "Hùng Lê", role: "Thánh nói leo", memory: "Luôn có những câu phát biểu làm cả lớp cười ồ.", gender: "male", x: 22.0, y: 75.0, row: "front" },
  { id: 21, name: "Trương Quốc Hùng", nickname: "Hùng Trương", role: "Chiến thần đi muộn", memory: "Chuyên gia vượt rào phút chót trước giờ đóng cổng.", gender: "male", x: 62.0, y: 80.0, row: "front" },
  { id: 22, name: "Cao Việt Hưng", nickname: "Hưng Cao", role: "Gia cát dự đề", memory: "Dự đoán đề Văn tốt nghiệp trúng phóc cả lớp chung vui.", gender: "male", x: 70.0, y: 75.0, row: "front" },
  { id: 23, name: "Nguyễn Thị Huyền", nickname: "Huyền Nguyễn", role: "Chuyên gia gỡ rối", memory: "Nơi lắng nghe những tâm sự tuổi học trò ngọt ngào.", gender: "female", x: 78.0, y: 78.0, row: "front" },
  { id: 24, name: "Nguyễn Trọng Huỳnh", nickname: "Huỳnh Nguyễn", role: "Đạo diễn sự kiện", memory: "Tổng chỉ huy những buổi dã ngoại đáng nhớ của lớp.", gender: "male", x: 86.0, y: 72.0, row: "front" },
  { id: 25, name: "Nguyễn Quốc Khánh", nickname: "Khánh Nguyễn", role: "Thánh lơ ngơ", memory: "Đi học mang nhầm sách vở nhưng lúc nào cũng vui vẻ.", gender: "male", x: 92.0, y: 68.0, row: "front" },
  { id: 26, name: "Trịnh Thị Thuỳ Linh", nickname: "Thùy Linh", role: "Nữ hoàng điệu đà", memory: "Chiếc gương hồng xinh xắn luôn túc trực trong ngăn bàn.", gender: "female", x: 25.5, y: 35.0, row: "back" },
  { id: 27, name: "Đỗ Mỹ Linh", nickname: "Mỹ Linh", role: "Học bá Ngoại ngữ", memory: "Bắn tiếng Anh siêu đỉnh cứu cánh cho cả bàn.", gender: "female", x: 29.8, y: 35.0, row: "back" },
  { id: 28, name: "Nguyễn Khánh Linh", nickname: "Khánh Linh", role: "Cây văn nghệ", memory: "Điệu múa uyển chuyển ngày bế giảng đầy xúc cảm.", gender: "female", x: 34.2, y: 34.0, row: "back" },
  { id: 29, name: "Lê Huy Lộc", nickname: "Lộc Lê", role: "Trùm trà sữa", memory: "Thánh order trà sữa cho cả lớp mỗi buổi chiều hè.", gender: "male", x: 39.2, y: 35.5, row: "back" },
  { id: 30, name: "Quản Trọng Anh Nam", nickname: "Nam Quản", role: "Lực sĩ lớp", memory: "Người gánh vác việc bê bàn ghế, dọn dẹp nặng nhọc.", gender: "male", x: 42.1, y: 39.0, row: "back" },
  { id: 31, name: "Nguyễn Hằng Nga", nickname: "Hằng Nga", role: "Công chúa tuyết", memory: "Nụ cười rạng rỡ thắp sáng cả góc lớp học.", gender: "female", x: 46.5, y: 38.5, row: "back" },
  { id: 32, name: "Đàm Thị Nhật Ngân", nickname: "Ngân Đàm", role: "Thánh ăn vặt", memory: "Sở hữu kho tàng đồ ăn vặt từ bánh tráng đến ô mai.", gender: "female", x: 50.4, y: 39.5, row: "back" },
  { id: 33, name: "Nguyễn Thị Bích Ngọc", nickname: "Bích Ngọc", role: "Sao sáng học tập", memory: "Vở sạch chữ đẹp gương mẫu tiêu biểu của lớp.", gender: "female", x: 54.2, y: 38.0, row: "back" },
  { id: 34, name: "Trần Hồng Quân", nickname: "Quân Trần", role: "Vận động viên chạy", memory: "Chân chạy tốc độ mang về cúp vô địch hội khỏe.", gender: "male", x: 56.4, y: 42.0, row: "back" },
  { id: 35, name: "Hoàng Minh Tài", nickname: "Tài Hoàng", role: "Thánh công nghệ", memory: "Cơ trưởng phòng máy tính cứu cánh giờ thực hành.", gender: "male", x: 59.5, y: 38.0, row: "back" },
  { id: 36, name: "Dương Thị Tâm", nickname: "Tâm Dương", role: "Người bạn ấm áp", memory: "Chiếc bút mượn không bao giờ đòi của cả bàn.", gender: "female", x: 63.2, y: 40.5, row: "back" },
  { id: 37, name: "Lưu Duy Thái", nickname: "Thái Lưu", role: "Vũ công tài năng", memory: "Điệu nhảy hiphop bùng nổ sân khấu văn nghệ trường.", gender: "male", x: 66.2, y: 40.2, row: "back" },
  { id: 38, name: "Nguyễn Mạnh Thắng", nickname: "Thắng Nguyễn", role: "Tay săn bàn", memory: "Người ghi bàn quyết định giải bóng đá trường năm ấy.", gender: "male", x: 69.8, y: 38.5, row: "back" },
  { id: 39, name: "Nguyễn Quyết Thắng", nickname: "Thắng Quyết", role: "Thần may mắn", memory: "Chuyên gia khoanh trắc nghiệm thần sầu đạt điểm cao.", gender: "male", x: 73.8, y: 40.5, row: "back" },
  { id: 40, name: "Lê Văn Thắng", nickname: "Thắng Lê", role: "Cây viết trẻ", memory: "Những bài báo tường ý nghĩa tràn đầy tình cảm.", gender: "male", x: 77.2, y: 37.8, row: "back" },
  { id: 41, name: "Nguyễn Phương Thanh", nickname: "Phương Thanh", role: "Họa sĩ bảng đen", memory: "Vẽ trang trí bảng phấn siêu đẹp mỗi mùa lễ hội.", gender: "female", x: 80.5, y: 38.5, row: "back" },
  { id: 42, name: "Lê Văn Thành", nickname: "Thành Lê", role: "Chiến thần trực nhật", memory: "Dọn bảng sạch bóng không tì vết trước giờ thầy vào.", gender: "male", x: 85.5, y: 41.0, row: "back" },
  { id: 43, name: "Lê Thị Phương Thảo", nickname: "Phương Thảo", role: "Nấm lùn đáng yêu", memory: "Chiều cao khiêm tốn nhưng tinh thần nghịch ngợm có thừa.", gender: "female", x: 91.2, y: 43.5, row: "back" },
  { id: 44, name: "Trần Thu Thảo", nickname: "Thu Thảo", role: "Bóng hồng học đường", memory: "Những buổi chiều tà rảo bước trên sân trường đầy nắng.", gender: "female", x: 94.2, y: 38.0, row: "back" },
  { id: 45, name: "Lê Thị Hoài Thu", nickname: "Hoài Thu", role: "Thủ thư lớp học", memory: "Người quản lý tủ sách truyện tranh đầy bí mật.", gender: "female", x: 6.0, y: 56.0, row: "middle" },
  { id: 46, name: "Đỗ Phương Thúy", nickname: "Phương Thúy", role: "Thánh biểu cảm", memory: "Gương mặt tấu hài tự nhiên không cần diễn xuất.", gender: "female", x: 8.0, y: 28.0, row: "back" },
  { id: 47, name: "Trần Thị Thủy", nickname: "Thủy Trần", role: "Cô bé lãng mạn", memory: "Nước mắt rơi lã chã khi xem phim tình cảm Hàn Quốc.", gender: "female", x: 35.0, y: 55.0, row: "middle" },
  { id: 48, name: "Nguyễn Huyền Trang", nickname: "Huyền Trang", role: "Lớp phó học tập", memory: "Cứu tinh giải toán lý hóa trước giờ truy bài.", gender: "female", x: 42.0, y: 48.0, row: "middle" },
  { id: 49, name: "Lê Thị Huyền Trang", nickname: "Huyền Trang Lê", role: "Nhạc sĩ mộng mơ", memory: "Những giai điệu guitar mộc mạc lưu luyến lòng người.", gender: "female", x: 49.0, y: 51.0, row: "middle" },
  { id: 50, name: "Lê Thị Hải Yến", nickname: "Hải Yến", role: "Bóng hồng thể thao", memory: "Vô địch nhảy cao của trường đầy kiêu hãnh.", gender: "female", x: 88.0, y: 42.0, row: "middle" }
];
