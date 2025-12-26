# 存档系统策划案

## 系统概述

存档系统负责保存和加载游戏进度，处理轮回时的数据继承和删除。

**相关需求**: 需求9（游戏进度保存系统）

## 存档机制

### 自动保存

**触发时机**:
- 每个回合结束后
- 重要事件发生后
- 境界突破后
- 轮回前

**保存内容**:
- 角色完整数据
- 家族完整数据
- 宗门关系数据
- 国家关系数据
- 世界状态数据
- 事件历史数据
- 轮回历史数据

### 手动保存

**功能**:
- 玩家可以手动触发保存
- 创建额外的存档槽位
- 可以命名存档

### 存档槽位

| 槽位类型 | 数量 | 说明 |
|----------|------|------|
| 自动存档 | 1 | 系统自动覆盖 |
| 快速存档 | 3 | 玩家快速保存 |
| 手动存档 | 10 | 玩家命名保存 |

## 数据结构

### 存档文件结构

```typescript
interface SaveData {
  // 元数据
  version: string
  saveTime: Date
  saveName: string
  playTime: number
  
  // 游戏进度
  gameTime: GameTime
  turnCount: number
  
  // 角色数据
  currentCharacter: Character
  
  // 世界数据
  families: Map<string, Family>
  sects: Map<string, Sect>
  nations: Map<string, Nation>
  
  // 关系数据
  relationships: Relationship[]
  
  // 事件数据
  eventHistory: GameEvent[]
  activeEvents: GameEvent[]
  
  // 轮回数据
  reincarnationCount: number
  reincarnationHistory: ReincarnationData[]
  
  // 配置数据引用
  configVersion: string
}
```

### 存档文件格式

**格式**: JSON（压缩）

**位置**: 
- Steam: `%APPDATA%/CultivationGame/saves/`
- 开发: `./saves/`

**命名**: 
- 自动存档: `auto_save.json`
- 快速存档: `quick_save_1.json`, `quick_save_2.json`, `quick_save_3.json`
- 手动存档: `save_[name]_[timestamp].json`

## 加载机制

### 启动加载

```
游戏启动
    ↓
检查存档文件
    ↓
[有存档] → 显示继续游戏选项
[无存档] → 显示新游戏选项
    ↓
玩家选择
    ↓
[继续] → 加载存档 → 验证数据 → 进入游戏
[新游戏] → 角色创建
```

### 存档选择

- 显示所有存档列表
- 显示存档信息（时间、角色、境界等）
- 支持删除存档
- 支持存档排序

### 数据验证

加载时验证：
- 版本兼容性
- 数据完整性
- 数据一致性

## 轮回处理

### 遁入轮回

**删除的数据**:
```typescript
// 删除
currentCharacter = null
families = new Map()  // 清空
relationships = []  // 清空
eventHistory = []  // 清空
activeEvents = []  // 清空

// 保留
reincarnationCount += 1
reincarnationHistory.push(newRecord)
// 轮回加成计算并保存
```

### 投胎前世家族

**处理逻辑**:
```typescript
// 保留家族数据
const inheritedFamily = families.get(previousFamilyId)

// 删除角色数据
currentCharacter = null

// 保留家族相关关系
relationships = relationships.filter(r => r.familyRelated)

// 清空非家族事件
eventHistory = eventHistory.filter(e => e.familyRelated)
activeEvents = []

// 更新轮回记录
reincarnationCount += 1
reincarnationHistory.push(newRecord)
```

## 错误处理

### 存档损坏

**检测方式**:
- JSON解析失败
- 必要字段缺失
- 数据类型错误
- 校验和不匹配

**处理方式**:
1. 尝试从备份恢复
2. 提供部分恢复选项
3. 提供重置选项
4. 记录错误日志

### 版本不兼容

**检测方式**:
- 版本号比较
- 数据结构检查

**处理方式**:
1. 尝试数据迁移
2. 提示玩家版本问题
3. 提供降级选项（如果可能）

## 备份机制

### 自动备份

- 每次保存时创建备份
- 保留最近5个备份
- 备份文件命名: `[原文件名].backup.[序号]`

### 云存档（未来）

- Steam云存档支持
- 需要Steam API集成
- 当前版本不实现

## 性能优化

### 保存优化

- 增量保存（只保存变化的数据）
- 异步保存（不阻塞游戏）
- 压缩存储

### 加载优化

- 懒加载（按需加载详细数据）
- 缓存常用数据
- 预加载下一步可能需要的数据

## 安全考虑

### 防作弊

- 数据校验和
- 关键数据加密
- 服务器验证（未来在线版本）

### 数据保护

- 存档文件权限控制
- 敏感数据不明文存储
- 定期备份提醒

## 数据结构详细

```typescript
interface SaveMetadata {
  version: string
  saveTime: Date
  saveName: string
  playTime: number
  checksum: string
}

interface SaveManager {
  // 保存
  save(slot: SaveSlot, name?: string): Promise<boolean>
  autoSave(): Promise<boolean>
  quickSave(slot: number): Promise<boolean>
  
  // 加载
  load(slot: SaveSlot): Promise<SaveData | null>
  getSaveList(): SaveInfo[]
  
  // 管理
  deleteSave(slot: SaveSlot): boolean
  renameSave(slot: SaveSlot, newName: string): boolean
  
  // 验证
  validateSave(data: SaveData): ValidationResult
  
  // 轮回处理
  processReincarnation(type: ReincarnationType): SaveData
}
```

## 待细化内容

- [ ] 具体的数据压缩方案
- [ ] 版本迁移的详细逻辑
- [ ] 错误恢复的具体策略
- [ ] 性能优化的具体实现
- [ ] 云存档的设计（未来）

---
*最后更新: 2024年12月*
*版本: 1.0*
*状态: 框架完成，待细化*
