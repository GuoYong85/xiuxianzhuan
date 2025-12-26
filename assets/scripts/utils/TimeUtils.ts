/**
 * 时间工具函数
 */

import { IGameTime } from '../data/interfaces/ICharacter';

/** 每月天数 */
export const DAYS_PER_MONTH = 30;

/** 每年月数 */
export const MONTHS_PER_YEAR = 12;

/** 每年天数 */
export const DAYS_PER_YEAR = DAYS_PER_MONTH * MONTHS_PER_YEAR;

/**
 * 创建游戏时间对象
 * @param year 年
 * @param month 月
 * @param day 日
 * @returns 游戏时间对象
 */
export function createGameTime(year: number, month: number = 1, day: number = 1): IGameTime {
    return { year, month, day };
}

/**
 * 将游戏时间转换为总天数
 * @param time 游戏时间
 * @returns 总天数
 */
export function gameTimeToDays(time: IGameTime): number {
    return (time.year - 1) * DAYS_PER_YEAR + (time.month - 1) * DAYS_PER_MONTH + time.day;
}

/**
 * 将总天数转换为游戏时间
 * @param totalDays 总天数
 * @returns 游戏时间
 */
export function daysToGameTime(totalDays: number): IGameTime {
    const year = Math.floor((totalDays - 1) / DAYS_PER_YEAR) + 1;
    const remainingDays = (totalDays - 1) % DAYS_PER_YEAR;
    const month = Math.floor(remainingDays / DAYS_PER_MONTH) + 1;
    const day = (remainingDays % DAYS_PER_MONTH) + 1;

    return { year, month, day };
}

/**
 * 增加天数到游戏时间
 * @param time 原始时间
 * @param days 增加的天数
 * @returns 新的游戏时间
 */
export function addDays(time: IGameTime, days: number): IGameTime {
    const totalDays = gameTimeToDays(time) + days;
    return daysToGameTime(totalDays);
}

/**
 * 增加月数到游戏时间
 * @param time 原始时间
 * @param months 增加的月数
 * @returns 新的游戏时间
 */
export function addMonths(time: IGameTime, months: number): IGameTime {
    return addDays(time, months * DAYS_PER_MONTH);
}

/**
 * 增加年数到游戏时间
 * @param time 原始时间
 * @param years 增加的年数
 * @returns 新的游戏时间
 */
export function addYears(time: IGameTime, years: number): IGameTime {
    return addDays(time, years * DAYS_PER_YEAR);
}

/**
 * 计算两个时间之间的天数差
 * @param time1 时间1
 * @param time2 时间2
 * @returns 天数差（time2 - time1）
 */
export function daysBetween(time1: IGameTime, time2: IGameTime): number {
    return gameTimeToDays(time2) - gameTimeToDays(time1);
}

/**
 * 比较两个游戏时间
 * @param time1 时间1
 * @param time2 时间2
 * @returns -1: time1 < time2, 0: 相等, 1: time1 > time2
 */
export function compareGameTime(time1: IGameTime, time2: IGameTime): number {
    const days1 = gameTimeToDays(time1);
    const days2 = gameTimeToDays(time2);

    if (days1 < days2) return -1;
    if (days1 > days2) return 1;
    return 0;
}

/**
 * 格式化游戏时间为字符串
 * @param time 游戏时间
 * @returns 格式化字符串
 */
export function formatGameTime(time: IGameTime): string {
    return `${time.year}年${time.month}月${time.day}日`;
}

/**
 * 克隆游戏时间对象
 * @param time 原始时间
 * @returns 克隆的时间对象
 */
export function cloneGameTime(time: IGameTime): IGameTime {
    return { ...time };
}
