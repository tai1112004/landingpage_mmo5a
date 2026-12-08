/**
 * TỆP CẤU HÌNH NỘI DUNG TẬP TRUNG - MMO5A LANDING PAGE
 * Chỉnh sửa trực tiếp ngày khai giảng, số chỗ còn lại, nội dung khóa học và thông tin liên hệ tại đây.
 */

export const COURSE_CONFIG = {
  brandName: 'MMO5A',
  brandSubtitle: 'HỌC VIỆN',
  brandTagline: 'Khởi nghiệp sáng tạo từ công nghệ',
  heroBadge: 'Khai giảng lớp mới • Hà Đông & Online',

  // Cấu hình số chỗ & ngày khai giảng (hiển thị ở Popup và Section Khan hiếm)
  maxStudents: 5,
  remainingSlots: 2, // Đổi số X tại đây -> hiển thị "Còn X/5 chỗ"
  openingDateISO: '2026-12-20T19:30:00+07:00', // Định dạng ISO YYYY-MM-DDTHH:mm:ss+07:00
  openingDateLabel: '20/12/2026', // [CẦN THAY] Nhãn ngày khai giảng hiển thị cho người dùng

  location: 'Hà Đông – Hà Nội hoặc Online linh hoạt',
  schedule: 'Buổi tối trong tuần hoặc Thứ 7 & Chủ nhật',
  websiteUrl: 'https://ai5.vn',
  websiteDisplay: 'ai5.vn',

  contact: {
    phoneDisplay: '0973.454.140',
    phoneHref: 'tel:0973454140',
    zaloUrl: 'https://zalo.me/0973454140',
    messengerUrl: 'https://www.facebook.com/mmo5a',
  },
};

export const INTEREST_OPTIONS = [
  'Google/Meta Ads',
  'SEO',
  'Affiliate',
  'Web & Cloudflare',
  'AI & Automation',
  'Monetize Code',
];

export const MODE_OPTIONS = ['Offline Hà Đông', 'Online'];

export const HERO_DATA = {
  headline: 'Từ con số 0 đến kiếm tiền online thật, có người cầm tay chỉ việc',
  subHeadline: 'Lớp 1 kèm 1 - tối đa 5 học viên - Hà Đông hoặc Online',
  primaryCta: 'Giữ chỗ ngay',
  secondaryCta: 'Xem lộ trình',
  highlights: [
    'Học sâu – làm thật – kèm sát từng case',
    'Thực hành ngay trên dự án thật tại lớp',
    'Hỗ trợ tư duy dữ liệu & AI Automation',
  ],
};

// Thanh số liệu (Section 3): hỗ trợ count-up khi cuộn tới
export const STATS_DATA = [
  {
    id: 'slots',
    value: 5,
    suffix: '',
    label: 'Học viên / lớp tối đa',
    sub: 'Không nhồi nhét, theo sát từng người',
  },
  {
    id: 'modules',
    value: 6,
    suffix: '',
    label: 'Mảng kiến thức cốt lõi',
    sub: 'Từ Ads, SEO, Affiliate đến AI & Code',
  },
  {
    id: 'mentoring',
    value: 1,
    prefix: '1 kèm ',
    suffix: '',
    label: 'Cầm tay chỉ việc',
    sub: 'Học tới đâu làm tới đó, sửa lỗi tại chỗ',
  },
  {
    id: 'real-project',
    value: 100,
    suffix: '%',
    label: 'Dự án thực chiến',
    sub: 'Làm trên tài khoản & sản phẩm thật',
  },
];

