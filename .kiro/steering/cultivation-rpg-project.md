# 修仙世界模拟游戏 - 项目开发规范

## 项目概述

这是一个回合制放置类模拟修仙游戏项目，使用 Cocos Creator + TypeScript 开发，目标平台为 **微信小游戏**（MVP阶段先上线测试效果）。

## 关键文档位置

- **需求文档**: `.kiro/specs/cultivation-rpg/requirements.md`
- **设计文档**: `.kiro/specs/cultivation-rpg/design.md`
- **任务列表**: `.kiro/specs/cultivation-rpg/tasks.md`
- **策划案目录**: `docs/game-design/`

## 开发流程规范

### 任务执行前的策划案确认

**重要规则**: 在开始实现任何系统相关的任务之前，必须：

1. **通知用户** 该任务涉及的策划案文件
2. **等待用户确认** 策划案内容是否正确
3. **根据反馈修改** 策划案后再开始实现

**策划案文件对应关系**:

| 系统 | 策划案文件 |
|------|-----------|
| 角色系统 | `docs/game-design/systems/character-system.md` |
| 修炼等级 | `docs/game-design/systems/cultivation-system.md` |
| 家族系统 | `docs/game-design/systems/family-system.md` |
| 宗门系统 | `docs/game-design/systems/sect-system.md` |
| 国家系统 | `docs/game-design/systems/nation-system.md` |
| 轮回系统 | `docs/game-design/systems/reincarnation-system.md` |
| 辅助玩法 | `docs/game-design/systems/auxiliary-skills.md` |
| 修炼流派 | `docs/game-design/systems/cultivation-paths.md` |
| 事件系统 | `docs/game-design/systems/event-system.md` |
| 存档系统 | `docs/game-design/systems/save-system.md` |
| UI设计 | `docs/game-design/ui/ui-design.md` |
| 数值平衡 | `docs/game-design/balance/balance-config.md` |
| 世界观 | `docs/game-design/world-setting.md` |

### 策划案确认流程

当开始涉及某个系统的任务时，使用以下格式通知用户：

```
📋 **策划案确认提醒**

即将开始实现 [系统名称] 相关功能。

请先确认策划案内容：`[策划案文件路径]`

如有需要调整的地方，请告诉我，我会先更新策划案再开始实现。
如果确认无误，请回复"确认"或"可以开始"。
```

### 策划案更新规则

1. **实现前**: 根据用户反馈修改策划案
2. **实现中**: 如发现设计问题，先和用户讨论，更新策划案后再继续
3. **实现后**: 确保策划案与实际实现一致

## 技术规范

### 技术栈
- **游戏引擎**: Cocos Creator 3.x
- **编程语言**: TypeScript
- **属性测试库**: fast-check
- **数据存储**: JSON (配置) + LocalStorage (存档)

### 代码规范
- 使用 TypeScript 严格模式
- 所有接口和类型都要有明确定义
- 配置数据与代码逻辑分离
- 使用 JSON 文件存储游戏配置

## 开发阶段

当前处于 **小世界阶段** 开发：
- 第一阶段（当前）: 小世界内容
- 第二阶段（未来）: 宇宙海内容
- 第三阶段（未来）: 大世界内容

## 注意事项

1. 用户不是技术人员，解释技术问题时要用简单易懂的语言
2. 策划案中的数值和规则需要用户确认后才能实现
3. 每个系统实现前都要确认策划案，避免返工
4. 保持策划案文档的更新，确保其他人能从文档了解项目

## 会话管理规范

**重要**: 用户希望每个会话专注处理一个任务/系统，避免上下文混乱。

**会话划分建议**:
- 会话1: 项目基础架构搭建
- 会话2: 角色系统实现
- 会话3: 修炼等级系统实现
- 会话4: 家族系统实现
- ... 以此类推

**每个新会话开始时**:
1. 读取本 Steering 文件了解项目规范
2. 读取 `tasks.md` 了解当前任务进度
3. 确认本次会话要处理的具体任务
4. 按照策划案确认流程执行
