import type { AllianceMember } from "./types";

export const allianceMembers: AllianceMember[] = [
  {
    id: "m-th-001",
    name: "示例成员单位（请替换为真实成员）",
    shortName: "示例成员",
    category: "民营企业",
    tags: ["数据治理", "数据安全", "数据要素"],
    district: "天河区",
    address: "广州市天河区（示例地址）",
    website: "https://example.com",
    contactName: "张三",
    contactPhone: "13800000000",
    contactEmail: "contact@example.com",
    intro:
      "这里是成员单位简介占位文本。建议包含主营业务、数据能力、典型案例与合作方向。",
    services: ["数据治理咨询", "数据资产评估", "数据合规与安全"],
    createdAt: "2026-01-12T00:00:00.000Z",
  },
  {
    id: "m-th-002",
    name: "示例高校/研究机构（请替换为真实成员）",
    shortName: "示例高校",
    category: "高校/科研院所",
    tags: ["产学研", "AI", "隐私计算"],
    district: "天河区",
    website: "https://example.edu",
    intro:
      "这里是高校/研究机构简介占位文本。建议包含研究方向、平台能力、开放合作项目等。",
    services: ["联合课题", "人才培养", "技术转移"],
    createdAt: "2026-02-03T00:00:00.000Z",
  },
];
