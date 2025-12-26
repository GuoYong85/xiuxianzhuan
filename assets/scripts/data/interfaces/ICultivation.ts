/**
 * 修炼等级相关接口定义
 * 定义境界体系的数据结构
 */

/**
 * 境界大类枚举
 */
export enum RealmCategory {
    /** 凡人 */
    Mortal = 'mortal',
    /** 修士 */
    Cultivator = 'cultivator',
    /** 仙人 */
    Immortal = 'immortal',
}

/**
 * 境界阶段枚举（筑基及以上使用）
 */
export enum RealmStage {
    /** 初期 */
    Early = 'early',
    /** 中期 */
    Middle = 'middle',
    /** 后期 */
    Late = 'late',
    /** 大圆满 */
    Peak = 'peak',
}

/**
 * 境界配置接口
 */
export interface IRealmConfig {
    /** 境界唯一ID */
    id: string;
    /** 境界名称 */
    name: string;
    /** 境界大类 */
    category: RealmCategory;
    /** 境界等级（用于排序和比较） */
    level: number;
    /** 是否有阶段划分 */
    hasStages: boolean;
    /** 基础寿命增加 */
    baseLifespanBonus: number;
    /** 每阶段/每层寿命增加（练气期为每层，其他为每阶段） */
    stageLifespanBonus: number;
    /** 突破所需灵气 */
    breakthroughEnergy: number;
    /** 基础突破成功率（百分比） */
    baseBreakthroughRate: number;
    /** 描述 */
    description: string;
}

/**
 * 角色当前境界状态接口
 */
export interface IRealmState {
    /** 境界配置ID */
    realmId: string;
    /** 当前阶段（练气期为层数1-10，其他为阶段） */
    stage: number | RealmStage;
    /** 当前进度（0-100） */
    progress: number;
    /** 累计修炼时间（天） */
    totalCultivationDays: number;
}

/**
 * 突破结果接口
 */
export interface IBreakthroughResult {
    /** 是否成功 */
    success: boolean;
    /** 新境界ID（成功时） */
    newRealmId?: string;
    /** 新阶段（成功时） */
    newStage?: number | RealmStage;
    /** 寿命变化 */
    lifespanChange: number;
    /** 消息 */
    message: string;
}

/**
 * 突破条件检查结果接口
 */
export interface IBreakthroughCheck {
    /** 是否可以尝试突破 */
    canBreakthrough: boolean;
    /** 不能突破的原因（如果有） */
    reason?: string;
    /** 当前成功率 */
    successRate: number;
    /** 所需灵气 */
    requiredEnergy: number;
    /** 当前灵气 */
    currentEnergy: number;
}
