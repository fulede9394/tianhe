import { useMemo, useState } from "react";
import SiteLayout from "@/components/SiteLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { news } from "@/data/news";
import { Link } from "wouter";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";
import { Search } from "lucide-react";

function formatDate(iso: string) {
  return format(new Date(iso), "yyyy-MM-dd HH:mm", { locale: zhCN });
}

export default function NewsPage() {
  const [q, setQ] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);

  const allTags = useMemo(() => {
    const s = new Set<string>();
    news.forEach((n) => n.tags.forEach((t) => s.add(t)));
    return Array.from(s).sort((a, b) => a.localeCompare(b, "zh"));
  }, []);

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return [...news]
      .sort((a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt))
      .filter((n) => {
        const hitKw =
          !kw ||
          n.title.toLowerCase().includes(kw) ||
          n.summary.toLowerCase().includes(kw) ||
          n.tags.some((t) => t.toLowerCase().includes(kw));
        const hitTags = activeTags.length === 0 || activeTags.every((t) => n.tags.includes(t));
        return hitKw && hitTags;
      });
  }, [q, activeTags]);

  return (
    <SiteLayout title="联盟动态" subtitle="公告、活动、成果与资讯（示例数据，可在 src/data/news.ts 中替换）。">
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Card className="p-5 rounded-3xl border-border bg-card">
          <div className="font-display text-xl">筛选</div>
          <div className="mt-4">
            <div className="text-xs text-muted-foreground mb-2">关键词</div>
            <div className="relative">
              <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <Input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                className="pl-9"
                placeholder="搜索标题/摘要/标签"
              />
            </div>
          </div>

          <div className="mt-5">
            <div className="text-xs text-muted-foreground mb-2">标签（多选）</div>
            <div className="flex flex-wrap gap-2">
              {allTags.map((t) => {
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
                    {t}
                  </button>
                );
              })}
            </div>
            {activeTags.length > 0 && (
              <div className="mt-3">
                <Button variant="outline" size="sm" onClick={() => setActiveTags([])}>
                  清空标签
                </Button>
              </div>
            )}
          </div>

          <div className="mt-6 text-xs text-muted-foreground">命中：{list.length} 条</div>
        </Card>

        <div className="grid gap-4">
          {list.map((n) => (
            <Card
              key={n.id}
              className={cn(
                "rounded-3xl border-border overflow-hidden",
                n.coverTone === "深"
                  ? "bg-[linear-gradient(135deg,oklch(0.16_0.02_255),oklch(0.12_0.02_255))] text-white"
                  : "bg-card"
              )}
            >
              <div className={cn("p-6", n.coverTone === "深" && "text-white")}> 
                <div className="flex flex-wrap gap-2">
                  {n.tags.slice(0, 5).map((t) => (
                    <Badge
                      key={t}
                      variant={n.coverTone === "深" ? "secondary" : "outline"}
                      className={cn(n.coverTone === "深" && "bg-white/15 text-white border-white/20")}
                    >
                      {t}
                    </Badge>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between gap-3">
                  <div>
                    <div className={cn("font-display text-2xl", n.coverTone === "深" && "text-white")}>{n.title}</div>
                    <div className={cn("mt-2 text-sm", n.coverTone === "深" ? "text-white/75" : "text-muted-foreground")}>{n.summary}</div>
                    <div className={cn("mt-3 text-xs", n.coverTone === "深" ? "text-white/70" : "text-muted-foreground")}
                    >
                      {formatDate(n.publishedAt)}
                      {n.source ? ` · ${n.source}` : ""}
                    </div>
                  </div>

                  <Button
                    asChild
                    variant={n.coverTone === "深" ? "secondary" : "default"}
                    className={cn(n.coverTone === "深" && "bg-primary text-primary-foreground hover:bg-primary/90")}
                  >
                    <Link href={`/news/${n.id}`}>查看详情</Link>
                  </Button>
                </div>
              </div>
            </Card>
          ))}

          {list.length === 0 && (
            <Card className="p-8 rounded-3xl border-border bg-card">
              <div className="font-display text-xl">没有匹配的资讯</div>
              <div className="mt-2 text-sm text-muted-foreground">尝试清空标签或换个关键词。</div>
            </Card>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