// Nỗi đau -> Giải pháp (Section 4)
export const PAIN_POINTS_DATA = {
  eyebrow: 'Thực tế nhiều người mới gặp phải',
  title: 'Tự mày mò MMO một mình rất dễ mất tiền và bỏ cuộc giữa chừng',
  items: [
    {
      id: 'pain-1',
      title: 'Xem hàng chục video nhưng không biết bắt đầu từ đâu',
      description:
        'Kiến thức trên mạng rời rạc, mỗi người chỉ một kiểu. Bạn tốn hàng tháng tự ghép mảnh nhưng vẫn không ra được quy trình hoàn chỉnh.',
    },
    {
      id: 'pain-2',
      title: 'Chạy quảng cáo đốt tiền, làm web/SEO mãi không thấy traffic',
      description:
        'Không có người có kinh nghiệm soi tài khoản, tối ưu từ khóa và cấu trúc landing page nên rất dễ nản vì làm mãi không có chuyển đổi.',
    },
    {
      id: 'pain-3',
      title: 'Lớp học đông vài chục người, hỏi không ai kịp trả lời',
      description:
        'Học lý thuyết chung chung xong về nhà tự bơi. Khi gặp lỗi kỹ thuật, khóa tài khoản hay bí ý tưởng không biết hỏi ai.',
    },
  ],
  solutionBadge: 'Hướng đi tại MMO5A',
  solutionTitle: 'Học ít người nhưng làm ra kết quả thật',
  solutionDescription:
    'Tại MMO5A, mỗi lớp giới hạn tối đa 5 học viên để giảng viên trực tiếp ngồi cùng bạn, kiểm tra từng chiến dịch, từng dòng cấu hình web và từng workflow AI cho đến khi bạn tự vận hành được.',
};

// Vì sao khác biệt (Section 5)
export const DIFFERENTIATORS_DATA = {
  eyebrow: 'Vì sao chọn MMO5A',
  title: '4 điểm khác biệt giúp bạn đi nhanh và chắc hơn',
  items: [
    {
      id: 'diff-1',
      icon: 'UserCheck',
      title: 'Kèm 1-1 sát sao',
      description:
        'Lớp tối đa 5 người. Giảng viên theo dõi tiến độ từng bạn, học tới đâu thực hành và kiểm tra tới đó.',
    },
    {
      id: 'diff-2',
      icon: 'Briefcase',
      title: 'Làm dự án thật ngay trên lớp',
      description:
        'Không học slide suông. Bạn triển khai trực tiếp Ads, Website, Automation và sửa lỗi ngay trên case thực tế.',
    },
    {
      id: 'diff-3',
      icon: 'Clock',
      title: 'Lịch học linh hoạt',
      description:
        'Sắp xếp vào buổi tối các ngày trong tuần hoặc Thứ 7 & Chủ nhật, phù hợp cả người đang đi làm hoặc sinh viên.',
    },
    {
      id: 'diff-4',
      icon: 'Handshake',
      title: 'Cơ hội việc làm & hợp tác',
      description:
        'Học viên xuất sắc được mời về công ty làm việc hoặc trở thành đối tác B2C/freelancer ký hợp đồng minh bạch.',
    },
  ],
};

