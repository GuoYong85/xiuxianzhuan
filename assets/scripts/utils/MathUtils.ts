/**
 * 数学工具函数
 */

/**
 * 生成指定范围内的随机整数（包含边界）
 * @param min 最小值
 * @param max 最大值
 * @returns 随机整数
 */
export function randomInt(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 生成指定范围内的随机浮点数
 * @param min 最小值
 * @param max 最大值
 * @returns 随机浮点数
 */
export function randomFloat(min: number, max: number): number {
    return Math.random() * (max - min) + min;
}

/**
 * 根据概率判断是否成功
 * @param rate 成功率（0-100）
 * @returns 是否成功
 */
export function checkProbability(rate: number): boolean {
    return Math.random() * 100 < rate;
}

/**
 * 从数组中随机选择一个元素
 * @param array 数组
 * @returns 随机元素
 */
export function randomChoice<T>(array: T[]): T {
    if (array.length === 0) {
        throw new Error('Cannot choose from empty array');
    }
    return array[Math.floor(Math.random() * array.length)];
}

/**
 * 根据权重随机选择
 * @param items 选项数组
 * @param weights 权重数组（与选项一一对应）
 * @returns 选中的元素
 */
export function weightedRandomChoice<T>(items: T[], weights: number[]): T {
    if (items.length !== weights.length) {
        throw new Error('Items and weights must have same length');
    }
    if (items.length === 0) {
        throw new Error('Cannot choose from empty array');
    }

    const totalWeight = weights.reduce((sum, w) => sum + w, 0);
    let random = Math.random() * totalWeight;

    for (let i = 0; i < items.length; i++) {
        random -= weights[i];
        if (random <= 0) {
            return items[i];
        }
    }

    return items[items.length - 1];
}

/**
 * 限制数值在指定范围内
 * @param value 数值
 * @param min 最小值
 * @param max 最大值
 * @returns 限制后的数值
 */
export function clamp(value: number, min: number, max: number): number {
    return Math.max(min, Math.min(max, value));
}

/**
 * 线性插值
 * @param start 起始值
 * @param end 结束值
 * @param t 插值因子（0-1）
 * @returns 插值结果
 */
export function lerp(start: number, end: number, t: number): number {
    return start + (end - start) * clamp(t, 0, 1);
}

/**
 * 生成唯一ID
 * @returns 唯一ID字符串
 */
export function generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}
