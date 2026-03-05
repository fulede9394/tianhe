import SiteLayout from "@/components/SiteLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Boxes, Newspaper, Users2 } from "lucide-react";

export default function HomePage() {
  return (
    <SiteLayout>
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] items-stretch">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-[8px_8px_0_0_oklch(0.16_0.02_255/20%)]">
          <div className="absolute inset-0 opacity-70 bg-[radial-gradient(circle_at_18%_18%,oklch(0.78_0.23_145/35%),transparent_40%),radial-gradient(circle_at_75%_35%,oklch(0.68_0.2_35/22%),transparent_45%),repeating-linear-gradient(0deg,transparent,transparent_16px,oklch(0.16_0.02_255/6%)_16px,oklch(0.16_0.02_255/6%)_17px)]" />
          <div className="relative p-7 sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs">
              <span className="h-2 w-2 rounded-full bg-primary" />
              天河区 · 数据要素协同平台（原型）
            </div>

            <h1 className="mt-4 font-display text-4xl sm:text-5xl leading-[1.05]">
              把数据资源
              <br />
              变成产业协作的“可用能力”
            </h1>
            <p className="mt-4 text-muted-foreground max-w-2xl">
              本站提供联盟介绍、成员信息与数据产品检索、联盟动态资讯展示。
              当前为可运行原型：数据在本地文件中维护，后续可接入接口或数据库。
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild className="shadow-[4px_4px_0_0_oklch(0.16_0.02_255/35%)]">
                <Link href="/members">
                  搜索联盟成员 <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/products">检索数据产品</Link>
              </Button>
              <Button asChild variant="ghost">
                <Link href="/news">查看联盟动态</Link>
              </Button>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <Card className="p-4 border-border bg-background/60">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Users2 className="h-4 w-4" /> 成员协作
                </div>
                <p className="mt-2 text-xs text-muted-foreground">多维标签、行业与能力快速检索。</p>
              </Card>
              <Card className="p-4 border-border bg-background/60">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Boxes className="h-4 w-4" /> 产品目录
                </div>
                <p className="mt-2 text-xs text-muted-foreground">数据集/API/报告等统一入口与筛选。</p>
              </Card>
              <Card className="p-4 border-border bg-background/60">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <Newspaper className="h-4 w-4" /> 动态资讯
                </div>
                <p className="mt-2 text-xs text-muted-foreground">发布公告、活动报道与成果展示。</p>
              </Card>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <Card className="p-6 rounded-3xl border-border bg-card">
            <div className="font-display text-xl">快速入口</div>
            <div className="mt-4 grid gap-3">
              <Link href="/about" className="group rounded-2xl border border-border bg-background/60 p-4 hover:bg-background transition">
                  <div className="font-medium">联盟介绍</div>
                  <div className="text-xs text-muted-foreground mt-1">使命、机制、组织与联系方式。</div>
              </Link>
              <Link href="/members" className="group rounded-2xl border border-border bg-background/60 p-4 hover:bg-background transition">
                  <div className="font-medium">联盟成员</div>
                  <div className="text-xs text-muted-foreground mt-1">按关键词/标签/类型筛选。</div>
              </Link>
              <Link href="/products" className="group rounded-2xl border border-border bg-background/60 p-4 hover:bg-background transition">
                  <div className="font-medium">成员数据产品</div>
                  <div className="text-xs text-muted-foreground mt-1">按场景/类型/成员关联查看。</div>
              </Link>
            </div>
          </Card>

          <Card className="p-6 rounded-3xl border-border bg-card relative overflow-hidden">
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-primary/20 blur-2xl" />
            <div className="relative">
              <div className="font-display text-xl">如何替换数据？</div>
              <p className="mt-2 text-sm text-muted-foreground">
                在 <code className="px-1.5 py-0.5 rounded bg-muted">src/data/</code> 中维护成员、产品、资讯三份数据。
                后续接入接口时，只需把页面里的数据源替换为 API 调用即可。
              </p>
            </div>
          </Card>
        </div>
      </section>
    </SiteLayout>
  );
}