// Lộ trình 6 Module (Section 6)
export const CURRICULUM_DATA = {
  eyebrow: 'Lộ trình học cốt lõi',
  title: '6 module thực chiến từ nền tảng đến tự động hóa & kiếm tiền',
  subtitle:
    'Kết hợp tư duy dữ liệu và công cụ AI hiện đại giúp một người làm việc hiệu quả bằng cả team.',
  modules: [
    {
      id: 1,
      icon: 'Megaphone',
      title: 'Google Ads, Meta Ads & YouTube Ads',
      description:
        'Nắm vững cách thiết lập chiến dịch, đọc chỉ số, tối ưu chi phí quảng cáo và scale ngân sách bền vững thay vì đốt tiền cảm tính.',
      outcome:
        'Tự lên chiến dịch quảng cáo ra đơn/lead trên Google, Facebook và YouTube, biết cách đọc số liệu để cắt lỗ và nhân nhóm hiệu quả.',
    },
    {
      id: 2,
      icon: 'Search',
      title: 'SEO & SEO AI',
      description:
        'Xây dựng cấu trúc web chuẩn SEO, sitemap, kỹ thuật index nhanh và ứng dụng AI Automation sản xuất nội dung chất lượng với tốc độ cao (10+ bài/ngày).',
      outcome:
        'Biết dựng bộ khung website chuẩn SEO và vận hành quy trình viết bài bằng AI có kiểm soát chất lượng để kéo traffic tự nhiên.',
    },
    {
      id: 3,
      icon: 'TrendingUp',
      title: 'Affiliate & Traffic',
      description:
        'Hiểu bản chất dòng tiền trong Affiliate, cách tối ưu tỷ lệ click (CTR) và tỷ lệ chuyển đổi để biến lượng truy cập thành doanh thu thực tế.',
      outcome:
        'Chọn được ngách sản phẩm/chiến dịch phù hợp, xây phễu dẫn traffic và tối ưu link Affiliate để tạo dòng thu nhập đều đặn.',
    },
    {
      id: 4,
      icon: 'ShieldCheck',
      title: 'Web & Cloudflare',
      description:
        'Làm chủ hạ tầng website: bảo mật, chống tấn công DDoS qua Cloudflare, tối ưu tốc độ tải trang và thiết kế landing page tập trung vào tỷ lệ chốt đơn.',
      outcome:
        'Tự tin triển khai, bảo mật và tăng tốc website/landing page bán hàng mượt mà, không bị phụ thuộc hoàn toàn vào bên ngoài.',
    },
    {
      id: 5,
      icon: 'Bot',
      title: 'AI & Automation',
      description:
        'Huấn luyện trợ lý AI riêng, viết super prompt, nạp dữ liệu nội bộ và xây dựng các workflow tự động hóa công việc lặp đi lặp lại.',
      outcome:
        'Thiết lập được các luồng tự động hóa xử lý nội dung, dữ liệu và chăm sóc quy trình MMO giúp tiết kiệm hàng giờ mỗi ngày.',
    },
    {
      id: 6,
      icon: 'Code2',
      title: 'Monetize Your Code',
      description:
        'Biến kỹ năng công nghệ và giải pháp số thành tiền: đóng gói tool/code để bán, nhận dự án cho doanh nghiệp SMEs và tiếp cận thị trường quốc tế.',
      outcome:
        'Biết cách đóng gói sản phẩm số, định giá giải pháp và tìm kiếm khách hàng SMEs hoặc thị trường global để bán dịch vụ/code.',
    },
  ],
};

// Quà tặng khi đăng ký (Section 7)
export const GIFTS_DATA = {
  eyebrow: 'Học viên nhận thêm',
  title: 'Bộ công cụ & quyền lợi tặng kèm khi vào lớp',
  subtitle: 'Trang bị sẵn hạ tầng cần thiết để bạn thực hành ngay không tốn thêm chi phí mua tool rời.',
  items: [
    {
      id: 'gift-1',
      badge: 'Quà tặng #1',
      icon: 'Repeat',
      title: 'Tool Auto Reup đa nền tảng',
      description:
        'Hỗ trợ luồng YouTube → TikTok → Facebook Reels giúp tiết kiệm thời gian dựng lại nội dung và scale kênh nhanh chóng.',
      tags: ['YouTube', 'TikTok', 'Reels'],
    },
    {
      id: 'gift-2',
      badge: 'Quà tặng #2',
      icon: 'GlobeLock',
      title: 'VPN miễn phí không giới hạn',
      description:
        'Phục vụ cày view ngoại, test quảng cáo thị trường quốc tế và chạy các luồng automation ổn định, mượt mà.',
      tags: ['Không giới hạn', 'View ngoại', 'Test Ads'],
    },
    {
      id: 'gift-3',
      badge: 'Cơ hội nghề nghiệp',
      icon: 'BriefcaseBusiness',
      title: 'Mời làm việc & hợp tác B2C',
      description:
        'Học viên làm tốt được mời về làm việc cùng team hoặc ký hợp đồng đối tác B2C / freelancer minh bạch, có đầu ra rõ ràng.',
      tags: ['Hợp đồng minh bạch', 'Làm thật'],
    },
  ],
};

