import SiteLayout from "@/components/SiteLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function NotFound() {
  return (
    <SiteLayout title="页面不存在" subtitle="你访问的地址不存在，可能是链接已更换。">
      <Card className="p-6 rounded-3xl border-border bg-card">
        <p className="text-sm text-muted-foreground">返回首页或从导航重新进入。</p>
        <div className="mt-4">
          <Button asChild>
            <Link href="/">返回首页</Link>
          </Button>
        </div>
      </Card>
    </SiteLayout>
  );
}
