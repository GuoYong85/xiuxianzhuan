# 脚本目录结构

本目录包含游戏的所有 TypeScript 脚本代码。

## 目录说明

- `core/` - 核心系统（时间、存档、事件管理等）
- `data/` - 数据模型和接口定义
- `systems/` - 游戏系统实现
  - `character/` - 角色系统
  - `cultivation/` - 修炼等级系统
  - `family/` - 家族系统
  - `sect/` - 宗门系统
  - `nation/` - 国家系统
  - `reincarnation/` - 轮回系统
  - `auxiliary/` - 辅助玩法系统
  - `path/` - 修炼流派系统
  - `event/` - 事件系统
- `ui/` - UI 组件和界面
- `utils/` - 工具函数
- `config/` - 配置加载器

## 命名规范

- 文件名使用 PascalCase（如 `CharacterSystem.ts`）
- 接口以 `I` 开头（如 `ICharacter`）
- 枚举使用 PascalCase（如 `CultivationRealm`）
- 常量使用 UPPER_SNAKE_CASE（如 `MAX_LIFESPAN`）
