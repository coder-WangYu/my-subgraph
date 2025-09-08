# My Subgraph

这是一个The Graph subgraph模板项目，用于索引区块链事件并创建可查询的GraphQL API。

## 项目结构

```
my-subgraph/
├── abis/                    # 合约ABI文件
│   └── ExampleContract.json
├── src/                     # 映射文件
│   └── mapping.ts
├── schema.graphql           # GraphQL模式定义
├── subgraph.yaml           # subgraph配置文件
├── package.json            # 项目依赖和脚本
└── README.md               # 项目文档
```

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置subgraph

编辑 `subgraph.yaml` 文件，更新以下配置：

- `address`: 合约地址
- `startBlock`: 合约部署的区块号
- `network`: 网络名称（mainnet, goerli, polygon等）

### 3. 更新ABI

将您的合约ABI文件放在 `abis/` 目录下，并更新 `subgraph.yaml` 中的ABI引用。

### 4. 定义数据模式

编辑 `schema.graphql` 文件，定义您要索引的实体和字段。

### 5. 编写映射逻辑

编辑 `src/mapping.ts` 文件，实现事件处理逻辑。

### 6. 生成代码

```bash
npm run codegen
```

### 7. 构建subgraph

```bash
npm run build
```

### 8. 部署subgraph

#### 部署到The Graph Studio（推荐）

1. 访问 [The Graph Studio](https://thegraph.com/studio/)
2. 创建新的subgraph
3. 获取部署命令
4. 运行部署命令

#### 部署到本地节点

```bash
# 创建本地subgraph
npm run create-local

# 部署到本地节点
npm run deploy-local
```

## 开发指南

### 实体定义

在 `schema.graphql` 中定义实体：

```graphql
type User @entity {
  id: ID!
  address: Bytes!
  totalAmount: BigInt!
  transactionCount: Int!
}
```

### 事件处理

在 `src/mapping.ts` 中处理合约事件：

```typescript
export function handleExampleEvent(event: ExampleEvent): void {
  let entity = new ExampleEntity(event.transaction.hash.toHex())
  entity.address = event.params.user
  entity.amount = event.params.amount
  entity.save()
}
```

### 查询示例

部署后，您可以使用GraphQL查询数据：

```graphql
{
  users(first: 10, orderBy: totalAmount, orderDirection: desc) {
    id
    address
    totalAmount
    transactionCount
  }
}
```

## 常用命令

- `npm run codegen`: 生成TypeScript类型
- `npm run build`: 构建subgraph
- `npm run deploy`: 部署到The Graph网络
- `npm run deploy-local`: 部署到本地节点

## 注意事项

1. 确保合约地址和起始区块号正确
2. ABI文件必须与合约匹配
3. 实体ID必须是唯一的
4. 使用BigInt处理大数值
5. 合理使用索引以提高查询性能

## 资源链接

- [The Graph官方文档](https://thegraph.com/docs/)
- [Subgraph开发指南](https://thegraph.com/docs/en/developing/creating-a-subgraph/)
- [GraphQL查询语法](https://graphql.org/learn/queries/)

## 许可证

MIT
