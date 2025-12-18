# 前端环境变量配置说明

## 环境变量

在 `web` 目录下创建 `.env.local` 文件（此文件已被 git 忽略，不会提交到仓库）：

```bash
# API 服务器地址（开发环境）
VITE_API_BASE_URL=http://localhost:3000

# GitHub 仓库地址（用于注册页面的开源声明链接）
# 请替换为你的实际 GitHub 仓库地址
VITE_GITHUB_REPO_URL=https://github.com/your-username/your-repo
```

## 配置说明

### VITE_API_BASE_URL
- **用途**：本地开发时使用的 API 服务器地址
- **默认值**：`http://localhost:3000`
- **生产环境**：无需配置，使用构建时的实际 API 地址

### VITE_GITHUB_REPO_URL
- **用途**：注册页面底部显示的开源声明链接
- **说明**：根据 AGPL v3 协议要求，需要在用户可见的地方提供源码链接
- **建议**：指向你自己的 GitHub 仓库，并在仓库 README 中注明 `Forked from QuantumNous/new-api`

## 注意事项

- `.env.local` 文件不会被提交到 Git 仓库
- 生产环境构建时，这些变量会被编译到代码中
- 修改环境变量后需要重启开发服务器


