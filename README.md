# RateMyMeme

Private FHE-powered meme rating platform using Zama technology.

[English](#english) | [中文](#中文)

---

## English

### Description

RateMyMeme allows users to upload their memes or create events with images, after which other participants can vote with likes or dislikes in a fully encrypted form thanks to FHE (Fully Homomorphic Encryption). Individual votes are not revealed to anyone, including administrators: the system homomorphically calculates only the final values that are displayed in the public rating.

### Features

- **Full Privacy**: All votes are encrypted using FHE
- **Homomorphic Computing**: Ratings are calculated without decrypting individual votes
- **Meme Upload**: Users can create and upload their memes
- **Rating System**: Public leaderboard with encrypted votes
- **Decentralization**: Works on blockchain using smart contracts
- **Image Compression**: Automatic image compression to optimize gas costs

### Technologies

- **React** + **TypeScript** - Frontend framework
- **Vite** - Build tool and dev server
- **FHEVM** - Zama library for working with FHE on blockchain
- **Ethers.js** - Blockchain interaction
- **Solidity** - Smart contracts
- **Hardhat** - Development environment for smart contracts
- **Vercel** - Frontend deployment platform

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd wallet\ 5
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
Create a `.env` file in the project root:
```env
PRIVATE_KEY=your_private_key_here # NEVER commit this to git!
VITE_CONTRACT_ADDRESS=0x... # Address of deployed smart contract (set after deployment)
```

### Deployment

#### Deploy Smart Contract

1. Make sure you have `.env` file with `PRIVATE_KEY`:
```env
PRIVATE_KEY=your_private_key_here
```

2. Deploy to Sepolia testnet:
```bash
npm run compile
npm run deploy:sepolia
```

3. Copy the contract address and update `.env`:
```env
VITE_CONTRACT_ADDRESS=0x... # Your deployed contract address
```

#### Deploy Frontend to Vercel

**Option A: GitHub Integration (Recommended)**

1. Push to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com) → New Project → Import repository

3. Add environment variable:
   - Name: `VITE_CONTRACT_ADDRESS`
   - Value: `<your-contract-address>`

4. Deploy!

**Option B: Vercel CLI**

```bash
npm install -g vercel
npm run build
vercel --prod
vercel env add VITE_CONTRACT_ADDRESS production
# Enter your contract address when prompted
```

### Development

Start the dev server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Usage

