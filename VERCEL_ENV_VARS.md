# Vercel 环境变量配置

## 必需的环境变量

### 数据库 (推荐使用 Vercel Postgres 或 PlanetScale)
```
DATABASE_URL=postgresql://username:password@host:port/database
```

### JWT 认证
```
JWT_SECRET=your-super-secret-jwt-key-minimum-32-chars-long
JWT_EXPIRES_IN=7d
NEXTAUTH_SECRET=another-secret-key-for-nextauth
NEXTAUTH_URL=https://your-app.vercel.app
```

### 文件上传
```
MAX_FILE_SIZE=52428800
UPLOAD_PATH=/tmp/uploads
```

### 邮件服务 (可选)
```
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@your-domain.com
```

### 安全
```
CSRF_SECRET=your-csrf-secret-key
```

### 管理员账户
```
ADMIN_EMAIL=admin@your-domain.com
ADMIN_PASSWORD=secure-admin-password
```

## 如何在 Vercel 中设置：

1. 在 Vercel Dashboard 中打开你的项目
2. 点击 "Settings" 选项卡
3. 点击左侧 "Environment Variables"
4. 逐个添加上述变量：
   - Name: 变量名（如 JWT_SECRET）
   - Value: 变量值
   - Environment: Production, Preview, Development (全选)
5. 点击 "Save"

## 数据库选择建议：

### 选项1: Vercel Postgres (推荐)
- 在 Vercel Dashboard 点击 "Storage" 选项卡
- 创建 Postgres 数据库
- 自动生成 DATABASE_URL

### 选项2: PlanetScale (免费层)
- 访问 planetscale.com
- 创建数据库
- 获取连接字符串

### 选项3: Supabase (免费层)
- 访问 supabase.com
- 创建项目
- 获取 Postgres 连接字符串

## 部署后需要运行的命令：

```bash
# 在 Vercel Dashboard 的 Functions 选项卡中运行
npx prisma generate
npx prisma db push
```

或在项目中添加构建后脚本在 package.json:
```json
{
  "scripts": {
    "postbuild": "prisma generate"
  }
}
```