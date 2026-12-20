export type AdminTab = "overview" | "campaign" | "members" | "wallet" | "store" | "tasks" | "checkin" | "notifications" | "protocol" | "fund" | "events" | "staking" | "referral" | "settings";

export type MemberStatus = "Đã xác minh" | "Chờ xác minh" | "Đã khóa";

export interface AdminMember { id: string; name: string; email: string; joinedAt: string; dmf: number; admf: number; vdmf: number; redeemedADMF: number; redemptionCount: number; status: MemberStatus; }
export interface StoreReward { id: string; name: string; category: string; cost: number; stock: number; status: "Đang bán" | "Tạm ẩn" | "Hết hàng"; description: string; image?: string; }
export interface AdminTask { id: string; title: string; reward: number; type: "aDMF" | "vDMF"; status: "Đang hoạt động" | "Tạm dừng"; needsApproval: boolean; }
export interface Notice { id: string; title: string; body: string; audience: string; status: "Bản nháp" | "Đã gửi"; createdAt: string; }
export interface ProtocolProject { id: string; name: string; description: string; url: string; status: "Live" | "Đang phát triển" | "Coming soon"; image?: string; }

export interface FundReport { id: string; month: string; income: number; expense: number; closingBalance: number; status: "Bản nháp" | "Đã công bố"; }
export interface CommunityEvent { id: string; name: string; description: string; reward: number; startsAt: string; endsAt: string; status: "Đang diễn ra" | "Sắp diễn ra" | "Đã kết thúc"; image?: string; }
export interface ReferralRule { reward: number; unit: "vDMF" | "aDMF"; activationRequired: boolean; reconciliationDays: number; }

export interface AdminState {
  campaign: { name: string; goalVND: number; raisedVND: number; totalSupplyDMF: number; soldDMF: number; startDate: string; endDate: string; unitPriceVND: number; status: "Đang diễn ra" | "Tạm dừng" | "Đã kết thúc"; };
  videoUrl: string;
  videoPublished: boolean;
  members: AdminMember[];

  rewards: StoreReward[];
  tasks: AdminTask[];
  checkin: { enabled: boolean; dayRewards: number[]; maxStreak: number; resetTime: string; };
  notices: Notice[];
  projects: ProtocolProject[];
  fund: { balance: number; reports: FundReport[]; };
  events: CommunityEvent[];
  staking: { enabled: boolean; dailyRate: number; minAmount: number; lockDays: number[]; maxAmount: number; label: string; };
  referral: ReferralRule;
}

export const DEFAULT_ADMIN_STATE: AdminState = {
  campaign: { name: "DMF NETWORK / CAMPAIGN 01", goalVND: 120000000, raisedVND: 45000000, totalSupplyDMF: 120000, soldDMF: 45000, startDate: "01/01/2027", endDate: "01/01/2028", unitPriceVND: 1000, status: "Đang diễn ra" },
  videoUrl: "https://www.youtube.com/watch?v=T05rhn1HhlE",
  videoPublished: false,
  members: [
    { id: "m-001", name: "Nguyễn An", email: "an@example.com", joinedAt: "Hôm nay, 09:42", dmf: 500, admf: 1000, vdmf: 0, redeemedADMF: 250, redemptionCount: 1, status: "Đã xác minh" },
    { id: "m-002", name: "Lê Khánh", email: "khanh@example.com", joinedAt: "Hôm nay, 08:15", dmf: 100, admf: 200, vdmf: 1200, redeemedADMF: 800, redemptionCount: 2, status: "Đã xác minh" },
    { id: "m-003", name: "Phạm Minh", email: "minh@example.com", joinedAt: "Hôm qua, 22:04", dmf: 1000, admf: 2450, vdmf: 2400, redeemedADMF: 0, redemptionCount: 0, status: "Chờ xác minh" },
  ],
  rewards: [
    { id: "r-ai", name: "Tài khoản AI Starter", category: "Tài khoản AI", cost: 800, stock: 120, status: "Đang bán", description: "Bộ công cụ AI hỗ trợ công việc MMO.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80" },
    { id: "r-credit", name: "Gói tín dụng 100K", category: "Tín dụng", cost: 1200, stock: 80, status: "Đang bán", description: "Hỗ trợ chi phí khởi động chiến dịch.", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80" },
    { id: "r-601", name: "Thẻ 601 Reward", category: "Thẻ quyền lợi", cost: 2000, stock: 50, status: "Đang bán", description: "Đặc quyền dành riêng cho thành viên.", image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=800&q=80" },
    { id: "r-consult", name: "1 giờ tư vấn MMO", category: "Tư vấn MMO", cost: 600, stock: 20, status: "Đang bán", description: "Đồng hành trực tiếp cùng chuyên gia.", image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80" },
  ],
  tasks: [
    { id: "t-profile", title: "Hoàn thiện hồ sơ", reward: 100, type: "aDMF", status: "Đang hoạt động", needsApproval: false },
    { id: "t-email", title: "Xác minh email", reward: 100, type: "aDMF", status: "Đang hoạt động", needsApproval: false },
    { id: "t-referral", title: "Mời một người bạn", reward: 200, type: "vDMF", status: "Đang hoạt động", needsApproval: true },
  ],
  checkin: { enabled: true, dayRewards: [5, 7, 10, 12, 20], maxStreak: 5, resetTime: "00:00" },
  notices: [{ id: "n-001", title: "Bảo trì cửa hàng", body: "Cửa hàng sẽ bảo trì lúc 02:00 ngày 21/12/2026.", audience: "Tất cả thành viên", status: "Đã gửi", createdAt: "17/12/2026" }],
  projects: [{ id: "p-601", name: "601 Protocol", description: "Hệ sinh thái nền tảng và công cụ cho người xây dựng nguồn thu độc lập.", url: "https://601protocol.com", status: "Đang phát triển" }, { id: "p-dmf", name: "DMF NETWORK", description: "Không gian thành viên và quyền lợi cộng đồng MMO.", url: "https://dmf.network", status: "Live" }],
  fund: { balance: 18500000, reports: [{ id: "f-11", month: "11/2026", income: 12000000, expense: 3500000, closingBalance: 18500000, status: "Đã công bố" }] },
  events: [{ id: "e-referral", name: "Đua top mời bạn", description: "Mời những người phù hợp tham gia hệ sinh thái.", reward: 5000, startsAt: "01/12/2026", endsAt: "22/12/2026", status: "Đang diễn ra" }, { id: "e-protocol", name: "Tìm hiểu 601 Protocol", description: "Đọc tài liệu và hoàn thành quiz.", reward: 200, startsAt: "01/12/2026", endsAt: "01/01/2028", status: "Đang diễn ra" }],
  staking: { enabled: true, dailyRate: 0.002, minAmount: 100, lockDays: [7, 30, 90], maxAmount: 100000, label: "Thưởng tăng trưởng aDMF" },
  referral: { reward: 800, unit: "vDMF", activationRequired: true, reconciliationDays: 7 },
};




