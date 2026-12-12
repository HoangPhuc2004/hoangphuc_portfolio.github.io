export type SectionId = 'about' | 'education' | 'skills' | 'projects' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface EducationItem {
  id: string;
  school: string;
  major: string;
  period: string;
  description: string;
  badge?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
  description: string;
}

export interface SkillItem {
  name: string;
}

export interface SkillGroup {
  id: 'expertise' | 'digital' | 'soft';
  title: string;
  subtitle: string;
  items: SkillItem[];
}

export type CampaignFilter = 'Tất cả' | 'Social Media' | 'PR' | 'Event' | 'Branding';
export type CampaignType = 'Social Media' | 'PR' | 'Event' | 'Branding' | 'Content';
export type CampaignVisualKey = 'social' | 'pr' | 'event' | 'branding';

export interface CampaignMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  client: string;
  campaignType: Exclude<CampaignType, 'Content'>;
  tags: CampaignType[];
  visualKey: CampaignVisualKey;
  shortDescription: string;
  fullDescription: string;
  role: string;
  period: string;
  metrics: CampaignMetric[];
  highlights: string[];
  caseStudyUrl: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'education', label: 'Học vấn' },
  { id: 'skills', label: 'Kỹ năng' },
  { id: 'projects', label: 'Dự án' },
  { id: 'contact', label: 'Liên hệ' },
];

export const CONTACT_CONFIG = {
  // Optional: Paste a free access key from https://web3forms.com (or set VITE_WEB3FORMS_KEY)
  // to receive contact form submissions directly in your email without a backend.
  web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_KEY || '',
  // Optional alternative: Formspree endpoint e.g. 'https://formspree.io/f/your-id'
  formspreeEndpoint: import.meta.env.VITE_FORMSPREE_ENDPOINT || '',
};

export const PROFILE = {
  brandName: 'Hoàng Phúc',
  fullName: 'Phạm Hoàng Phúc',
  location: 'TP. Hồ Chí Minh, Việt Nam',
  bio: 'Xin chào, mình là Hoàng Phúc, cử nhân Thương mại điện tử với niềm đam mê dành cho truyền thông và Marketing. Mình tin rằng mỗi hành trình đều bắt đầu từ một niềm đam mê, và của mình bắt đầu từ việc tò mò xem điều gì khiến một thương hiệu được nhớ đến, một nội dung được lan tỏa, một khách hàng quyết định nhấn "mua". Nền tảng về thương mại điện tử giúp mình nhìn Marketing bằng cả góc độ sáng tạo lẫn dữ liệu: hiểu hành vi người dùng, tối ưu chuyển đổi và đo lường hiệu quả. Hiện mình đang tìm kiếm cơ hội để học hỏi, đóng góp và phát triển trong lĩnh vực truyền thông - Marketing.',
  avatar: `${import.meta.env.BASE_URL}images/profile_picture.png`,
  email: 'minhquan.comms@example.com',
  phone: '+84 912 345 678',
  socials: {
    linkedin: 'https://linkedin.com',
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    tiktok: 'https://tiktok.com',
    behance: 'https://behance.net',
  },
  stats: [
    {
      value: '2 năm',
      label:
        'kinh nghiệm ở vị trí trưởng ban Marketing tại SEE CLUB (thuộc đại học Kinh tế - Đại học Đà Nẵng).',
    },
    {
      value: '5 tháng',
      label:
        'thực tập tại Rikkeisoft Đà Nẵng, đảm nhận các đầu việc về thiết kế và in ấn các ấn phẩm.',
    },
  ],
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: 'edu-1',
    school: 'Đại học Khoa học Xã hội & Nhân văn — ĐHQG TP.HCM',
    major: 'Cử nhân Báo chí & Truyền thông (Journalism & Communications)',
    period: '2016 — 2020',
    badge: 'GPA 3.72 / 4.0',
    description:
      'Đào tạo chuyên sâu về kể chuyện đa phương tiện, sản xuất nội dung báo chí, quan hệ công chúng và nghiên cứu hành vi công chúng mục tiêu. Luận văn tốt nghiệp đạt loại Giỏi về chiến lược truyền thông thương hiệu trên mạng xã hội.',
  },
  {
    id: 'edu-2',
    school: 'Đại học Kinh tế TP.HCM (UEH)',
    major: 'Quản trị Marketing & Chiến lược Thương hiệu',
    period: '2020 — 2022',
    badge: 'Văn bằng 2 — Giỏi',
    description:
      'Mở rộng nền tảng kinh doanh về định vị thương hiệu, nghiên cứu thị trường, lập kế hoạch truyền thông tích hợp (IMC) và đo lường hiệu quả đầu tư marketing.',
  },
  {
    id: 'edu-3',
    school: 'Học viện Truyền thông & Quan hệ Công chúng',
    major: 'Chuyên sâu Quan hệ Công chúng & Xử lý Khủng hoảng (PR)',
    period: '2022 — 2023',
    badge: 'Học viên Xuất sắc',
    description:
      'Thực hành hoạch định chiến dịch PR, làm việc cùng báo chí/KOLs, tổ chức họp báo ra mắt và xây dựng kịch bản ứng phó khủng hoảng truyền thông.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-1',
    name: 'Google Digital Marketing & E-commerce',
    issuer: 'Google',
    year: '2023',
    description: 'Chiến lược tiếp thị số đa kênh, tối ưu SEO/SEM và phân tích dữ liệu chuyển đổi.',
  },
  {
    id: 'cert-2',
    name: 'Meta Blueprint — Digital Marketing Associate',
    issuer: 'Meta',
    year: '2023',
    description:
      'Lập kế hoạch truyền thông, tối ưu ngân sách quảng cáo và đo lường hiệu quả trên hệ sinh thái Meta.',
  },
  {
    id: 'cert-3',
    name: 'HubSpot Content Marketing Certification',
    issuer: 'HubSpot Academy',
    year: '2024',
    description:
      'Xây dựng hệ thống nội dung dài hạn, storytelling thương hiệu và tối ưu hành trình khách hàng.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'expertise',
    title: 'Chuyên môn',
    subtitle: 'Chiến lược thương hiệu, nội dung & truyền thông tích hợp',
    items: [
      { name: 'Content Marketing' },
      { name: 'Social Media Marketing' },
      { name: 'PR & Media Relations' },
      { name: 'Brand Strategy' },
      { name: 'Copywriting' },
      { name: 'Event Planning' },
      { name: 'Crisis Communication' },
    ],
  },
  {
    id: 'digital',
    title: 'Digital & Công cụ',
    subtitle: 'Phân tích dữ liệu, quảng cáo số & sản xuất sáng tạo',
    items: [
      { name: 'Google Analytics' },
      { name: 'Meta Ads Manager' },
      { name: 'Google Ads' },
      { name: 'SEO' },
      { name: 'Canva' },
      { name: 'Adobe Photoshop/Premiere' },
      { name: 'CapCut' },
      { name: 'Notion' },
    ],
  },
  {
    id: 'soft',
    title: 'Kỹ năng mềm',
    subtitle: 'Tư duy sáng tạo & kết nối con người trong mỗi chiến dịch',
    items: [
      { name: 'Storytelling' },
      { name: 'Thuyết trình' },
      { name: 'Làm việc nhóm' },
      { name: 'Quản lý dự án' },
      { name: 'Tư duy sáng tạo' },
    ],
  },
];

