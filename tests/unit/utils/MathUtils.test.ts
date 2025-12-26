/**
 * MathUtils 单元测试
 */

import {
    randomInt,
    randomFloat,
    checkProbability,
    randomChoice,
    weightedRandomChoice,
    clamp,
    lerp,
    generateId,
} from '../../../assets/scripts/utils/MathUtils';

describe('MathUtils', () => {
    describe('randomInt', () => {
        test('should return value within range', () => {
            for (let i = 0; i < 100; i++) {
                const result = randomInt(1, 10);
                expect(result).toBeGreaterThanOrEqual(1);
                expect(result).toBeLessThanOrEqual(10);
                expect(Number.isInteger(result)).toBe(true);
            }
        });

        test('should return same value when min equals max', () => {
            expect(randomInt(5, 5)).toBe(5);
        });
    });

    describe('randomFloat', () => {
        test('should return value within range', () => {
            for (let i = 0; i < 100; i++) {
                const result = randomFloat(0, 1);
                expect(result).toBeGreaterThanOrEqual(0);
                expect(result).toBeLessThan(1);
            }
        });
    });

    describe('checkProbability', () => {
        test('should always return true for 100%', () => {
            for (let i = 0; i < 100; i++) {
                expect(checkProbability(100)).toBe(true);
            }
        });

        test('should always return false for 0%', () => {
            for (let i = 0; i < 100; i++) {
                expect(checkProbability(0)).toBe(false);
            }
        });
    });

    describe('randomChoice', () => {
        test('should return element from array', () => {
            const array = [1, 2, 3, 4, 5];
            for (let i = 0; i < 100; i++) {
                const result = randomChoice(array);
                expect(array).toContain(result);
            }
        });

        test('should throw for empty array', () => {
            expect(() => randomChoice([])).toThrow();
        });
    });

    describe('weightedRandomChoice', () => {
        test('should return element from array', () => {
            const items = ['a', 'b', 'c'];
            const weights = [1, 1, 1];
            for (let i = 0; i < 100; i++) {
                const result = weightedRandomChoice(items, weights);
                expect(items).toContain(result);
            }
        });

        test('should favor higher weights', () => {
            const items = ['rare', 'common'];
            const weights = [1, 99];
            let commonCount = 0;
            for (let i = 0; i < 1000; i++) {
                if (weightedRandomChoice(items, weights) === 'common') {
                    commonCount++;
                }
            }
            // 应该大部分是 common
            expect(commonCount).toBeGreaterThan(900);
        });

        test('should throw for mismatched lengths', () => {
            expect(() => weightedRandomChoice([1, 2], [1])).toThrow();
        });

        test('should throw for empty array', () => {
            expect(() => weightedRandomChoice([], [])).toThrow();
        });
    });

    describe('clamp', () => {
        test('should return value when within range', () => {
            expect(clamp(5, 0, 10)).toBe(5);
        });

        test('should return min when value is below', () => {
            expect(clamp(-5, 0, 10)).toBe(0);
        });

        test('should return max when value is above', () => {
            expect(clamp(15, 0, 10)).toBe(10);
        });
    });

    describe('lerp', () => {
        test('should return start when t is 0', () => {
            expect(lerp(0, 100, 0)).toBe(0);
        });

        test('should return end when t is 1', () => {
            expect(lerp(0, 100, 1)).toBe(100);
        });

        test('should return midpoint when t is 0.5', () => {
            expect(lerp(0, 100, 0.5)).toBe(50);
        });

        test('should clamp t to [0, 1]', () => {
            expect(lerp(0, 100, -1)).toBe(0);
            expect(lerp(0, 100, 2)).toBe(100);
        });
    });

    describe('generateId', () => {
        test('should generate unique ids', () => {
            const ids = new Set<string>();
            for (let i = 0; i < 1000; i++) {
                ids.add(generateId());
            }
            expect(ids.size).toBe(1000);
        });

        test('should generate non-empty string', () => {
            const id = generateId();
            expect(typeof id).toBe('string');
            expect(id.length).toBeGreaterThan(0);
        });
    });
});
