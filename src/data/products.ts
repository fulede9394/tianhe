import type { DataProduct } from "./types";

export const dataProducts: DataProduct[] = [
  {
    id: "p-th-001",
    name: "城市商圈客流热力数据集（示例）",
    memberId: "m-th-001",
    type: "数据集",
    tags: ["城市治理", "商圈", "客流"],
    scenario: ["商圈运营", "选址评估", "应急保障"],
    description:
      "示例描述：提供按网格/小时聚合的客流热力指标，可按区域、时间段灵活筛选。",
    accessMode: "线上",
    priceNote: "面议/按调用量计费（示例）",
    updatedAt: "2026-02-20T00:00:00.000Z",
  },
  {
    id: "p-th-002",
    name: "企业数据合规自查清单与评估报告（示例）",
    memberId: "m-th-001",
    type: "数据报告",
    tags: ["合规", "数据安全"],
    scenario: ["数据出境评估", "制度建设", "审计准备"],
    description:
      "示例描述：面向企业的数据合规评估服务交付物，包含风险点、整改建议与优先级。",
    accessMode: "线上+线下",
    updatedAt: "2026-02-28T00:00:00.000Z",
  },
];
