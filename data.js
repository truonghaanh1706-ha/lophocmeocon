'use strict';
/* Dữ liệu nội dung — bố mẹ có thể sửa/thêm trực tiếp ở đây */

const VI_NUM = ['', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười',
  'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi'];
const EN_NUM = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];

// Đồ vật để đếm: [emoji, tên gọi]
const ITEMS = [
  ['🍎', 'quả táo'], ['🍌', 'quả chuối'], ['🐟', 'con cá'], ['🐶', 'con chó'], ['🐱', 'con mèo'],
  ['⭐', 'ngôi sao'], ['🚗', 'ô tô'], ['🎈', 'quả bóng bay'], ['🌸', 'bông hoa'], ['🐥', 'con gà con'],
  ['🍓', 'quả dâu'], ['🦋', 'con bướm']
];

// Cho con vật ăn: [con vật, tên, thức ăn, tên thức ăn]
const FEEDERS = [
  ['🐰', 'bạn thỏ', '🥕', 'củ cà rốt'],
  ['🐵', 'bạn khỉ', '🍌', 'quả chuối'],
  ['🐶', 'bạn chó', '🦴', 'khúc xương'],
  ['🐭', 'bạn chuột', '🧀', 'miếng phô mai']
];

const CATS = {
  animal: { n: 'Con vật', ic: '🐾', items: ['🐶', '🐱', '🐰', '🐮', '🐷', '🐘', '🦁', '🐵', '🐔', '🐟'] },
  fruit: { n: 'Trái cây', ic: '🧺', items: ['🍎', '🍌', '🍊', '🍇', '🍓', '🍉', '🍍', '🥭', '🍐', '🍑'] },
  vehicle: { n: 'Xe cộ', ic: '🛣️', items: ['🚗', '🚌', '🚲', '🚆', '✈️', '🚒', '🚜', '🛵', '🚁', '⛵'] }
};

const COLORS = [['🔴', 'màu đỏ'], ['🟡', 'màu vàng'], ['🔵', 'màu xanh dương'], ['🟢', 'màu xanh lá'], ['🟠', 'màu cam'], ['🟣', 'màu tím']];

// Cặp đi cùng nhau: [vật, bạn đồng hành, câu hỏi]
const PAIRS = [
  ['🐶', '🦴', 'Bạn chó thích ăn gì?'], ['🐰', '🥕', 'Bạn thỏ thích ăn gì?'], ['🐵', '🍌', 'Bạn khỉ thích ăn gì?'],
  ['🐝', '🌸', 'Bạn ong thích đậu ở đâu?'], ['🐟', '🌊', 'Bạn cá sống ở đâu?'], ['🐦', '🪺', 'Bạn chim ngủ ở đâu?'],
  ['🌧️', '☂️', 'Trời mưa mình cần gì?'], ['🦶🏻', '👟', 'Bàn chân mang gì?'], ['🪥', '🦷', 'Bàn chải dùng để chải gì?']
];

// ----- Bài tư duy kiểu sách -----
const FRIENDS = ['🐶', '🐱', '🐰', '🐻', '🐼', '🐵', '🐷', '🐸', '🦊', '🐯'];
// Bạn nào bị thiếu đồ: [đồ vật, câu hỏi]
const LOST = [
  ['👟', 'Bạn nào bị mất giày?'], ['🧢', 'Bạn nào chưa có mũ?'], ['🎈', 'Bạn nào chưa có bóng bay?'],
  ['🍦', 'Bạn nào chưa có kem?'], ['☂️', 'Trời mưa rồi. Bạn nào chưa có ô?'],
  ['🧣', 'Trời lạnh quá. Bạn nào chưa có khăn?'], ['🎁', 'Bạn nào chưa có quà?']
];
// Chuyện gì tiếp theo: [trước, sau, câu hỏi]
const NEXTS = [
  ['🥚', '🐣', 'Quả trứng nở ra con gì?'], ['🌱', '🌳', 'Mầm cây lớn lên thành gì?'],
  ['🐛', '🦋', 'Bạn sâu lớn lên thành con gì?'], ['☁️', '🌧️', 'Mây đen kéo đến, trời sẽ thế nào?'],
  ['🧊', '💧', 'Cục đá tan ra thành gì?'], ['🌙', '😴', 'Trời tối rồi, mình làm gì?'],
  ['🛁', '🧼', 'Đi tắm thì mình cần gì?']
];