1. **Connect Wallet**: Click "Connect Wallet" and connect MetaMask (make sure you're on Sepolia network)
2. **Create Meme**: Go to the "Create Meme" page and upload an image (images are automatically compressed)
3. **Vote**: On the home page you can vote with likes or dislikes
4. **View Rating**: The "Leaderboard" page displays top memes

### Architecture

#### Frontend
- `src/contexts/FHEContext.tsx` - Context for working with FHEVM
- `src/pages/` - Application pages (Home, CreateMeme, Leaderboard)
- `src/components/` - React components
- `src/services/` - Services for working with contracts and IPFS

#### Smart Contract
- `contracts/RateMyMeme.sol` - Main smart contract
- `scripts/deploy.ts` - Deployment script

### Security

- All votes are encrypted on the client before being sent to the blockchain
- Individual votes are never decrypted
- Only final ratings are available for public viewing
- Homomorphic encryption is used for computations

### ⚠️ Security Warning

**NEVER commit private keys or sensitive information to the repository!**

- Always use environment variables for private keys
- The `.env` file is already in `.gitignore`

### Documentation

- [Zama Protocol Documentation](https://docs.zama.org/protocol)
- [FHEVM GitHub](https://github.com/zama-ai/fhevm)
- [FHEVM React Template](https://github.com/0xchriswilder/fhevm-react-template)

### License

MIT

### Support

If you have any questions, please refer to the Zama documentation or create an issue in the repository.

---

## 中文

### 简介

RateMyMeme 允许用户上传他们的表情包或创建带图片的活动，之后其他参与者可以通过完全同态加密（FHE）技术以完全加密的形式进行点赞或点踩投票。个人投票不会向任何人（包括管理员）透露：系统仅同态计算最终值，并在公共评分中显示。

### 功能特性

- **完全隐私**: 所有投票均使用 FHE 加密
- **同态计算**: 在不解密个人投票的情况下计算评分
- **表情包上传**: 用户可以创建并上传他们的表情包
- **评分系统**: 带有加密投票的公共排行榜
- **去中心化**: 使用智能合约在区块链上运行
- **图片压缩**: 自动图片压缩以优化 gas 成本

### 技术栈

- **React** + **TypeScript** - 前端框架
- **Vite** - 构建工具和开发服务器
- **FHEVM** - Zama 用于在区块链上使用 FHE 的库
- **Ethers.js** - 区块链交互
- **Solidity** - 智能合约
- **Hardhat** - 智能合约开发环境
- **Vercel** - 前端部署平台

### 安装

1. 克隆仓库：
```bash
git clone <repository-url>
cd wallet\ 5
```

2. 安装依赖：
```bash
npm install
```

3. 配置环境变量：
在项目根目录创建 `.env` 文件：
```env
PRIVATE_KEY=your_private_key_here # 永远不要将此提交到 git！
VITE_CONTRACT_ADDRESS=0x... # 已部署智能合约的地址（部署后设置）
```

### 部署

#### 部署智能合约

1. 确保您有包含 `PRIVATE_KEY` 的 `.env` 文件：
```env
PRIVATE_KEY=your_private_key_here
```

2. 部署到 Sepolia 测试网：
```bash
npm run compile
npm run deploy:sepolia
```

3. 复制合约地址并更新 `.env`：
```env
VITE_CONTRACT_ADDRESS=0x... # 您部署的合约地址
```

#### 将前端部署到 Vercel

**选项 A：GitHub 集成（推荐）**

1. 推送到 GitHub：
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. 访问 [vercel.com](https://vercel.com) → 新建项目 → 导入仓库

3. 添加环境变量：
   - 名称：`VITE_CONTRACT_ADDRESS`
   - 值：`<your-contract-address>`

4. 部署！

**选项 B：Vercel CLI**

```bash
npm install -g vercel
npm run build
vercel --prod
vercel env add VITE_CONTRACT_ADDRESS production
# 提示时输入您的合约地址
```

### 开发

启动开发服务器：
```bash
npm run dev
```

应用程序将在 `http://localhost:5173` 可用

### 使用方法

1. **连接钱包**: 点击"连接钱包"并连接 MetaMask（确保您在 Sepolia 网络上）
2. **创建表情包**: 转到"创建表情包"页面并上传图片（图片会自动压缩）
3. **投票**: 在主页上您可以点赞或点踩
4. **查看评分**: "排行榜"页面显示热门表情包

### 架构

#### 前端
- `src/contexts/FHEContext.tsx` - 用于与 FHEVM 交互的上下文
- `src/pages/` - 应用页面（主页、创建表情包、排行榜）
- `src/components/` - React 组件
- `src/services/` - 用于与合约和 IPFS 交互的服务

#### 智能合约
- `contracts/RateMyMeme.sol` - 主智能合约
- `scripts/deploy.ts` - 部署脚本

### 安全性

- 所有投票在发送到区块链之前在客户端加密
- 个人投票永远不会被解密
- 只有最终评分可供公众查看
- 使用同态加密进行计算

### ⚠️ 安全警告

**永远不要将私钥或敏感信息提交到仓库！**

- 始终使用环境变量存储私钥
- `.env` 文件已在 `.gitignore` 中

### 文档

- [Zama 协议文档](https://docs.zama.org/protocol)
- [FHEVM GitHub](https://github.com/zama-ai/fhevm)
- [FHEVM React 模板](https://github.com/0xchriswilder/fhevm-react-template)

### 许可证

MIT

### 支持

如果您有任何问题，请参考 Zama 文档或在仓库中创建 issue。
