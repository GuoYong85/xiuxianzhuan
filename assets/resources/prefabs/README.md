# 预制体目录

本目录包含游戏的所有预制体（Prefab）文件。

## 目录结构

- `ui/` - UI 预制体
- `effects/` - 特效预制体

## UI 预制体

### 通用组件
- `CommonButton.prefab` - 通用按钮
- `CommonPanel.prefab` - 通用面板
- `CommonDialog.prefab` - 通用对话框
- `CommonToast.prefab` - 通用提示

### 角色相关
- `CharacterInfoPanel.prefab` - 角色信息面板
- `AttributeItem.prefab` - 属性显示项

### 家族相关
- `FamilyPanel.prefab` - 家族面板
- `FamilyMemberItem.prefab` - 家族成员项

### 宗门相关
- `SectPanel.prefab` - 宗门面板
- `SectTaskItem.prefab` - 宗门任务项

### 事件相关
- `EventNotification.prefab` - 事件通知
- `EventDetailPanel.prefab` - 事件详情面板

## 创建说明

预制体需要通过 Cocos Creator 编辑器创建：

1. 在场景中创建节点结构
2. 添加必要的组件和脚本
3. 拖拽到 resources/prefabs 目录创建预制体
