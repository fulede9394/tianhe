// 数据模型（可替换为后端/接口返回）

export type MemberCategory =
  | "政府/事业单位"
  | "国企/央企"
  | "民营企业"
  | "高校/科研院所"
  | "协会/机构"
  | "其他";

export interface AllianceMember {
  id: string;
  name: string;
  shortName?: string;
  category: MemberCategory;
  tags: string[];
  district?: string;
  address?: string;
  website?: string;
  contactName?: string;
  contactPhone?: string;
  contactEmail?: string;
  intro: string;
  services: string[];
  createdAt: string; // ISO
}

export type ProductType =
  | "数据集"
  | "API"
  | "数据报告"
  | "数据应用"
  | "算法/模型"
  | "其他";

export interface DataProduct {
  id: string;
  name: string;
  memberId: string; // 关联成员
  type: ProductType;
  tags: string[];
  scenario: string[];
  description: string;
  accessMode: "线上" | "线下" | "线上+线下";
  priceNote?: string;
  updatedAt: string; // ISO
}

export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  contentMd: string; // markdown
  coverTone: "深" | "浅";
  publishedAt: string; // ISO
  source?: string;
  tags: string[];
}
