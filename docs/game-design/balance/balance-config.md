# 数值平衡配置说明

## 概述

本文档说明游戏中各种数值的配置方式和平衡原则。所有数值都存储在JSON配置文件中，便于调整和平衡。

## 配置文件结构

```
config/
├── realms.json          # 境界配置
├── spiritual_roots.json # 灵根配置
├── talents.json         # 天赋配置
├── cultivation_paths.json # 修炼流派配置
├── auxiliary_skills.json  # 辅助技艺配置
├── events.json          # 事件配置
├── sects.json           # 宗门配置
├── nations.json         # 国家配置
├── families.json        # 家族配置
└── balance.json         # 全局平衡参数
```

## 境界配置 (realms.json)

```json
{
  "realms": [
    {
      "id": "mortal",
      "name": "凡人",
      "category": "mortal",
      "stage": null,
      "lifespanBase": 65,
      "lifespanVariance": 10,
      "requirements": null,
      "unlocks": []
    },
    {
      "id": "qi_refining_1",
      "name": "练气一层",
      "category": "qi_refining",
      "stage": "early",
      "level": 1,
      "lifespanBonus": 10,
      "requirements": {
        "previousRealm": "mortal",
        "spiritualRoot": true,
        "spiritualEnergy": 100
      },
      "unlocks": ["basic_techniques"]
    }
  ],
  "breakthroughConfig": {
    "baseSuccessRate": {
      "early": 0.3,
      "mid": 0.35,
      "late": 0.4,
      "perfect": 0.5
    },
    "failureConsequences": {
      "normal": { "probability": 0.7, "energyLoss": 0.3 },
      "injury": { "probability": 0.2, "recoveryTime": 30 },
      "deviation": { "probability": 0.08, "severity": "medium" },
      "realmDrop": { "probability": 0.02, "levels": 1 }
    }
  }
}
```

## 灵根配置 (spiritual_roots.json)

```json
{
  "types": [
    {
      "id": "fire",
      "name": "火灵根",
      "element": "fire",
      "affinities": ["alchemy", "attack"],
      "description": "亲和火属性，适合炼丹和攻击类功法"
    }
  ],
  "qualities": [
    {
      "id": "low",
      "name": "下品",
      "cultivationBonus": 0,
      "breakthroughBonus": 0,
      "probability": 0.4
    },
    {
      "id": "medium",
      "name": "中品",
      "cultivationBonus": 0.2,
      "breakthroughBonus": 0.05,
      "probability": 0.3
    },
    {
      "id": "high",
      "name": "上品",
      "cultivationBonus": 0.5,
      "breakthroughBonus": 0.1,
      "probability": 0.2
    },
    {
      "id": "supreme",
      "name": "极品",
      "cultivationBonus": 1.0,
      "breakthroughBonus": 0.15,
      "probability": 0.08
    },
    {
      "id": "heavenly",
      "name": "天品",
      "cultivationBonus": 2.0,
      "breakthroughBonus": 0.2,
      "probability": 0.02
    }
  ]
}
```

## 全局平衡参数 (balance.json)

```json
{
  "time": {
    "daysPerMonth": 30,
    "monthsPerYear": 12,
    "turnDurations": {
      "oneDay": 1,
      "oneWeek": 7,
      "oneMonth": 30,
      "threeMonths": 90,
      "oneYear": 360
    }
  },
  "cultivation": {
    "baseEfficiency": 1.0,
    "retreatBonus": 0.5,
    "enlightenmentChance": 0.01,
    "deviationChance": 0.005
  },
  "economy": {
    "baseIncome": 10,
    "tradeTaxRate": 0.1,
    "inflationRate": 0.01
  },
  "events": {
    "personalEventChance": 0.05,
    "familyEventChance": 0.03,
    "sectEventChance": 0.02,
    "nationEventChance": 0.01,
    "worldEventChance": 0.005,
    "luckInfluence": 0.5
  },
  "reincarnation": {
    "bonusPerRealm": {
      "soul_transformation": { "allStats": 0.05, "comprehension": 10 },
      "void_refining": { "allStats": 0.08, "comprehension": 15, "luck": 5 },
      "body_integration": { "allStats": 0.12, "comprehension": 20, "luck": 10 }
    },
    "maxCumulativeBonus": 1.0
  }
}
```

## 平衡原则

### 修炼进度

**目标**: 玩家应该能在合理时间内体验到进步感

| 境界 | 预期时间（游戏内年） | 预期时间（现实小时） |
|------|----------------------|----------------------|
| 凡人→练气 | 1-5年 | 0.5-1小时 |
| 练气1-10层 | 10-30年 | 2-5小时 |
| 练气→筑基 | 5-15年 | 1-3小时 |
| 筑基→结丹 | 20-50年 | 3-8小时 |
| 结丹→元婴 | 50-100年 | 5-15小时 |

### 资源平衡

**原则**:
- 资源获取和消耗应该平衡
- 不同获取方式应该有各自的优势
- 避免单一最优策略

**资源获取渠道**:
| 渠道 | 效率 | 风险 | 适合阶段 |
|------|------|------|----------|
| 日常修炼 | 低 | 无 | 全阶段 |
| 宗门任务 | 中 | 低 | 有宗门后 |
| 探索冒险 | 高 | 中 | 有实力后 |
| 辅助技艺 | 中 | 低 | 学习后 |
| 家族支持 | 中 | 无 | 有家族后 |

### 流派平衡

**原则**:
- 每个流派都应该有可行的发展路径
- 不同流派有不同的优势和劣势
- 避免某个流派明显优于其他

**平衡指标**:
- 修炼速度
- 战斗能力
- 资源获取
- 生存能力
- 社交能力

### 事件平衡

**原则**:
- 正面和负面事件应该平衡
- 气运应该影响事件概率但不决定一切
- 重大事件应该有应对方式

**事件概率调整**:
```
正面事件概率 = 基础概率 × (1 + 气运 × 0.01)
负面事件概率 = 基础概率 × (1 - 气运 × 0.005)
```

## 测试和调整

### 平衡测试方法

1. **模拟测试**: 运行大量自动游戏模拟
2. **数据分析**: 收集和分析游戏数据
3. **玩家反馈**: 收集玩家体验反馈
4. **A/B测试**: 对比不同配置的效果

### 调整流程

1. 识别问题（数据或反馈）
2. 分析原因
3. 提出调整方案
4. 修改配置文件
5. 测试验证
6. 发布更新

### 版本控制

- 配置文件应该版本控制
- 记录每次调整的原因和效果
- 保留历史版本以便回滚

## 配置文件加载

```typescript
class ConfigManager {
  private configs: Map<string, any> = new Map()
  
  async loadAll(): Promise<void> {
    const configFiles = [
      'realms', 'spiritual_roots', 'talents',
      'cultivation_paths', 'auxiliary_skills',
      'events', 'sects', 'nations', 'families', 'balance'
    ]
    
    for (const file of configFiles) {
      const data = await this.loadConfig(`config/${file}.json`)
      this.configs.set(file, data)
    }
  }
  
  get<T>(key: string): T {
    return this.configs.get(key) as T
  }
}
```

## 待细化内容

- [ ] 完整的境界数值配置
- [ ] 所有技艺的配方和数值
- [ ] 事件的完整配置
- [ ] 平衡测试的具体方案
- [ ] 数据分析工具的设计

---
*最后更新: 2024年12月*
*版本: 1.0*
*状态: 框架完成，待细化*