// Bằng chứng xã hội (Section 8) - Phản hồi thực tế từ học viên tại Học viện AI5 LMS
export const SOCIAL_PROOF_DATA = {
  eyebrow: 'Cảm nhận & phản hồi thực tế',
  title: 'Học viên nói gì về chất lượng đào tạo tại Học viện AI5 LMS',
  subtitle:
    'Ảnh chụp tin nhắn phản hồi thực tế từ học viên các khóa công nghệ & thực chiến tại học viện (sẽ tiếp tục cập nhật thêm case riêng của lớp MMO).',
  testimonials: [
    {
      id: 't1',
      name: 'Lê Tiến Dũng',
      role: 'Học viên Học viện AI5 LMS',
      quote:
        '“Anh ơi em mới được nhận ạ. Em báo tin mừng và xin cảm ơn anh và học viện đã giúp đỡ, truyền tải những kiến thức thực tế cho em.”',
      tag: 'Có việc làm ngay khi đang học',
    },
    {
      id: 't2',
      name: 'Đặng Minh Quốc',
      role: 'Học viên Học viện AI5 LMS',
      quote:
        '“Kiến thức rất thực tế, đúng những gì em đang cần. Anh giảng dễ hiểu, dí dỏm, ngay trên buổi học là em có thể tiếp thu được 70% và áp dụng vào dự án em làm.”',
      tag: 'Áp dụng dự án thật',
    },
    {
      id: 't3',
      name: 'Nguyễn An Khang',
      role: 'Học viên Học viện AI5 LMS',
      quote:
        '“Chương trình học hay, anh dạy dễ hiểu và sát với môi trường thực tế. Em thấy may vì gặp được trung tâm, bạn quản lý cũng support em kỹ những chỗ khó.”',
      tag: 'Kèm sát 1-1',
    },
    {
      id: 't4',
      name: 'Chí Tùng',
      role: 'Học viên Học viện AI5 LMS',
      quote:
        '“Chương trình học của học viện khá sát với thực tế doanh nghiệp. Anh Hưng dạy rất kỹ và dễ hiểu nên em nhớ được nhiều kiến thức áp dụng vào thực hành và biết dùng AI hỗ trợ cho chuẩn.”',
      tag: 'Thực chiến & AI',
    },
    {
      id: 't5',
      name: 'Nguyễn Hữu Huân',
      role: 'Học viên Học viện AI5 LMS',
      quote:
        '“Kiến thức bao quát cả vòng đời của một sản phẩm, giúp học viên hiểu được tư duy luồng đi từ localhost, lên git, lên production và triển khai thực tế với server.”',
      tag: 'Tư duy hệ thống',
    },
  ],
  feedbackGallery: [
    {
      id: 'fb-3',
      imageUrl: '/feedback/fb-3.jpg',
      student: 'Lê Tiến Dũng',
      caption: 'Báo tin vui được nhận làm việc ngay khi còn đang theo học',
    },
    {
      id: 'fb-4',
      imageUrl: '/feedback/fb-4.jpg',
      student: 'Đặng Minh Quốc',
      caption: 'Tiếp thu 70% ngay tại lớp, áp dụng thẳng vào dự án đang làm',
    },
    {
      id: 'fb-5',
      imageUrl: '/feedback/fb-5.jpg',
      student: 'Nguyễn An Khang',
      caption: 'Được hỗ trợ 1:1 trực tiếp & giải đáp kỹ từng phần khó',
    },
    {
      id: 'fb-2',
      imageUrl: '/feedback/fb-2.jpg',
      student: 'Chí Tùng',
      caption: 'Chương trình sát thực tế doanh nghiệp, biết ứng dụng AI chuẩn',
    },
    {
      id: 'fb-1',
      imageUrl: '/feedback/fb-1.jpg',
      student: 'Nguyễn Hữu Huân',
      caption: 'Nắm trọn luồng triển khai sản phẩm thực tế từ đầu đến cuối',
    },
  ],
  classPhotos: [
    {
      id: 'class-offline-1',
      mode: 'Offline Hà Đông',
      imageUrl: '/class-photos/offline-hadong.jpg',
      title: 'Lớp Offline trực tiếp tại Hà Đông',
      caption: 'Kèm sát từng bạn trên laptop: tối ưu web, Cloudflare & tư duy dữ liệu',
    },
    {
      id: 'class-online-1',
      mode: 'Lớp Online',
      imageUrl: '/class-photos/online-1.jpg',
      title: 'Buổi học Online qua Google Meet',
      caption: 'Chia sẻ màn hình hướng dẫn kiến trúc hệ thống & vận hành trực tiếp',
    },
    {
      id: 'class-online-2',
      mode: 'Lớp Online',
      imageUrl: '/class-photos/online-2.jpg',
      title: 'Tương tác 1-1 & sửa bài ngay trên lớp',
      caption: 'Học viên ở xa vẫn được kèm sát, hỏi đáp và kiểm tra màn hình trực tiếp',
    },
  ],
};

