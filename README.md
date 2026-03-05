# 天河区数据资源产业联盟（网站原型）

## 功能概览
- 联盟介绍：`/#/about`
- 联盟成员信息（可搜索/筛选）：`/#/members`
- 成员数据产品信息（可搜索/筛选，支持按成员筛选参数）：`/#/products?member=<memberId>`
- 联盟动态资讯（列表+详情）：`/#/news`、`/#/news/<newsId>`
- 响应式：手机/PC 自适配，顶部导航在手机端自动变为抽屉菜单

## 数据维护（无后端版本）
当前示例数据放在：
- 成员：`src/data/members.ts`
- 产品：`src/data/products.ts`
- 资讯：`src/data/news.ts`（正文使用 Markdown）
- 类型定义：`src/data/types.ts`

你只需要替换这些数组内容，就能更新站点展示。

## 本地开发
```bash
pnpm install
pnpm dev
```

## 打包发布
```bash
pnpm build
pnpm preview
```

构建产物在 `dist/`。

## 后续可扩展方向
- 把 `src/data/*` 替换为 API 请求（axios 已预装），接入数据库/后台管理
- 资讯接入 CMS（例如自建接口或第三方内容系统）
- 成员/产品导入导出（CSV/Excel）与更复杂的筛选条件
