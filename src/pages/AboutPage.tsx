import SiteLayout from "@/components/SiteLayout";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function AboutPage() {
  return (
    <SiteLayout
      title="天河区数据资源产业联盟介绍"
      subtitle="用协作机制，把数据资源转化为可流通、可复用、可评估的产业能力。以下为可编辑的占位文案。"
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <Card className="p-6 rounded-3xl border-border bg-card">
          <h2 className="font-display text-2xl">联盟定位</h2>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
            建议写清楚：联盟的成立背景、服务对象、核心价值（对政府治理、企业经营、产业协同分别解决什么问题）。
          </p>

          <Separator className="my-6" />

          <h2 className="font-display text-2xl">工作机制</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground list-disc pl-5">
            <li>场景共创：围绕重点行业/园区/公共服务形成需求池</li>
            <li>产品目录：统一数据产品命名、标签与上架规范</li>
            <li>合规与安全：标准化数据合规、自查与风控流程</li>
            <li>供需撮合：定期路演、对接会与联合项目</li>
          </ul>

          <Separator className="my-6" />

          <h2 className="font-display text-2xl">组织架构（示例）</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <div className="font-medium">理事会</div>
              <div className="text-xs text-muted-foreground mt-1">重大事项决策与资源统筹</div>
            </div>
            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <div className="font-medium">秘书处</div>
              <div className="text-xs text-muted-foreground mt-1">日常运营、活动与对外联络</div>
            </div>
            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <div className="font-medium">数据产品组</div>
              <div className="text-xs text-muted-foreground mt-1">产品标准、目录治理与上架流程</div>
            </div>
            <div className="rounded-2xl border border-border bg-background/60 p-4">
              <div className="font-medium">合规安全组</div>
              <div className="text-xs text-muted-foreground mt-1">制度、评估、审计与风险控制</div>
            </div>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card className="p-6 rounded-3xl border-border bg-card">
            <h3 className="font-display text-xl">联系方式（示例）</h3>
            <div className="mt-3 grid gap-2 text-sm text-muted-foreground">
              <div>地址：广州市天河区（请填写）</div>
              <div>邮箱：contact@example.com</div>
              <div>电话：020-00000000</div>
              <div>工作时间：周一至周五 9:00-18:00</div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              可在此加入：申请入盟流程入口、资料下载、二维码等。
            </p>
          </Card>

          <Card className="p-6 rounded-3xl border-border bg-card">
            <h3 className="font-display text-xl">入盟流程（示例）</h3>
            <ol className="mt-3 grid gap-2 text-sm text-muted-foreground list-decimal pl-5">
              <li>提交申请材料（营业执照/简介/数据能力）</li>
              <li>秘书处初审与沟通</li>
              <li>理事会评议/公示</li>
              <li>正式入盟与资源对接</li>
            </ol>
          </Card>
        </div>
      </div>
    </SiteLayout>
  );
}
