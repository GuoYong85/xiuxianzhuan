# 修仙世界模拟游戏 - 策划案文档

## 项目概述

修仙世界模拟游戏是一个回合制放置类模拟修仙游戏，玩家在小世界中体验从凡人到高境界修士的完整修炼历程。

**目标平台**: Steam  
**技术栈**: Cocos Creator + TypeScript  
**开发阶段**: 小世界阶段（第一阶段）

## 文档结构

```
docs/game-design/
├── README.md                    # 本文件 - 策划案总览
├── overview.md                  # 游戏总体设计概述
├── world-setting.md             # 世界观设定
├── systems/                     # 各系统策划案
│   ├── character-system.md      # 角色系统
│   ├── cultivation-system.md    # 修炼等级系统
│   ├── family-system.md         # 家族系统
│   ├── sect-system.md           # 宗门系统
│   ├── nation-system.md         # 国家系统
│   ├── reincarnation-system.md  # 轮回系统
│   ├── auxiliary-skills.md      # 辅助玩法系统
│   ├── cultivation-paths.md     # 修炼流派系统
│   ├── event-system.md          # 事件系统
│   └── save-system.md           # 存档系统
├── ui/                          # UI设计文档
│   └── ui-design.md             # UI设计规范
└── balance/                     # 数值平衡文档
    └── balance-config.md        # 数值配置说明
```

## 开发阶段

| 阶段 | 内容 | 状态 |
|------|------|------|
| 第一阶段 | 小世界内容 | 🔄 进行中 |
| 第二阶段 | 宇宙海内容 | ⏳ 待开发 |
| 第三阶段 | 大世界内容 | ⏳ 待开发 |

## 核心系统列表

| 系统 | 策划案 | 实现状态 | 说明 |
|------|--------|----------|------|
| 角色系统 | [character-system.md](systems/character-system.md) | ⏳ 待开发 | 角色创建、属性、种族 |
| 修炼等级 | [cultivation-system.md](systems/cultivation-system.md) | ⏳ 待开发 | 境界、突破、寿命 |
| 家族系统 | [family-system.md](systems/family-system.md) | ⏳ 待开发 | 家族管理、职位、传承 |
| 宗门系统 | [sect-system.md](systems/sect-system.md) | ⏳ 待开发 | 入门、贡献、资源 |
| 国家系统 | [nation-system.md](systems/nation-system.md) | ⏳ 待开发 | 疆域、影响、冲突 |
| 轮回系统 | [reincarnation-system.md](systems/reincarnation-system.md) | ⏳ 待开发 | 转世、继承、加成 |
| 辅助玩法 | [auxiliary-skills.md](systems/auxiliary-skills.md) | ⏳ 待开发 | 10种修仙技艺 |
| 修炼流派 | [cultivation-paths.md](systems/cultivation-paths.md) | ⏳ 待开发 | 凡人/修仙流派 |
| 事件系统 | [event-system.md](systems/event-system.md) | ⏳ 待开发 | 动态世界事件 |
| 存档系统 | [save-system.md](systems/save-system.md) | ⏳ 待开发 | 保存、加载、轮回处理 |

## 文档更新规则

1. **实现前**: 在开始实现某个系统前，先完善该系统的策划案
2. **实现中**: 如果发现需要调整设计，同步更新策划案
3. **实现后**: 确保策划案与实际实现一致
4. **版本记录**: 每个策划案都应记录修改历史

## 相关文档

- [技术设计文档](../../.kiro/specs/cultivation-rpg/design.md)
- [需求文档](../../.kiro/specs/cultivation-rpg/requirements.md)
- [实现任务列表](../../.kiro/specs/cultivation-rpg/tasks.md)

## 联系方式

如有问题或建议，请联系项目负责人。

---
*最后更新: 2024年12月*
