import { useEffect, useMemo, useState } from "react";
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
import { dataProducts } from "@/data/products";
import { allianceMembers } from "@/data/members";
import type { DataProduct, ProductType } from "@/data/types";
import { Boxes, Building2, Search, Sparkles, Tags } from "lucide-react";
import { Link, useLocation } from "wouter";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

const types: ProductType[] = ["数据集", "API", "数据报告", "数据应用", "算法/模型", "其他"];

function parseQuery(loc: string): Record<string, string> {
  const idx = loc.indexOf("?");
  if (idx < 0) return {};
  const qs = loc.slice(idx + 1);
  const out: Record<string, string> = {};
  for (const part of qs.split("&")) {
    const [k, v] = part.split("=");
    if (!k) continue;
    out[decodeURIComponent(k)] = decodeURIComponent(v ?? "");
  }
  return out;
}

function formatDate(iso: string) {
  return format(new Date(iso), "yyyy-MM-dd", { locale: zhCN });
}

export default function ProductsPage() {
  const [loc] = useLocation();
  const initialMember = useMemo(() => parseQuery(loc).member ?? "", [loc]);

  const [q, setQ] = useState("");
  const [type, setType] = useState<ProductType | "全部">("全部");
  const [memberId, setMemberId] = useState<string | "全部">("全部");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    if (initialMember) setMemberId(initialMember);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMember]);

  const memberOptions = useMemo(
    () =>
      [...allianceMembers]
        .sort((a, b) => a.name.localeCompare(b.name, "zh"))
        .map((m) => ({ id: m.id, name: m.name })),
    []
  );

  const tagOptions = useMemo(() => {
    const s = new Set<string>();
    dataProducts.forEach((p) => p.tags.forEach((t) => s.add(t)));
    return Array.from(s).sort((a, b) => a.localeCompare(b, "zh"));
  }, []);

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return [...dataProducts]
      .sort((a, b) => +new Date(b.updatedAt) - +new Date(a.updatedAt))
      .filter((p) => {
        const hitKw =
          !kw ||
          p.name.toLowerCase().includes(kw) ||
          p.description.toLowerCase().includes(kw) ||
          p.tags.some((t) => t.toLowerCase().includes(kw)) ||
          p.scenario.some((s) => s.toLowerCase().includes(kw));

        const hitType = type === "全部" || p.type === type;
        const hitMember = memberId === "全部" || p.memberId === memberId;
        const hitTags = activeTags.length === 0 || activeTags.every((t) => p.tags.includes(t));
        return hitKw && hitType && hitMember && hitTags;
      });
  }, [q, type, memberId, activeTags]);

  const opened = useMemo(() => (openId ? dataProducts.find((p) => p.id === openId) : null), [openId]);
  const openedMember = useMemo(() => {
    if (!opened) return null;
    return allianceMembers.find((m) => m.id === opened.memberId) ?? null;
  }, [opened]);

  return (
    <SiteLayout
      title="联盟成员数据产品"
      subtitle="按类型、成员、标签与关键词检索（示例数据可在 src/data/products.ts 中替换）。"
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
                placeholder="名称/描述/场景/标签"
              />
            </div>
          </div>

          <div className="mt-5">
            <div className="text-xs text-muted-foreground mb-2">产品类型</div>
            <Select value={type} onValueChange={(v) => setType(v as any)}>
              <SelectTrigger>
                <SelectValue placeholder="选择产品类型" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="全部">全部</SelectItem>
                {types.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mt-5">
            <div className="text-xs text-muted-foreground mb-2">所属成员</div>
            <Select value={memberId} onValueChange={(v) => setMemberId(v)}>
              <SelectTrigger>
                <SelectValue placeholder="选择所属成员" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="全部">全部</SelectItem>
                {memberOptions.map((m) => (
                  <SelectItem key={m.id} value={m.id}>
                    {m.name}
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

          <div className="mt-6 text-xs text-muted-foreground">命中：{list.length} 个产品</div>
        </Card>

        <div className="grid gap-4">
          {list.map((p) => {
            const m = allianceMembers.find((x) => x.id === p.memberId);
            return (
              <Card key={p.id} className="p-6 rounded-3xl border-border bg-card">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className="bg-primary text-primary-foreground">
                        <Boxes className="h-3.5 w-3.5 mr-1.5" /> {p.type}
                      </Badge>
                      <Badge variant="outline">{p.accessMode}</Badge>
                      <span className="text-xs text-muted-foreground">更新：{formatDate(p.updatedAt)}</span>
                    </div>

                    <div className="mt-3 font-display text-2xl">{p.name}</div>
                    <div className="mt-2 text-xs text-muted-foreground inline-flex items-center gap-2">
                      <span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5" />{m?.shortName ?? m?.name ?? "未知成员"}</span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.tags.slice(0, 6).map((t) => (
                        <Badge key={t} variant="outline">
                          {t}
                        </Badge>
                      ))}
                    </div>

                    <p className="mt-3 text-sm text-muted-foreground line-clamp-2 leading-relaxed">{p.description}</p>

                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.scenario.slice(0, 4).map((s) => (
                        <span key={s} className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 px-3 py-1 text-xs">
                          <Sparkles className="h-3.5 w-3.5" /> {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="shrink-0 shadow-[4px_4px_0_0_oklch(0.16_0.02_255/25%)]"
                    onClick={() => setOpenId(p.id)}
                  >
                    查看详情
                  </Button>
                </div>
              </Card>
            );
          })}

          {list.length === 0 && (
            <Card className="p-8 rounded-3xl border-border bg-card">
              <div className="font-display text-xl">没有匹配的产品</div>
              <div className="mt-2 text-sm text-muted-foreground">尝试清空标签、切换类型/成员或换个关键词。</div>
            </Card>
          )}
        </div>
      </div>

      <ProductDetailSheet
        open={!!opened}
        onOpenChange={(o) => setOpenId(o ? openId : null)}
        product={opened}
        memberName={openedMember?.name ?? ""}
        memberId={openedMember?.id ?? ""}
      />
    </SiteLayout>
  );
}

function ProductDetailSheet({
  open,
  onOpenChange,
  product,
  memberName,
  memberId,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: DataProduct | null | undefined;
  memberName: string;
  memberId: string;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-[92vw] sm:w-[560px]">
        <SheetHeader>
          <SheetTitle className="font-display">产品详情</SheetTitle>
        </SheetHeader>

        {!product ? (
          <div className="mt-6 text-sm text-muted-foreground">未选择产品。</div>
        ) : (
          <div className="mt-5 grid gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-primary text-primary-foreground">{product.type}</Badge>
                <Badge variant="outline">{product.accessMode}</Badge>
                <span className="text-xs text-muted-foreground">更新：{formatDate(product.updatedAt)}</span>
              </div>
              <div className="mt-3 font-display text-2xl leading-tight">{product.name}</div>
              {memberName && (
                <div className="mt-2 text-sm text-muted-foreground">
                  所属成员：
                  <Link href={`/members`} className="underline decoration-border hover:decoration-foreground">
                    {memberName}
                  </Link>
                  <span className="text-xs text-muted-foreground">（可在成员页搜索 {memberId}）</span>
                </div>
              )}
            </div>

            <Card className="p-4 rounded-2xl border-border bg-card">
              <div className="text-sm leading-relaxed">{product.description}</div>
            </Card>

            <div className="grid gap-2">
              <div className="font-display text-lg">场景</div>
              <div className="flex flex-wrap gap-2">
                {product.scenario.map((s) => (
                  <Badge key={s} variant="outline">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="grid gap-2">
              <div className="font-display text-lg">标签</div>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((t) => (
                  <Badge key={t} variant="outline">
                    {t}
                  </Badge>
                ))}
              </div>
            </div>

            {product.priceNote && (
              <Card className="p-4 rounded-2xl border-border bg-card">
                <div className="text-sm">
                  <span className="font-medium">价格/获取说明：</span>
                  <span className="text-muted-foreground">{product.priceNote}</span>
                </div>
              </Card>
            )}

            <Separator />

            <div className="grid gap-3">
              <Button asChild variant="outline" className="w-full">
                <Link href={`/products?member=${encodeURIComponent(memberId)}`}>仅看该成员产品</Link>
              </Button>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/news">去看联盟动态</Link>
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
