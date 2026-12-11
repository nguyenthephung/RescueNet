/**
 * Bilingual content & structured data for RescueNet Citizen-inspired Landing Page
 * Every feature and metric maps directly to RescueNet's real implementation.
 */

export type LandingLang = 'vi' | 'en';

export interface StoryItem {
  id: 'medical' | 'fire' | 'flood' | 'security' | 'accident';
  ringColor: string;
  badgeBg: string;
  title: Record<LandingLang, string>;
  shortLabel: Record<LandingLang, string>;
  location: string;
  eta: string;
  priority: Record<LandingLang, string>;
  summary: Record<LandingLang, string>;
  image: string;
}

export const STORY_ITEMS: StoryItem[] = [
  {
    id: 'medical',
    ringColor: 'from-rose-500 to-red-600',
    badgeBg: 'bg-rose-500',
    title: {
      vi: 'Cấp cứu y tế kịp thời tại Quận 1',
      en: 'Rapid Medical Dispatch in District 1',
    },
    shortLabel: {
      vi: 'Cấp cứu y tế khẩn cấp',
      en: 'Rapid Medical Emergency',
    },
    location: 'Bến Thành, Quận 1, TP.HCM',
    eta: '5 min',
    priority: { vi: 'Ưu tiên cao (Cấp 2)', en: 'High Priority (Level 2)' },
    summary: {
      vi: 'Người dân kích hoạt SOS đếm ngược 3 giây, hệ thống tự động gửi tọa độ GPS (±10m) và điều phối đội y tế gần nhất tới trong 5 phút.',
      en: 'Citizen triggered the 3-second SOS countdown; GPS coordinates (±10m) were streamed live via WebSocket to dispatch medical responders in 5 minutes.',
    },
    image: '/images/landing/hero-rescue.webp',
  },
  {
    id: 'fire',
    ringColor: 'from-amber-500 to-orange-600',
    badgeBg: 'bg-amber-500',
    title: {
      vi: 'Cảnh báo cháy chung cư & gửi ảnh hiện trường',
      en: 'Building Fire Alert with Scene Photos',
    },
    shortLabel: {
      vi: 'Báo cháy & gửi ảnh hiện trường',
      en: 'Fire Alert & Scene Media',
    },
    location: 'Hoàn Kiếm, Hà Nội',
    eta: '5 min',
    priority: { vi: 'Khẩn cấp (Cấp 2)', en: 'Verified Alert (Level 2)' },
    summary: {
      vi: 'Tải lên tối đa 3 ảnh/video hiện trường ngay khi gửi SOS giúp lực lượng PCCC đánh giá quy mô đám cháy trước khi tiếp cận.',
      en: 'Up to 3 scene photos/videos attached directly to the SOS request helped fire crews assess severity before arriving on site.',
    },
    image: '/images/landing/live-incident.webp',
  },
  {
    id: 'flood',
    ringColor: 'from-sky-500 to-blue-600',
    badgeBg: 'bg-sky-500',
    title: {
      vi: 'Cứu hộ ngập lụt theo dõi GPS liên tục',
      en: 'Flood Rescue with Live GPS Tracking',
    },
    shortLabel: {
      vi: 'Cứu hộ ngập lụt định vị live',
      en: 'Flood Rescue Live GPS',
    },
    location: 'Hải Châu, Đà Nẵng',
    eta: '10 min',
    priority: { vi: 'Xác thực OTP (Cấp 1)', en: 'Phone Verified (Level 1)' },
    summary: {
      vi: 'Ngay cả khi chỉ xác thực nhanh qua SMS OTP, vị trí người gặp nạn vẫn được cập nhật mỗi 5 giây trên bản đồ Leaflet thời gian thực.',
      en: 'With quick SMS OTP verification, the victim’s location updates every 5 seconds on the real-time Leaflet dispatch map.',
    },
    image: '/images/landing/skyline.webp',
  },
  {
    id: 'security',
    ringColor: 'from-indigo-500 to-violet-600',
    badgeBg: 'bg-indigo-500',
    title: {
      vi: 'Báo động an ninh & hỗ trợ khẩn cấp 113',
      en: 'Security Alert & 113 Rapid Support',
    },
    shortLabel: {
      vi: 'Cảnh báo an ninh khu vực',
      en: 'Neighborhood Security Alert',
    },
    location: 'Cầu Giấy, Hà Nội',
    eta: '10 min',
    priority: { vi: 'Xác thực OTP (Cấp 1)', en: 'Phone Verified (Level 1)' },
    summary: {
      vi: 'Kích hoạt cảnh báo an ninh nhanh chóng, theo dõi trạng thái đội ứng cứu từ lúc tiếp nhận đến khi hoàn tất hoặc báo "Tôi đã an toàn".',
      en: 'Instant security alert dispatch with live status updates from assignment through arrival or one-tap "I\'m Okay" resolution.',
    },
    image: '/images/landing/responder-dome.webp',
  },
  {
    id: 'accident',
    ringColor: 'from-emerald-500 to-teal-600',
    badgeBg: 'bg-emerald-500',
    title: {
      vi: 'Hỗ trợ tai nạn giao thông không cần đăng nhập',
      en: 'Traffic Accident Aid Even Without Login',
    },
    shortLabel: {
      vi: 'Tai nạn giao thông SOS nhanh',
      en: 'Traffic Accident Instant SOS',
    },
    location: 'Bình Thạnh, TP.HCM',
    eta: '15 min',
    priority: { vi: 'Ẩn danh GPS (Cấp 0)', en: 'Anonymous GPS (Level 0)' },
    summary: {
      vi: 'Người đi đường có thể gửi yêu cầu cấp cứu ẩn danh (Cấp 0) chỉ bằng quyền truy cập GPS, kèm bảo vệ chống spam theo thiết bị.',
      en: 'Bystanders can submit an anonymous Level-0 SOS using GPS alone, protected by device-level anti-spam rate limiting.',
    },
    image: '/images/landing/citizen-thumb.webp',
  },
];

