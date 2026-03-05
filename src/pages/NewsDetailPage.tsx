import SiteLayout from "@/components/SiteLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { news } from "@/data/news";
import { Streamdown } from "streamdown";
import { Link } from "wouter";
import { format } from "date-fns";
import { zhCN } from "date-fns/locale";

function formatDate(iso: string) {
  return format(new Date(iso), "yyyy-MM-dd HH:mm", { locale: zhCN });
}

export default function NewsDetailPage({ id }: { id: string }) {
  const item = news.find((n) => n.id === id);

  if (!item) {
    return (
      <SiteLayout title="资讯不存在" subtitle="该资讯可能已删除或链接错误。">
        <Card className="p-6 rounded-3xl border-border bg-card">
          <div className="text-sm text-muted-foreground">未找到资讯：{id}</div>
          <div className="mt-4">
            <Button asChild variant="outline">
              <Link href="/news">返回列表</Link>
            </Button>
          </div>
        </Card>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout title={item.title} subtitle={`${formatDate(item.publishedAt)}${item.source ? ` · ${item.source}` : ""}`}>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.38fr]">
        <Card className="p-6 rounded-3xl border-border bg-card">
          <div className="flex flex-wrap gap-2">
            {item.tags.map((t) => (
              <Badge key={t} variant="outline">
                {t}
              </Badge>
            ))}
          </div>

          <div className="mt-5 prose prose-neutral max-w-none">
            <Streamdown>{item.contentMd}</Streamdown>
          </div>
        </Card>

        <div className="grid gap-4 h-fit lg:sticky lg:top-24">
          <Card className="p-5 rounded-3xl border-border bg-card">
            <div className="font-display text-lg">操作</div>
            <div className="mt-4 grid gap-3">
              <Button asChild variant="outline" className="w-full">
                <Link href="/news">返回列表</Link>
              </Button>
              <Button asChild variant="ghost" className="w-full">
                <Link href="/members">去搜索成员</Link>
              </Button>
            </div>
          </Card>

          <Card className="p-5 rounded-3xl border-border bg-card">
            <div className="font-display text-lg">提示</div>
            <div className="mt-2 text-sm text-muted-foreground leading-relaxed">
              资讯内容以 Markdown 维护：<code className="px-1.5 py-0.5 rounded bg-muted">src/data/news.ts</code>。
              也可改为从 CMS/接口拉取。
            </div>
          </Card>
        </div>
      </div>
    </SiteLayout>
  );
}