export const CAMPAIGN_FILTERS: CampaignFilter[] = [
  'Tất cả',
  'Social Media',
  'PR',
  'Event',
  'Branding',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'camp-social',
    name: 'Chạm Vị Sáng — Ra mắt Dòng Cà phê Thủ công',
    client: 'Lúa & Rang Coffee Roasters',
    campaignType: 'Social Media',
    tags: ['Social Media', 'Content'],
    visualKey: 'social',
    shortDescription:
      'Chuỗi nội dung video ngắn và thử thách cộng đồng trên TikTok & Instagram nhằm lan tỏa thói quen thưởng thức cà phê đặc sản buổi sáng cho giới trẻ thành thị.',
    fullDescription:
      'Chiến dịch kết hợp chuỗi phim ngắn 30 giây kể câu chuyện hạt cà phê Tây Nguyên cùng 25 micro-influencer phong cách sống. Thông điệp gần gũi giúp thương hiệu bùng nổ thảo luận tự nhiên và tăng mạnh đơn hàng trực tuyến trong 6 tuần đầu ra mắt.',
    role: 'Campaign Strategist & Social Lead',
    period: '08/2024 — 11/2024',
    metrics: [
      { label: 'Reach', value: '2.4M+' },
      { label: 'Engagement', value: '8.7%' },
      { label: 'Conversions', value: '+46%' },
    ],
    highlights: [
      'Đạt hơn 2.4 triệu lượt tiếp cận tự nhiên & trả phí với chi phí trên mỗi tương tác thấp hơn 32% so với chuẩn ngành.',
      'Tạo ra hơn 1,400 video UGC từ người tiêu dùng tham gia hashtag #ChamViSang.',
      'Tăng 46% tỷ lệ chuyển đổi mua bộ dùng thử trên website và sàn thương mại điện tử.',
    ],
    caseStudyUrl: 'https://behance.net',
  },
  {
    id: 'camp-pr',
    name: 'Sống Xanh Bền Vững — Chiến dịch PR Toàn quốc',
    client: 'Mộc Nhiên Eco Living',
    campaignType: 'PR',
    tags: ['PR', 'Content'],
    visualKey: 'pr',
    shortDescription:
      'Chiến dịch truyền thông báo chí và bộ ấn phẩm PR kể câu chuyện tiêu dùng xanh, giúp thương hiệu gia dụng sinh học khẳng định uy tín dẫn đầu thị trường.',
    fullDescription:
      'Xây dựng góc nhìn báo chí giàu tính nhân văn gắn liền với báo cáo tác động môi trường minh bạch. Phối hợp phỏng vấn chuyên sâu với các đầu báo lớn, podcast phong cách sống và gửi bộ press kit thân thiện môi trường đến 60 biên tập viên.',
    role: 'PR & Media Relations Lead',
    period: '03/2024 — 07/2024',
    metrics: [
      { label: 'Báo chí Tier-1', value: '38+ bài' },
      { label: 'Media Reach', value: '1.8M+' },
      { label: 'Brand Mention', value: '+125%' },
    ],
    highlights: [
      'Xuất hiện trên 38+ ấn phẩm báo chí uy tín với 100% sắc thái truyền thông tích cực.',
      'Tăng 125% lượt tìm kiếm tên thương hiệu trên Google trong tháng cao điểm chiến dịch.',
      'Xây dựng thành công bộ tài liệu phát ngôn chuẩn và quy trình ứng phó khủng hoảng truyền thông.',
    ],
    caseStudyUrl: 'https://behance.net',
  },
  {
    id: 'camp-event',
    name: 'Không Gian Cảm Xúc — Pop-up Exhibition & Activation',
    client: 'AURA Botanical Studio',
    campaignType: 'Event',
    tags: ['Event', 'PR'],
    visualKey: 'event',
    shortDescription:
      'Sự kiện triển lãm trải nghiệm đa giác quan kéo dài 4 ngày tại trung tâm TP.HCM, kết hợp workshop nghệ thuật mùi hương và đêm tiệc kết nối báo chí.',
    fullDescription:
      'Phụ trách xuyên suốt từ ý tưởng chủ đạo, kịch bản trải nghiệm khách mời, điều phối KOLs & báo chí đến kế hoạch truyền thông trước — trong — sau sự kiện. Không gian triển lãm trở thành điểm check-in nổi bật cuối tuần.',
    role: 'Event & Brand Activation Manager',
    period: '10/2023 — 01/2024',
    metrics: [
      { label: 'Khách tham dự', value: '4,500+' },
      { label: 'UGC Check-in', value: '1,900+' },
      { label: 'Sales Lift', value: '+62%' },
    ],
    highlights: [
      'Thu hút hơn 4,500 lượt khách tham dự trực tiếp và 45 khách mời VIP/báo chí trong đêm khai mạc.',
      'Ghi nhận 1,900+ bài đăng chia sẻ tự nhiên trên Instagram & TikTok với tỷ lệ hài lòng 96%.',
      'Doanh số tại điểm bán tăng 62% so với mục tiêu đề ra ban đầu.',
    ],
    caseStudyUrl: 'https://behance.net',
  },
  {
    id: 'camp-branding',
    name: 'Tái Định Vị Thương Hiệu & Tiếng Nói Thế Hệ Mới',
    client: 'Kỳ Duyên Tea House',
    campaignType: 'Branding',
    tags: ['Branding', 'Content'],
    visualKey: 'branding',
    shortDescription:
      'Làm mới câu chuyện thương hiệu, bộ quy chuẩn giọng điệu (Tone of Voice) và hệ thống nội dung ra mắt diện mạo mới cho chuỗi trà thủ công 10 năm tuổi.',
    fullDescription:
      'Giúp thương hiệu trà truyền thống kết nối sâu sắc hơn với thế hệ Gen Z & Millennials mà vẫn giữ trọn tinh thần di sản. Xây dựng Brand Manifesto, bộ thông điệp cốt lõi và chiến dịch ra mắt đa kênh.',
    role: 'Brand Strategist & Copywriter',
    period: '04/2023 — 09/2023',
    metrics: [
      { label: 'Brand Recall', value: '+54%' },
      { label: 'Reach', value: '1.2M+' },
      { label: 'Khách hàng mới', value: '+38%' },
    ],
    highlights: [
      'Hoàn thiện Brand Guideline về định vị, thông điệp và giọng văn nhất quán trên 12 điểm chạm.',
      'Tăng 54% chỉ số ghi nhớ thương hiệu trong khảo sát sau chiến dịch tái định vị.',
      'Mở rộng 38% tệp khách hàng trẻ (22–32 tuổi) chỉ sau 3 tháng triển khai diện mạo mới.',
    ],
    caseStudyUrl: 'https://behance.net',
  },
];