export interface DispatchStage {
  id: string;
  status: string;
  badge: Record<LandingLang, string>;
  title: Record<LandingLang, string>;
  eta: string;
  detail: Record<LandingLang, string>;
  image: string;
}

export const DISPATCH_STAGES: DispatchStage[] = [
  {
    id: 'sent',
    status: 'sent',
    badge: { vi: 'ĐÃ XÁC THỰC', en: 'VERIFIED' },
    title: { vi: 'Đám cháy tầng 3 · Đã tiếp nhận SOS', en: 'Three-Alarm Fire · SOS Received' },
    eta: '10 min',
    detail: { vi: 'Tọa độ GPS ±12m đã gửi tới trung tâm', en: 'GPS ±12m synced to dispatch center' },
    image: '/images/landing/live-incident.webp',
  },
  {
    id: 'assigned',
    status: 'assigned',
    badge: { vi: 'ĐÃ PHÂN CÔNG', en: 'ASSIGNED' },
    title: { vi: 'Đội cứu hộ #114 đã nhận nhiệm vụ', en: 'Rescue Unit #114 Assigned' },
    eta: '7 min',
    detail: { vi: 'Đang chuẩn bị trang thiết bị PCCC & y tế', en: 'Fire & medical gear mobilized' },
    image: '/images/landing/hero-rescue.webp',
  },
  {
    id: 'on_route',
    status: 'on_route',
    badge: { vi: 'ĐANG DI CHUYỂN', en: 'ON ROUTE' },
    title: { vi: 'Đội cứu hộ đang trên đường đến', en: 'Response Team En Route' },
    eta: '5 min',
    detail: { vi: 'WebSocket đang phát vị trí mỗi 5 giây', en: 'WebSocket streaming location every 5s' },
    image: '/images/landing/skyline.webp',
  },
  {
    id: 'arrived',
    status: 'arrived',
    badge: { vi: 'ĐÃ ĐẾN NƠI', en: 'ARRIVED' },
    title: { vi: 'Lực lượng cứu hộ đã có mặt tại hiện trường', en: 'Responders Arrived On Scene' },
    eta: '0 min',
    detail: { vi: 'Sẵn sàng xác nhận "Tôi đã an toàn"', en: 'Ready for "I\'m Okay" confirmation' },
    image: '/images/landing/responder-dome.webp',
  },
];

