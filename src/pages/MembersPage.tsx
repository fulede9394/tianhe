import { useMemo, useState } from "react";
import SiteLayout from "@/components/SiteLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { allianceMembers } from "@/data/members";
import { dataProducts } from "@/data/products";
import type { AllianceMember, MemberCategory } from "@/data/types";
import { Building2, Globe, Mail, Phone, Search, Tags } from "lucide-react";
import { Link } from "wouter";

const categories: MemberCategory[] = [
  "政府/事业单位",
  "国企/央企",
  "民营企业",
  "高校/科研院所",
  "协会/机构",
  "其他",
];

function pickAllTags(): string[] {
  const s = new Set<string>();
  allianceMembers.forEach((m) => m.tags.forEach((t) => s.add(t)));
  return Array.from(s).sort((a, b) => a.localeCompare(b, "zh"));
}

export default function MembersPage() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState<MemberCategory | "全部">("全部");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  const tagOptions = useMemo(() => pickAllTags(), []);

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return [...allianceMembers]
      .sort((a, b) => a.name.localeCompare(b.name, "zh"))
      .filter((m) => {
        const hitKw =
          !kw ||
          m.name.toLowerCase().includes(kw) ||
          (m.shortName ?? "").toLowerCase().includes(kw) ||
          m.intro.toLowerCase().includes(kw) ||
          m.tags.some((t) => t.toLowerCase().includes(kw)) ||
          m.services.some((s) => s.toLowerCase().includes(kw));

        const hitCat = category === "全部" || m.category === category;
        const hitTags = activeTags.length === 0 || activeTags.every((t) => m.tags.includes(t));
        return hitKw && hitCat && hitTags;
      });
  }, [q, category, activeTags]);

  const opened = useMemo(() => (openId ? allianceMembers.find((m) => m.id === openId) : null), [openId]);
  const openedProducts = useMemo(() => {
    if (!opened) return [];
    return dataProducts.filter((p) => p.memberId === opened.id);
  }, [opened]);

  return (
    <SiteLayout
      title="联盟成员信息"
      subtitle="按关键词、成员类型与标签快速检索（示例数据可在 src/data/members.ts 中替换）。"
    >
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="p-5 rounded-3xl border-border bg-card">
          <div className="font-display text-xl">搜索与筛选</div>

          <div className="mt-4">
            <div className="text-xs text-muted-foreground mb-2">关键词</div>
            <div className="relative">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="pl-9"
                placeholder="名称/简介/服务/标签"
              />
            </div>
          </div>

          <div className="mt-5">
            <div className="text-xs text-muted-foreground mb-2">成员类型</div>
            <Select value={category} onValueChange={(v) => setCategory(v as MemberCategory | "全部")}>
              <SelectTrigger>
                <SelectValue placeholder="选择成员类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="全部">全部</SelectItem>
                {categories.map((c) => (
                  <SelectItem key={c} value={c}>
                    {c}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs text-muted-foreground">标签（多选）</div>
              {activeTags.length > 0 && (
                <Button variant="outline" size="sm" onClick={() => setActiveTags([])}>
                  清空
                </Button>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {tagOptions.map((t) => {
                const on = activeTags.includes(t);
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setActiveTags((prev) => (on ? prev.filter((x) => x !== t) : [...prev, t]))}
                    className={cn(
                      "inline-flex items-center rounded-full border px-3 py-1 text-xs transition",
                      on ? "bg-primary text-primary-foreground border-transparent" : "bg-background/60 border-border hover:bg-background"
                    )}
                  >
                    <Tags className="h-3.5 w-3.5 mr-1.5" />
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 text-xs text-muted-foreground">命中：{list.length} 家成员</div>
        </Card>

        <div className="grid gap-4">
          {list.map((m) => (
            <Card key={m.id} className="p-6 rounded-3xl border-border bg-card">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-display text-2xl">{m.name}</div>
                  <div className="mt-1 text-xs text-muted-foreground inline-flex items-center gap-2">
                    <span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{m.category}</span>
                    {m.district ? <span>· {m.district}</span> : null}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {m.tags.slice(0, 6).map((t) => (
                      <Badge key={t} variant="outline">
                        {t}
                      </Badge>
                    ))}
                  </div>

                  <p className="mt-3 text-sm text-muted-foreground line-clamp-2 leading-relaxed">{m.intro}</p>
                </div>

                <Button
                  className="shrink-0 shadow-[4px_4px_0_0_oklch(0.16_0.02_255/25%)]"
                  onClick={() => setOpenId(m.id)}
                >
                  查看详情
                </Button>
              </div>
            </Card>
          ))}

          {list.length === 0 && (
            <Card className="p-8 rounded-3xl border-border bg-card">
              <div className="font-display text-xl">没有匹配的成员</div>
              <div className="mt-2 text-sm text-muted-foreground">尝试清空标签、切换类型或换个关键词。</div>
            </Card>
          )}
        </div>
      </div>

      <MemberDetailSheet
        member={opened}
        productsCount={openedProducts.length}
        products={openedProducts.map((p) => ({ id: p.id, name: p.name, type: p.type }))}
        open={!!opened}
        onOpenChange={(o) => setOpenId(o ? openId : null)}
      />
    </SiteLayout>
  );
}

function MemberDetailSheet({
  member,
  products,
  productsCount,
  open,
  onOpenChange,
}: {
  member: AllianceMember | null | undefined;
  productsCount: number;
  products: Array<{ id: string; name: string; type: string }>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[92vw] sm:w-[520px]">
        <SheetHeader>
          <SheetTitle className="font-display">成员详情</SheetTitle>
        </SheetHeader>

        {!member ? (
          <div className="mt-6 text-sm text-muted-foreground">未选择成员。</div>
        ) : (
          <div className="mt-5 grid gap-4">
            <div>
              <div className="font-display text-2xl leading-tight">{member.name}</div>
              <div className="mt-2 text-xs text-muted-foreground">{member.category}{member.district ? ` · ${member.district}` : ""}</div>
            </div>

            <div className="flex flex-wrap gap-2">
              {member.tags.map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>

            <Card className="p-4 rounded-2xl border-border bg-card">
              <div className="text-sm leading-relaxed">{member.intro}</div>
            </Card>

            <div className="grid gap-2 text-sm">
              {member.website && (
                <a className="inline-flex items-center gap-2 underline decoration-border hover:decoration-foreground" href={member.website} target="_blank" rel="noreferrer">
                  <Globe className="h-4 w-4" /> 官网
                </a>
              )}
              {member.contactEmail && (
                <div className="inline-flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" /> {member.contactEmail}
                </div>
              )}
              {member.contactPhone && (
                <div className="inline-flex items-center gap-2 text-muted-foreground">
                  <Phone className="h-4 w-4" /> {member.contactPhone}
                </div>
              )}
            </div>

            {member.services?.length > 0 && (
              <div>
                <div className="font-display text-lg">服务能力</div>
                <div className="mt-2 grid gap-2">
                  {member.services.map((s) => (
                    <div key={s} className="rounded-xl border border-border bg-background/60 px-3 py-2 text-sm">
                      {s}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <Separator />

            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="font-display text-lg">关联数据产品</div>
                <Badge variant="outline">{productsCount} 个</Badge>
              </div>
              {productsCount === 0 ? (
                <div className="mt-2 text-sm text-muted-foreground">暂无关联产品（示例数据）。</div>
              ) : (
                <div className="mt-3 grid gap-2">
                  {products.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products?member=${member?.id}`}
                      className="rounded-2xl border border-border bg-background/60 p-3 hover:bg-background transition"
                    >
                      <div className="text-sm font-medium">{p.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">{p.type} · 点击进入产品页筛选</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