// ----- Phần thưởng -----
const CHEER = ['👍🏻', '🌟', '👏🏻', '🥳', '💯', '🏅', '😍', '🎯', '🚀', '💪🏻'];
const CONFETTI = ['🎉', '⭐', '🌟', '🎈', '💖', '✨', '🍭', '🌈'];
// Cứ 10 sao bé nhận 1 sticker
const STICKERS = ['🦄', '🐬', '🦖', '🐼', '🦁', '🐧', '🦋', '🐙', '🦊', '🐨', '🚀', '🏰', '🌈', '🎠', '🍦',
  '🐳', '🦒', '🐯', '🦜', '🐢', '🚂', '🎡', '🍩', '🧸', '👑', '🐲', '🦩', '🐝', '🌻', '🏆'];

// Tiếng Anh: mỗi ngày 3 từ + 3 câu. w: [từ, emoji, nghĩa]; s: [câu, nghĩa]
const LESSONS = [
  { t: 'Con vật', w: [['cat', '🐱', 'con mèo'], ['dog', '🐶', 'con chó'], ['fish', '🐟', 'con cá']],
    s: [['This is a cat.', 'Đây là con mèo.'], ['I like dogs.', 'Con thích chó.'], ['The fish can swim.', 'Con cá biết bơi.']] },
  { t: 'Trái cây', w: [['apple', '🍎', 'quả táo'], ['banana', '🍌', 'quả chuối'], ['orange', '🍊', 'quả cam']],
    s: [['I like apples.', 'Con thích táo.'], ['The banana is yellow.', 'Quả chuối màu vàng.'], ['I want an orange.', 'Con muốn một quả cam.']] },
  { t: 'Màu sắc', w: [['red', '🔴', 'màu đỏ'], ['blue', '🔵', 'màu xanh dương'], ['yellow', '🟡', 'màu vàng']],
    s: [['It is red.', 'Nó màu đỏ.'], ['The sky is blue.', 'Bầu trời màu xanh.'], ['I like yellow.', 'Con thích màu vàng.']] },
  { t: 'Gia đình', w: [['mom', '👩🏻', 'mẹ'], ['dad', '👨🏻', 'bố'], ['baby', '👶🏻', 'em bé']],
    s: [['I love you, mom.', 'Con yêu mẹ.'], ['This is my dad.', 'Đây là bố của con.'], ['The baby is sleeping.', 'Em bé đang ngủ.']] },
  { t: 'Cơ thể', w: [['eye', '👁️', 'mắt'], ['nose', '👃🏻', 'mũi'], ['hand', '✋🏻', 'bàn tay']],
    s: [['I have two eyes.', 'Con có hai mắt.'], ['This is my nose.', 'Đây là mũi của con.'], ['Wash your hands.', 'Rửa tay nào.']] },
  { t: 'Đồ ăn', w: [['rice', '🍚', 'cơm'], ['milk', '🥛', 'sữa'], ['egg', '🥚', 'quả trứng']],
    s: [['I eat rice.', 'Con ăn cơm.'], ['I drink milk.', 'Con uống sữa.'], ['I want an egg.', 'Con muốn một quả trứng.']] },
  { t: 'Đồ chơi', w: [['ball', '⚽', 'quả bóng'], ['car', '🚗', 'ô tô'], ['robot', '🤖', 'rô-bốt']],
    s: [['This is my ball.', 'Đây là quả bóng của con.'], ['The car is fast.', 'Ô tô chạy nhanh.'], ['I like my robot.', 'Con thích rô-bốt của con.']] },
  { t: 'Nông trại', w: [['cow', '🐮', 'con bò'], ['pig', '🐷', 'con lợn'], ['duck', '🦆', 'con vịt']],
    s: [['The cow says moo.', 'Con bò kêu ò ó.'], ['The pig is pink.', 'Con lợn màu hồng.'], ['I see a duck.', 'Con thấy một con vịt.']] },
  { t: 'Bầu trời', w: [['sun', '☀️', 'mặt trời'], ['moon', '🌙', 'mặt trăng'], ['star', '⭐', 'ngôi sao']],
    s: [['The sun is hot.', 'Mặt trời nóng.'], ['I see the moon.', 'Con thấy mặt trăng.'], ['The star is bright.', 'Ngôi sao sáng.']] },
  { t: 'Quần áo', w: [['hat', '🧢', 'cái mũ'], ['shoe', '👟', 'chiếc giày'], ['shirt', '👕', 'cái áo']],
    s: [['Put on your hat.', 'Đội mũ vào nào.'], ['These are my shoes.', 'Đây là giày của con.'], ['My shirt is new.', 'Áo của con mới.']] },
  { t: 'Xe cộ', w: [['bus', '🚌', 'xe buýt'], ['train', '🚆', 'tàu hỏa'], ['plane', '✈️', 'máy bay']],
    s: [['The bus is big.', 'Xe buýt to.'], ['I see a train.', 'Con thấy tàu hỏa.'], ['The plane can fly.', 'Máy bay biết bay.']] },
  { t: 'Trong nhà', w: [['bed', '🛏️', 'cái giường'], ['chair', '🪑', 'cái ghế'], ['door', '🚪', 'cái cửa']],
    s: [['I sleep in my bed.', 'Con ngủ trên giường.'], ['Sit on the chair.', 'Ngồi lên ghế nào.'], ['Open the door.', 'Mở cửa ra nào.']] },
  { t: 'Thú rừng', w: [['lion', '🦁', 'sư tử'], ['monkey', '🐵', 'con khỉ'], ['elephant', '🐘', 'con voi']],
    s: [['The lion is strong.', 'Sư tử rất khỏe.'], ['The monkey likes bananas.', 'Con khỉ thích chuối.'], ['The elephant is big.', 'Con voi to.']] },
  { t: 'Thiên nhiên', w: [['tree', '🌳', 'cái cây'], ['flower', '🌸', 'bông hoa'], ['rain', '🌧️', 'mưa']],
    s: [['The tree is tall.', 'Cái cây cao.'], ['I like flowers.', 'Con thích hoa.'], ['It is raining.', 'Trời đang mưa.']] },
  { t: 'Cảm xúc', w: [['happy', '😊', 'vui'], ['sad', '😢', 'buồn'], ['sleepy', '😴', 'buồn ngủ']],
    s: [['I am happy.', 'Con vui.'], ["Don't be sad.", 'Đừng buồn nhé.'], ['I am sleepy.', 'Con buồn ngủ.']] },
  { t: 'Ăn uống', w: [['water', '💧', 'nước'], ['cake', '🍰', 'bánh ngọt'], ['bread', '🍞', 'bánh mì']],
    s: [['I drink water.', 'Con uống nước.'], ['I like cake.', 'Con thích bánh ngọt.'], ['I eat bread.', 'Con ăn bánh mì.']] },
  { t: 'Bạn nhỏ', w: [['bird', '🐦', 'con chim'], ['bee', '🐝', 'con ong'], ['rabbit', '🐰', 'con thỏ']],
    s: [['The bird can fly.', 'Con chim biết bay.'], ['I see a bee.', 'Con thấy một con ong.'], ['The rabbit can jump.', 'Con thỏ biết nhảy.']] },
  { t: 'Đi học', w: [['book', '📖', 'quyển sách'], ['pencil', '✏️', 'bút chì'], ['bag', '🎒', 'cái cặp']],
    s: [['This is my book.', 'Đây là sách của con.'], ['I have a pencil.', 'Con có một cái bút chì.'], ['Where is my bag?', 'Cặp của con đâu rồi?']] },
  { t: 'Hành động', w: [['eat', '🍽️', 'ăn'], ['sleep', '🛌🏻', 'ngủ'], ['run', '🏃🏻', 'chạy']],
    s: [["Let's eat.", 'Mình ăn thôi.'], ['Time to sleep.', 'Đến giờ đi ngủ rồi.'], ['I can run.', 'Con biết chạy.']] },
  { t: 'Chào hỏi', w: [['hello', '👋🏻', 'xin chào'], ['thank you', '🙏🏻', 'cảm ơn'], ['sorry', '🥺', 'xin lỗi']],
    s: [['Hello, how are you?', 'Xin chào, bạn khỏe không?'], ['Thank you, mom.', 'Con cảm ơn mẹ.'], ['I am sorry.', 'Con xin lỗi.']] },
  { t: 'Số đếm', w: [['one', '1️⃣', 'số một'], ['two', '2️⃣', 'số hai'], ['three', '3️⃣', 'số ba']],
    s: [['I have one nose.', 'Con có một cái mũi.'], ['I have two hands.', 'Con có hai bàn tay.'], ['One, two, three, go!', 'Một, hai, ba, đi nào!']] },
  { t: 'Hình dạng', w: [['circle', '⭕', 'hình tròn'], ['square', '🟥', 'hình vuông'], ['heart', '❤️', 'trái tim']],
    s: [['The ball is a circle.', 'Quả bóng hình tròn.'], ['The box is a square.', 'Cái hộp hình vuông.'], ['I draw a heart.', 'Con vẽ một trái tim.']] },
  { t: 'Thời tiết', w: [['hot', '🥵', 'nóng'], ['cold', '🥶', 'lạnh'], ['wind', '🌬️', 'gió']],
    s: [['It is hot today.', 'Hôm nay trời nóng.'], ['I am cold.', 'Con lạnh.'], ['The wind is strong.', 'Gió thổi mạnh.']] },
  { t: 'Biển', w: [['boat', '⛵', 'con thuyền'], ['crab', '🦀', 'con cua'], ['shell', '🐚', 'vỏ sò']],
    s: [['The boat is on the water.', 'Con thuyền ở trên mặt nước.'], ['I see a crab.', 'Con thấy một con cua.'], ['This is a shell.', 'Đây là vỏ sò.']] },
  { t: 'Bàn ăn', w: [['cup', '🥤', 'cái cốc'], ['spoon', '🥄', 'cái thìa'], ['bowl', '🥣', 'cái bát']],
    s: [['This is my cup.', 'Đây là cốc của con.'], ['I eat with a spoon.', 'Con ăn bằng thìa.'], ['The bowl is hot.', 'Cái bát nóng.']] },
  { t: 'Trái cây 2', w: [['grapes', '🍇', 'quả nho'], ['mango', '🥭', 'quả xoài'], ['watermelon', '🍉', 'quả dưa hấu']],
    s: [['I like grapes.', 'Con thích nho.'], ['The mango is sweet.', 'Quả xoài ngọt.'], ['The watermelon is big.', 'Quả dưa hấu to.']] },
  { t: 'Giờ đi tắm', w: [['bath', '🛁', 'bồn tắm'], ['soap', '🧼', 'xà phòng'], ['toothbrush', '🪥', 'bàn chải đánh răng']],
    s: [['I take a bath.', 'Con đi tắm.'], ['I wash with soap.', 'Con rửa bằng xà phòng.'], ['This is my toothbrush.', 'Đây là bàn chải của con.']] },
  { t: 'Côn trùng', w: [['ant', '🐜', 'con kiến'], ['butterfly', '🦋', 'con bướm'], ['snail', '🐌', 'con ốc sên']],
    s: [['The ant is small.', 'Con kiến nhỏ.'], ['The butterfly is pretty.', 'Con bướm đẹp.'], ['The snail is slow.', 'Con ốc sên bò chậm.']] },
  { t: 'Vui chơi', w: [['drum', '🥁', 'cái trống'], ['guitar', '🎸', 'đàn ghi-ta'], ['balloon', '🎈', 'bóng bay']],
    s: [['I play the drum.', 'Con chơi trống.'], ['I like the guitar.', 'Con thích đàn ghi-ta.'], ['The balloon is red.', 'Quả bóng bay màu đỏ.']] },
  { t: 'Rau củ', w: [['carrot', '🥕', 'củ cà rốt'], ['corn', '🌽', 'bắp ngô'], ['tomato', '🍅', 'quả cà chua']],
    s: [['The rabbit eats a carrot.', 'Con thỏ ăn cà rốt.'], ['I like corn.', 'Con thích ngô.'], ['The tomato is red.', 'Quả cà chua màu đỏ.']] }
];
