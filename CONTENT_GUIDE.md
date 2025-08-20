# 📝 网站内容修改和QC上传指南

## 🎨 **如何修改页面文字内容**

### 1. 主页内容修改

**文件位置**: `src/app/page.tsx`

**主要修改区域**:

```typescript
// 主标题和描述 (第82-89行)
<h1 className="text-4xl md:text-6xl font-bold tracking-tight">
  量化化学                           // ← 修改这里
  <span className="text-primary"> 自动化平台</span>  // ← 修改这里
</h1>
<p className="text-xl text-muted-foreground max-w-2xl mx-auto">
  专业的量化化学和材料建模自动化脚本中心。      // ← 修改这里
  构建、分享和发现强大的计算工作流模块。       // ← 修改这里
</p>

// 功能特性描述 (第46-72行)
const features = [
  {
    icon: Zap,
    title: '并行执行',                    // ← 修改功能标题
    description: '高级并行调度支持...'      // ← 修改功能描述
  },
  // ... 其他特性
]
```

### 2. 介绍页面修改

**文件位置**: `src/app/intro/page.tsx`

**修改示例**:
```typescript
// 页面标题 (第13-16行)
<h1 className="text-4xl font-bold tracking-tight">QC 快速入门指南</h1>
<p className="text-xl text-muted-foreground">
  量化化学自动化的完整使用指南
</p>

// 章节内容修改
"项目简介与理念"           // ← 修改章节标题
"目录与文件约定..."        // ← 修改章节内容
```

### 3. 下载页面修改

**文件位置**: `src/app/download/page.tsx`

```typescript
// 页面标题 (第25-29行)
<h1 className="text-4xl font-bold tracking-tight">下载 QC</h1>
<p className="text-xl text-muted-foreground">
  获取最新版本的QC框架，开始自动化您的量化化学工作流
</p>
```

### 4. 模块页面修改

**Backends页面**: `src/app/modules/backends/page.tsx`
**Analysers页面**: `src/app/modules/analysers/page.tsx`

```typescript
// 标题修改示例
<h1 className="text-4xl font-bold tracking-tight">后端模块</h1>
<p className="text-xl text-muted-foreground">
  发现和下载量化化学软件包的后端模块
</p>
```

### 5. 国际化文本修改

**文件位置**: 
- `messages/zh-CN.json` (中文)
- `messages/en.json` (英文)

```json
{
  "navigation": {
    "home": "首页",
    "intro": "介绍", 
    "download": "下载",
    "backends": "后端",
    "analysers": "分析器"
  },
  "modules": {
    "title": "模块",
    "uploadModule": "上传模块"
  }
}
```

---

## 📦 **如何上传QC软件供下载**

### 方法1: 通过管理员界面 (推荐)

#### 步骤1: 启动应用
```bash
# 确保数据库和存储服务运行
docker-compose -f docker-compose.minimal.yml up -d

# 安装依赖并启动应用
npm install
cp env.example .env
npx prisma migrate dev
npx prisma db seed
npm run dev
```

#### 步骤2: 登录管理员账户
- 访问: http://localhost:3000/auth/login
- 账户: admin@qc-modules.com
- 密码: admin123

#### 步骤3: 添加新版本
1. 登录后访问管理员面板: http://localhost:3000/admin
2. 点击"添加新版本"或使用API端点
3. 填写版本信息:
   - 版本号: 1.2.0
   - 发布日期: 选择日期
   - 更新日志: 版本说明
   - 下载文件: 上传QC安装包

### 方法2: 直接数据库插入

#### 准备工作
1. **准备QC文件**: 将您的QC软件打包为 `.tar.gz` 或 `.zip`
2. **上传到文件服务器**: GitHub Releases, 云存储等
3. **获取下载链接**: 确保文件可公开访问

#### 数据库插入示例
```sql
-- 连接数据库
docker-compose -f docker-compose.minimal.yml exec db psql -U qc_user qc_modules_hub

-- 插入新版本
INSERT INTO releases (id, version, date, changelog_md, artifacts, channel, created_at)
VALUES (
  gen_random_uuid(),
  '1.2.0',                          -- 您的版本号
  '2024-01-15',                     -- 发布日期
  '# QC v1.2.0 发布说明
  
## 新功能
- 添加并行执行支持
- 改进配置验证
- 新的错误恢复机制

## 下载说明
请根据您的操作系统选择对应的安装包。',

  '[
    {
      "name": "qc-1.2.0-linux-x64.tar.gz",
      "url": "https://github.com/your-repo/releases/download/v1.2.0/qc-1.2.0-linux-x64.tar.gz",
      "sha256": "a1b2c3d4e5f6...",
      "size": 15728640
    },
    {
      "name": "qc-1.2.0-macos-x64.tar.gz", 
      "url": "https://github.com/your-repo/releases/download/v1.2.0/qc-1.2.0-macos-x64.tar.gz",
      "sha256": "b2c3d4e5f6a1...",
      "size": 16777216
    }
  ]'::jsonb,                        -- 下载文件列表
  'STABLE',                         -- 发布渠道
  NOW()
);
```

### 方法3: 使用API接口

#### 创建发布API调用
```bash
# 获取管理员JWT令牌（登录后从浏览器开发者工具获取）
curl -X POST http://localhost:3000/api/releases \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN" \
  -d '{
    "version": "1.2.0",
    "date": "2024-01-15",
    "channel": "STABLE",
    "changelogMd": "# QC v1.2.0 发布说明\n\n## 新功能\n- 改进的功能\n\n## 修复\n- 各种修复",
    "artifacts": [
      {
        "name": "qc-1.2.0-linux-x64.tar.gz",
        "url": "https://your-download-url.com/qc-1.2.0-linux-x64.tar.gz",
        "sha256": "实际的SHA256校验和",
        "size": 15728640
      }
    ]
  }'
```

---

## 🔧 **实际操作步骤**

### 1. 修改主页标题为中文
```typescript
// 在 src/app/page.tsx 中找到并修改:
<h1 className="text-4xl md:text-6xl font-bold tracking-tight">
  量化化学自动化平台                    // ← 您的标题
</h1>
<p className="text-xl text-muted-foreground max-w-2xl mx-auto">
  专业的量化化学计算工作流管理平台        // ← 您的描述
</p>
```

### 2. 准备QC软件文件
```bash
# 1. 创建您的QC软件包
tar -czf qc-1.2.0-linux-x64.tar.gz qc-software/

# 2. 计算SHA256校验和
sha256sum qc-1.2.0-linux-x64.tar.gz

# 3. 上传到GitHub Releases或其他文件服务器
```

### 3. 添加到网站
```bash
# 方式1: 启动应用后通过管理界面添加
npm run dev
# 访问 http://localhost:3000/admin

# 方式2: 直接数据库插入
docker-compose -f docker-compose.minimal.yml exec db psql -U qc_user qc_modules_hub
# 运行上面的INSERT SQL语句
```

### 4. 验证结果
- 访问 http://localhost:3000/download
- 确认新版本显示在下载页面
- 测试下载链接是否工作正常

---

## 📞 **需要帮助？**

如果您需要：
1. **修改特定页面内容** - 告诉我页面名称和想要的文字
2. **上传QC软件** - 提供文件信息，我帮您生成插入脚本
3. **自定义功能** - 描述需求，我帮您实现

**所有文件都有详细注释，您可以直接编辑对应的 `.tsx` 文件来修改内容！**