export const LANDING_COPY = {
  vi: {
    nav: {
      stories: 'TÌNH HUỐNG',
      features: 'TÍNH NĂNG',
      tracking: 'THEO DÕI LIVE',
      mission: 'CỘNG ĐỒNG',
      login: 'ĐĂNG NHẬP',
      cta: 'KÍCH HOẠT SOS',
    },
    hero: {
      headlineLine1: 'Nơi cộng đồng cùng',
      headlineLine2: 'bảo vệ lẫn nhau.',
      subtitle:
        'Gửi tín hiệu SOS chỉ trong 3 giây, chia sẻ tọa độ GPS theo thời gian thực qua WebSocket và nhận điều phối cứu hộ tức thì trên RescueNet.',
      eyebrow: 'TRUY CẬP KHẨN CẤP 24/7',
      primaryBtnLabel: 'KHẨN CẤP',
      primaryBtnTitle: 'Gửi SOS Ngay',
      secondaryBtnLabel: 'TÀI KHOẢN',
      secondaryBtnTitle: 'Đăng ký Công dân',
      phoneViews: '95,283 lượt theo dõi trên RescueNet',
      phoneLive: 'LIVE',
      phoneDistance: '~120m · vừa xong',
      phoneIncidentTitle: 'Giải cứu sự cố khẩn cấp',
      phoneIncidentLocation: 'Quận 1, TP. Hồ Chí Minh',
      phoneVerifyPill: 'Cấp 2 · ETA 5 phút',
      phoneActionStatus: 'GPS Live',
      phoneActionShare: 'Mở bản đồ',
    },
    stories: {
      eyebrow: 'TÌNH HUỐNG THỰC TẾ',
      title: 'Cách RescueNet bảo vệ mọi người',
      archTitleLine1: 'Cảnh báo xác thực.',
      archTitleLine2: 'Định vị GPS từ cộng đồng.',
      closePreview: 'Đóng',
      trySos: 'Thử gửi SOS cho tình huống này',
    },
    notifications: {
      appName: 'RESCUENET',
      timeNow: 'Bây giờ',
      alertTitle: 'Cảnh báo khẩn cấp đã được điều phối',
      alertLoc: 'Quận 1, TP. Hồ Chí Minh · Cách 350m',
      col1Title: 'Kích hoạt SOS 3 giây',
      col1Desc:
        'Chạm nút SOS để đếm ngược 3 giây trước khi phát tín hiệu, dễ dàng hủy kịp thời nếu bấm nhầm và tự động giới hạn chống spam.',
      col2Title: 'Định vị GPS & WebSocket',
      col2Desc:
        'Tự động thu thập tọa độ GPS chính xác và phát vị trí liên tục mỗi 5 giây lên bản đồ Leaflet để đội cứu hộ tiếp cận đúng điểm.',
      col3Title: '6 loại sự cố & Media',
      col3Desc:
        'Phân loại nhanh Y tế, Cháy nổ, Ngập lụt, An ninh, Tai nạn, Khác kèm mô tả chi tiết và tối đa 3 ảnh/video hiện trường.',
      liveBadge: 'LIVE',
      domeTitleLine1: 'Nắm trọn tình huống,',
      domeTitleLine2: 'nhanh hơn từng giây.',
    },
    tracking: {
      row1Title: 'Theo dõi đội cứu hộ trực tiếp.',
      row1Desc:
        'Cập nhật minh bạch từng giai đoạn: Đang chờ, Đã phân công, Đang di chuyển kèm ETA ước tính và khi lực lượng đã tới hiện trường.',
      row2Title: 'Ưu tiên theo 3 cấp độ xác thực.',
      row2Desc:
        'Hỗ trợ cả gửi ẩn danh (Cấp 0: 15 phút / 2 lượt), xác thực SĐT qua OTP (Cấp 1: 10 phút / 5 lượt) và tài khoản đầy đủ (Cấp 2: 5 phút / 20 lượt mỗi ngày).',
      row3Title: 'Phản hồi nhanh & "Tôi đã an toàn".',
      row3Desc:
        'Đính kèm ảnh/video giúp đội ngũ chuẩn bị đúng phương tiện, hoặc chủ động xác nhận "Tôi đã an toàn" bất cứ lúc nào để kết thúc ca hỗ trợ.',
      ctaLink: 'Mở trung tâm SOS trực tiếp →',
    },
    mission: {
      titleLine1: 'Vì sự an toàn',
      titleLine2: 'cộng đồng.',
      p1Title: 'Đội cứu hộ & tổng đài 113 phản ứng nhanh hơn.',
      p1Desc:
        'Thông tin loại sự cố, tọa độ GPS chính xác và hình ảnh hiện trường được chuyển thẳng tới hệ thống điều phối giúp rút ngắn thời gian tiếp cận.',
      p2Title: 'Kết nối minh bạch giữa người dân và lực lượng ứng cứu.',
      p2Desc:
        'Kiến trúc microservice với xác thực, thông báo và bản đồ thời gian thực giúp mọi trạng thái xử lý luôn rõ ràng, không bị thất lạc yêu cầu.',
      p3Title: 'Mọi công dân đều có quyền được bảo vệ bình đẳng.',
      p3Desc:
        'Ngay cả khi chưa kịp đăng ký tài khoản, bạn vẫn có thể phát SOS ẩn danh ngay lập tức — và nâng cấp xác thực bất cứ khi nào sẵn sàng.',
    },
    footer: {
      ctaTitle: 'Bảo vệ thế giới của bạn',
      ctaEyebrow: 'SẴN SÀNG 24/7 — TRUY CẬP MIỄN PHÍ',
      btnEmergencyLabel: 'MỞ TRANG KHẨN CẤP',
      btnRegisterLabel: 'ĐĂNG KÝ CÔNG DÂN',
      colPlatform: 'NỀN TẢNG',
      colAccount: 'TÀI KHOẢN',
      colEmergency: 'KHẨN CẤP',
      hotlineLabel: 'Đường dây nóng khẩn cấp',
      copyright: '© 2026 RescueNet. Bảo vệ cộng đồng 24/7.',
      backToTop: 'Lên đầu trang',
    },
  },
  en: {
    nav: {
      stories: 'STORIES',
      features: 'FEATURES',
      tracking: 'LIVE TRACKING',
      mission: 'COMMUNITY',
      login: 'LOG IN',
      cta: 'ACTIVATE SOS',
    },
    hero: {
      headlineLine1: 'Where people protect',
      headlineLine2: 'each other.',
      subtitle:
        'Trigger an SOS in 3 seconds, stream live GPS coordinates over WebSocket, and receive immediate rescue dispatch on RescueNet.',
      eyebrow: 'FREE 24/7 EMERGENCY ACCESS',
      primaryBtnLabel: 'EMERGENCY',
      primaryBtnTitle: 'Send SOS Now',
      secondaryBtnLabel: 'ACCOUNT',
      secondaryBtnTitle: 'Citizen Sign Up',
      phoneViews: '95,283 views on RescueNet',
      phoneLive: 'LIVE',
      phoneDistance: '~120m · just now',
      phoneIncidentTitle: 'Emergency Rescue Dispatched',
      phoneIncidentLocation: 'District 1, Ho Chi Minh City',
      phoneVerifyPill: 'Level 2 · 5 min ETA',
      phoneActionStatus: 'Live GPS',
      phoneActionShare: 'Open Map',
    },
    stories: {
      eyebrow: 'REAL STORIES',
      title: 'See how RescueNet helps others',
      archTitleLine1: 'Verified alerts. Live GPS',
      archTitleLine2: 'from your community.',
      closePreview: 'Close',
      trySos: 'Open SOS for this scenario',
    },
    notifications: {
      appName: 'RESCUENET',
      timeNow: 'Now',
      alertTitle: 'Emergency Dispatch Confirmed Nearby',
      alertLoc: 'District 1, Ho Chi Minh City · 350m away',
      col1Title: '3-Second SOS Trigger',
      col1Desc:
        'Tap once to start a 3-second countdown before dispatching, cancel safely anytime before send, with built-in device rate limiting.',
      col2Title: 'Live GPS & WebSocket',
      col2Desc:
        'Automatically locks your GPS coordinates and streams live location updates every 5 seconds onto the Leaflet rescue map.',
      col3Title: '6 Incident Types & Media',
      col3Desc:
        'Categorize Medical, Fire, Flood, Security, Accident, or Other emergencies with notes and up to 3 scene photos or videos.',
      liveBadge: 'LIVE',
      domeTitleLine1: 'Get the full story,',
      domeTitleLine2: 'faster.',
    },
    tracking: {
      row1Title: 'Watch rescue progress unfold.',
      row1Desc:
        'Follow transparent real-time statuses from Pending and Assigned to On Route with live ETA countdown and Arrival.',
      row2Title: 'Prioritized in 3 verification tiers.',
      row2Desc:
        'Supports Anonymous GPS (Lv 0: 15 min / 2 per day), Phone OTP (Lv 1: 10 min / 5 per day), and Full Account (Lv 2: 5 min / 20 per day).',
      row3Title: 'Broadcast context & "I\'m Okay".',
      row3Desc:
        'Attach scene media so responders arrive prepared, or tap "I\'m Okay" anytime to resolve an active emergency safely.',
      ctaLink: 'Launch Live SOS Console →',
    },
    mission: {
      titleLine1: 'For the',
      titleLine2: 'greater good.',
      p1Title: 'Emergency responders and 113 teams act faster.',
      p1Desc:
        'Responders receive structured incident types, exact GPS accuracy, and scene photos immediately to deploy the right resources without delay.',
      p2Title: 'Increasing transparency between citizens and responders.',
      p2Desc:
        'Backed by real-time WebSocket tracking and event-driven notifications so every emergency request remains visible and accountable.',
      p3Title: 'Everyone is safer when everyone has equal access.',
      p3Desc:
        'Even without an account, anyone can send an anonymous Level-0 SOS immediately—and verify via SMS OTP or full account anytime.',
    },
    footer: {
      ctaTitle: 'Protect your world',
      ctaEyebrow: 'READY 24/7 — FREE ACCESS',
      btnEmergencyLabel: 'OPEN SOS CONSOLE',
      btnRegisterLabel: 'REGISTER ACCOUNT',
      colPlatform: 'PLATFORM',
      colAccount: 'ACCOUNT',
      colEmergency: 'EMERGENCY',
      hotlineLabel: 'Emergency Hotline',
      copyright: '© 2026 RescueNet. All rights reserved.',
      backToTop: 'Back to top',
    },
  },
} as const;
