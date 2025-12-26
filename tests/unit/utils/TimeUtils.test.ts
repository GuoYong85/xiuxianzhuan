/**
 * TimeUtils 单元测试
 */

import {
    createGameTime,
    gameTimeToDays,
    daysToGameTime,
    addDays,
    addMonths,
    addYears,
    daysBetween,
    compareGameTime,
    formatGameTime,
    DAYS_PER_MONTH,
    DAYS_PER_YEAR,
} from '../../../assets/scripts/utils/TimeUtils';

describe('TimeUtils', () => {
    describe('createGameTime', () => {
        test('should create game time with default values', () => {
            const time = createGameTime(1);
            expect(time).toEqual({ year: 1, month: 1, day: 1 });
        });

        test('should create game time with specified values', () => {
            const time = createGameTime(100, 6, 15);
            expect(time).toEqual({ year: 100, month: 6, day: 15 });
        });
    });

    describe('gameTimeToDays', () => {
        test('should convert first day to 1', () => {
            const time = createGameTime(1, 1, 1);
            expect(gameTimeToDays(time)).toBe(1);
        });

        test('should convert end of first month correctly', () => {
            const time = createGameTime(1, 1, 30);
            expect(gameTimeToDays(time)).toBe(30);
        });

        test('should convert second month correctly', () => {
            const time = createGameTime(1, 2, 1);
            expect(gameTimeToDays(time)).toBe(31);
        });

        test('should convert second year correctly', () => {
            const time = createGameTime(2, 1, 1);
            expect(gameTimeToDays(time)).toBe(DAYS_PER_YEAR + 1);
        });
    });

    describe('daysToGameTime', () => {
        test('should convert 1 to first day', () => {
            const time = daysToGameTime(1);
            expect(time).toEqual({ year: 1, month: 1, day: 1 });
        });

        test('should convert 30 to end of first month', () => {
            const time = daysToGameTime(30);
            expect(time).toEqual({ year: 1, month: 1, day: 30 });
        });

        test('should convert 31 to second month', () => {
            const time = daysToGameTime(31);
            expect(time).toEqual({ year: 1, month: 2, day: 1 });
        });

        test('should convert year boundary correctly', () => {
            const time = daysToGameTime(DAYS_PER_YEAR + 1);
            expect(time).toEqual({ year: 2, month: 1, day: 1 });
        });
    });

    describe('addDays', () => {
        test('should add days within same month', () => {
            const time = createGameTime(1, 1, 1);
            const result = addDays(time, 10);
            expect(result).toEqual({ year: 1, month: 1, day: 11 });
        });

        test('should add days across month boundary', () => {
            const time = createGameTime(1, 1, 25);
            const result = addDays(time, 10);
            expect(result).toEqual({ year: 1, month: 2, day: 5 });
        });

        test('should add days across year boundary', () => {
            const time = createGameTime(1, 12, 25);
            const result = addDays(time, 10);
            expect(result).toEqual({ year: 2, month: 1, day: 5 });
        });
    });

    describe('addMonths', () => {
        test('should add months correctly', () => {
            const time = createGameTime(1, 1, 15);
            const result = addMonths(time, 3);
            expect(result).toEqual({ year: 1, month: 4, day: 15 });
        });

        test('should add months across year boundary', () => {
            const time = createGameTime(1, 10, 15);
            const result = addMonths(time, 5);
            expect(result).toEqual({ year: 2, month: 3, day: 15 });
        });
    });

    describe('addYears', () => {
        test('should add years correctly', () => {
            const time = createGameTime(1, 6, 15);
            const result = addYears(time, 10);
            expect(result).toEqual({ year: 11, month: 6, day: 15 });
        });
    });

    describe('daysBetween', () => {
        test('should calculate days between same day as 0', () => {
            const time = createGameTime(1, 1, 1);
            expect(daysBetween(time, time)).toBe(0);
        });

        test('should calculate positive difference', () => {
            const time1 = createGameTime(1, 1, 1);
            const time2 = createGameTime(1, 1, 11);
            expect(daysBetween(time1, time2)).toBe(10);
        });

        test('should calculate negative difference', () => {
            const time1 = createGameTime(1, 1, 11);
            const time2 = createGameTime(1, 1, 1);
            expect(daysBetween(time1, time2)).toBe(-10);
        });
    });

    describe('compareGameTime', () => {
        test('should return 0 for equal times', () => {
            const time1 = createGameTime(1, 1, 1);
            const time2 = createGameTime(1, 1, 1);
            expect(compareGameTime(time1, time2)).toBe(0);
        });

        test('should return -1 when first is earlier', () => {
            const time1 = createGameTime(1, 1, 1);
            const time2 = createGameTime(1, 1, 2);
            expect(compareGameTime(time1, time2)).toBe(-1);
        });

        test('should return 1 when first is later', () => {
            const time1 = createGameTime(1, 1, 2);
            const time2 = createGameTime(1, 1, 1);
            expect(compareGameTime(time1, time2)).toBe(1);
        });
    });

    describe('formatGameTime', () => {
        test('should format time correctly', () => {
            const time = createGameTime(100, 6, 15);
            expect(formatGameTime(time)).toBe('100年6月15日');
        });
    });
});