// Giảng viên (Section 9)
export const INSTRUCTOR_DATA = {
  eyebrow: 'Người đồng hành cùng bạn',
  title: 'Giảng viên trực tiếp hướng dẫn',
  name: '[CẦN THAY] Tên Giảng Viên / Founder MMO5A',
  role: '[CẦN THAY] Chức danh • Chuyên gia Performance Ads, SEO & AI Automation',
  avatarUrl: '', // [CẦN THAY] Điền đường dẫn ảnh chân dung, ví dụ '/images/giang-vien.jpg'
  bio: '[CẦN THAY] Giới thiệu ngắn 2–3 câu về quá trình làm MMO thực chiến, các hệ thống đang vận hành và kinh nghiệm triển khai dự án cho doanh nghiệp trong và ngoài nước.',
  achievements: [
    '[CẦN THAY] Thành tích 1: Ví dụ kinh nghiệm X năm triển khai Google/Meta Ads & Affiliate thực chiến.',
    '[CẦN THAY] Thành tích 2: Ví dụ xây dựng hệ thống SEO/AI Automation và giải pháp cho doanh nghiệp SMEs.',
    '[CẦN THAY] Thành tích 3: Ví dụ trực tiếp cố vấn và đồng hành cùng các dự án MMO/công nghệ.',
  ],
  philosophy:
    '“Không dạy lý thuyết để nghe cho hay. Học viên bước vào lớp là để làm ra sản phẩm thật, hiểu bản chất dữ liệu và tự đứng vững được bằng năng lực của mình.”',
};

// FAQ (Section 11)
export const FAQ_DATA = {
  eyebrow: 'Giải đáp thắc mắc',
  title: 'Những câu hỏi thường gặp trước khi đăng ký',
  items: [
    {
      id: 'faq-1',
      question: 'Người mới bắt đầu từ con số 0, chưa biết gì về code hay chạy Ads có học được không?',
      answer:
        'Hoàn toàn được. Lớp tối đa 5 học viên và học theo hình thức cầm tay chỉ việc 1 kèm 1, nên giảng viên sẽ điều chỉnh tốc độ theo nền tảng của từng bạn. Bạn không cần biết lập trình trước vẫn có thể làm được Web, SEO AI và Automation qua công cụ hướng dẫn sẵn.',
    },
    {
      id: 'faq-2',
      question: 'Học Online có hiệu quả bằng học Offline tại Hà Đông không?',
      answer:
        'Có. Do sĩ số chỉ tối đa 5 người, học viên Online được tương tác trực tiếp, chia sẻ màn hình để giảng viên sửa lỗi ngay trong buổi học tương đương học trực tiếp tại Hà Đông. Ngoài ra vẫn có hỗ trợ ngoài giờ qua Zalo/nhóm lớp.',
    },
    {
      id: 'faq-3',
      question: 'Học phí khóa học là bao nhiêu và có chi phí phát sinh không?',
      answer:
        '[CẦN THAY] Học phí cụ thể và ưu đãi giữ chỗ sẽ được tư vấn chi tiết ngay khi bạn để lại thông tin (hoặc liên hệ qua Zalo/SĐT). Lớp tặng kèm Tool Auto Reup và VPN miễn phí để giảm tối đa chi phí công cụ cho học viên.',
    },
    {
      id: 'faq-4',
      question: 'Mình cần chuẩn bị gì trước khi tham gia buổi khai giảng?',
      answer:
        'Bạn chỉ cần chuẩn bị một chiếc laptop cá nhân hoạt động ổn định, kết nối internet tốt (nếu học Online) và tinh thần sẵn sàng thực hành thật. Tài liệu, tài nguyên công cụ và hướng dẫn cài đặt sẽ được cấp trong buổi đầu.',
    },
    {
      id: 'faq-5',
      question: 'Sau khi học xong, nếu quên hoặc gặp lỗi khi tự làm thì có được hỗ trợ nữa không?',
      answer:
        'Có. Học viên được tham gia cộng đồng hỗ trợ sau khóa học để hỏi đáp khi triển khai dự án thực tế. Những bạn làm tốt còn có cơ hội nhận dự án hợp tác B2C hoặc làm việc cùng đội ngũ.',
    },
  ],
};
