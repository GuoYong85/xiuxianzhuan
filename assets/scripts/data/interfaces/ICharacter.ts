/**
 * 角色相关接口定义
 * 定义角色的基础数据结构
 */

/**
 * 种族枚举
 */
export enum Race {
    /** 人族 */
    Human = 'human',
    /** 妖族 */
    Demon = 'demon',
    /** 灵族 */
    Spirit = 'spirit',
}

/**
 * 性别枚举
 */
export enum Gender {
    Male = 'male',
    Female = 'female',
}

/**
 * 灵根类型枚举
 */
export enum SpiritualRootType {
    /** 无灵根（凡人） */
    None = 'none',
    /** 金 */
    Metal = 'metal',
    /** 木 */
    Wood = 'wood',
    /** 水 */
    Water = 'water',
    /** 火 */
    Fire = 'fire',
    /** 土 */
    Earth = 'earth',
    /** 风 */
    Wind = 'wind',
    /** 雷 */
    Thunder = 'thunder',
    /** 冰 */
    Ice = 'ice',
    /** 变异灵根 */
    Mutant = 'mutant',
}

/**
 * 灵根品质枚举
 */
export enum SpiritualRootQuality {
    /** 下品 */
    Low = 'low',
    /** 中品 */
    Medium = 'medium',
    /** 上品 */
    High = 'high',
    /** 极品 */
    Supreme = 'supreme',
    /** 天灵根 */
    Heavenly = 'heavenly',
}

/**
 * 灵根接口
 */
export interface ISpiritualRoot {
    /** 灵根类型列表（可能有多个） */
    types: SpiritualRootType[];
    /** 灵根品质 */
    quality: SpiritualRootQuality;
    /** 修炼效率加成（百分比） */
    cultivationBonus: number;
}

/**
 * 角色属性接口
 */
export interface IAttributes {
    /** 体质 - 影响生命值和抗性 */
    constitution: number;
    /** 悟性 - 影响修炼速度和技能领悟 */
    comprehension: number;
    /** 气运 - 影响事件触发和奇遇概率 */
    luck: number;
    /** 魅力 - 影响社交和招募 */
    charisma: number;
    /** 根骨 - 影响境界突破和潜力 */
    aptitude: number;
}

/**
 * 角色基础信息接口
 */
export interface ICharacterInfo {
    /** 唯一标识 */
    id: string;
    /** 姓名 */
    name: string;
    /** 种族 */
    race: Race;
    /** 性别 */
    gender: Gender;
    /** 年龄 */
    age: number;
    /** 寿命上限 */
    maxLifespan: number;
    /** 外貌描述 */
    appearance: string;
}

/**
 * 角色完整数据接口
 */
export interface ICharacter {
    /** 基础信息 */
    info: ICharacterInfo;
    /** 属性 */
    attributes: IAttributes;
    /** 灵根 */
    spiritualRoot: ISpiritualRoot;
    /** 当前境界ID */
    realmId: string;
    /** 当前境界进度（0-100） */
    realmProgress: number;
    /** 灵气值 */
    spiritualEnergy: number;
    /** 所属家族ID */
    familyId: string | null;
    /** 所属宗门ID */
    sectId: string | null;
    /** 所在国家ID */
    nationId: string;
    /** 创建时间（游戏内时间） */
    createdAt: IGameTime;
}

/**
 * 游戏时间接口
 */
export interface IGameTime {
    /** 年 */
    year: number;
    /** 月 (1-12) */
    month: number;
    /** 日 (1-30) */
    day: number;
}
