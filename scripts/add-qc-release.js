#!/usr/bin/env node

// QC版本发布脚本
// 用法: node scripts/add-qc-release.js

const fs = require('fs');
const path = require('path');

// 配置您的QC版本信息
const releaseData = {
  version: "1.2.0",  // 修改为您的版本号
  date: new Date().toISOString(),
  channel: "STABLE",  // 或 "PRE" for 预发布版
  changelogMd: `# QC v1.2.0 发布说明

## 新功能
- 添加并行执行支持 (NCORE_PER_STRUCT)
- 改进 TOML 配置验证
- 新的错误恢复机制
- 增强的模块管理系统

## 修复的问题
- 修复 ORCA 后端内存泄漏
- 解决作业调度器竞争条件
- 改进日志输出格式

## 重要变更
- 配置格式更新，请参考迁移指南
- 最低支持版本要求更新

## 下载
请从下方链接下载对应平台的版本。`,
  
  // 配置下载文件信息
  artifacts: [
    {
      name: "qc-1.2.0-linux-x64.tar.gz",
      url: "https://github.com/your-username/qc/releases/download/v1.2.0/qc-1.2.0-linux-x64.tar.gz",
      sha256: "请替换为实际的SHA256校验和",
      size: 15728640  // 文件大小（字节）
    },
    {
      name: "qc-1.2.0-macos-x64.tar.gz", 
      url: "https://github.com/your-username/qc/releases/download/v1.2.0/qc-1.2.0-macos-x64.tar.gz",
      sha256: "请替换为实际的SHA256校验和",
      size: 16777216
    },
    {
      name: "qc-1.2.0-source.tar.gz",
      url: "https://github.com/your-username/qc/releases/download/v1.2.0/qc-1.2.0-source.tar.gz", 
      sha256: "请替换为实际的SHA256校验和",
      size: 8388608
    }
  ]
};

console.log('📦 准备添加 QC 发布版本...');
console.log('版本:', releaseData.version);
console.log('渠道:', releaseData.channel);
console.log('文件数量:', releaseData.artifacts.length);

// 生成API调用脚本
const apiScript = `
# QC版本发布API调用
# 需要管理员权限

curl -X POST http://localhost:3000/api/releases \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN" \\
  -d '${JSON.stringify(releaseData, null, 2)}'
`;

fs.writeFileSync(path.join(__dirname, 'release-api-call.sh'), apiScript);
console.log('✅ API调用脚本已生成: scripts/release-api-call.sh');

// 生成SQL插入脚本（备用方案）
const sqlScript = `
-- QC版本发布 SQL 插入脚本
-- 直接插入到数据库中

INSERT INTO releases (id, version, date, changelog_md, artifacts, channel, created_at)
VALUES (
  gen_random_uuid(),
  '${releaseData.version}',
  '${releaseData.date}',
  '${releaseData.changelogMd.replace(/'/g, "''")}',
  '${JSON.stringify(releaseData.artifacts)}'::jsonb,
  '${releaseData.channel}',
  NOW()
);
`;

fs.writeFileSync(path.join(__dirname, 'release-insert.sql'), sqlScript);
console.log('✅ SQL插入脚本已生成: scripts/release-insert.sql');

console.log(`
🎯 下一步操作:

方法1 - 使用API (推荐):
  1. 启动应用: npm run dev
  2. 以管理员身份登录
  3. 执行: chmod +x scripts/release-api-call.sh
  4. 修改脚本中的JWT令牌
  5. 运行: ./scripts/release-api-call.sh

方法2 - 直接数据库插入:
  1. 连接数据库: docker-compose exec db psql -U qc_user qc_modules_hub
  2. 运行SQL文件: \\i /path/to/release-insert.sql

⚠️ 重要提醒:
  - 请替换artifacts中的真实文件URL
  - 更新SHA256校验和
  - 确认文件大小正确
  - 测试下载链接可访问性
`);
