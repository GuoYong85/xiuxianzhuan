# 测试目录

本目录包含游戏的所有测试代码。

## 目录结构

- `unit/` - 单元测试
- `property/` - 属性测试（使用 fast-check）
- `integration/` - 集成测试

## 测试框架

- **单元测试**: Jest
- **属性测试**: fast-check

## 运行测试

```bash
# 运行所有测试
npm test

# 运行单元测试
npm run test:unit

# 运行属性测试
npm run test:property

# 运行特定测试文件
npm test -- --testPathPattern="TimeUtils"
```

## 属性测试说明

属性测试使用 fast-check 库，每个测试至少运行 100 次迭代。

测试命名格式：
- **Feature: {feature_name}, Property {number}: {property_text}**

示例：
```typescript
test('Feature: cultivation, Property 16: 突破成功率单调性', () => {
  fc.assert(
    fc.property(/* ... */),
    { numRuns: 100 }
  );
});
```
