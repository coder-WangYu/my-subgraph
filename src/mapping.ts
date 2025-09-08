import { BigInt, Bytes } from "@graphprotocol/graph-ts"
import {
  ExampleEvent,
  ExampleContract
} from "../generated/ExampleContract/ExampleContract"
import { ExampleEntity, User, Transaction, GlobalStat } from "../generated/schema"

// 处理ExampleEvent事件
export function handleExampleEvent(event: ExampleEvent): void {
  // 创建新的实体实例
  let entity = new ExampleEntity(
    event.transaction.hash.toHex() + "-" + event.logIndex.toString()
  )
  
  // 设置实体属性
  entity.address = event.params.param0
  entity.amount = event.params.param1
  entity.message = event.params.param2
  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash
  
  // 保存实体
  entity.save()
  
  // 更新用户统计
  updateUserStats(event.params.param0, event.params.param1, event.block.timestamp)
  
  // 更新全局统计
  updateGlobalStats(event.block.timestamp)
}

// 处理函数调用
export function handleExampleFunction(call: ExampleFunctionCall): void {
  // 创建交易记录
  let transaction = new Transaction(call.transaction.hash.toHex())
  transaction.from = call.from
  transaction.to = call.to
  transaction.amount = call.inputs.amount
  transaction.blockNumber = call.block.number
  transaction.blockTimestamp = call.block.timestamp
  transaction.gasUsed = call.transaction.gasUsed
  transaction.gasPrice = call.transaction.gasPrice
  transaction.save()
}

// 处理新区块
export function handleBlock(block: ethereum.Block): void {
  // 可以在这里处理每个区块的逻辑
  // 例如：更新区块统计信息
}

// 处理带调用的区块
export function handleBlockWithCall(block: ethereum.Block): void {
  // 处理包含特定调用的区块
}

// 更新用户统计信息
function updateUserStats(userAddress: Bytes, amount: BigInt, timestamp: BigInt): void {
  let user = User.load(userAddress.toHex())
  
  if (user == null) {
    // 创建新用户
    user = new User(userAddress.toHex())
    user.totalAmount = BigInt.fromI32(0)
    user.transactionCount = 0
    user.firstSeen = timestamp
  }
  
  // 更新用户数据
  user.totalAmount = user.totalAmount.plus(amount)
  user.transactionCount = user.transactionCount + 1
  user.lastSeen = timestamp
  
  user.save()
}

// 更新全局统计信息
function updateGlobalStats(timestamp: BigInt): void {
  let globalStat = GlobalStat.load("global")
  
  if (globalStat == null) {
    globalStat = new GlobalStat("global")
    globalStat.totalUsers = 0
    globalStat.totalTransactions = 0
    globalStat.totalVolume = BigInt.fromI32(0)
  }
  
  globalStat.lastUpdated = timestamp
  globalStat.save()
}
