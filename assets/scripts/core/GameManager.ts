/**
 * 游戏管理器 - 核心单例类
 * 负责管理游戏的整体生命周期和各系统的协调
 */

import { _decorator, Component, director } from 'cc';

const { ccclass, property } = _decorator;

/**
 * 游戏状态枚举
 */
export enum GameState {
    /** 未初始化 */
    Uninitialized = 'uninitialized',
    /** 加载中 */
    Loading = 'loading',
    /** 主菜单 */
    MainMenu = 'main_menu',
    /** 角色创建 */
    CharacterCreation = 'character_creation',
    /** 游戏进行中 */
    Playing = 'playing',
    /** 暂停 */
    Paused = 'paused',
}

/**
 * 游戏管理器
 * 作为游戏的核心控制器，管理游戏状态和各系统的初始化
 */
@ccclass('GameManager')
export class GameManager extends Component {
    private static _instance: GameManager | null = null;

    /** 当前游戏状态 */
    private _gameState: GameState = GameState.Uninitialized;

    /** 获取单例实例 */
    public static get instance(): GameManager | null {
        return GameManager._instance;
    }

    /** 获取当前游戏状态 */
    public get gameState(): GameState {
        return this._gameState;
    }

    onLoad() {
        // 确保单例
        if (GameManager._instance !== null && GameManager._instance !== this) {
            this.destroy();
            return;
        }
        GameManager._instance = this;

        // 防止场景切换时销毁
        director.addPersistRootNode(this.node);

        // 初始化游戏
        this.initGame();
    }

    /**
     * 初始化游戏
     */
    private async initGame(): Promise<void> {
        this._gameState = GameState.Loading;
        console.log('[GameManager] 游戏初始化开始...');

        try {
            // TODO: 初始化各个系统
            // await this.initSystems();

            // TODO: 加载配置数据
            // await this.loadConfigs();

            // TODO: 检查存档
            // await this.checkSaveData();

            this._gameState = GameState.MainMenu;
            console.log('[GameManager] 游戏初始化完成');
        } catch (error) {
            console.error('[GameManager] 游戏初始化失败:', error);
        }
    }

    /**
     * 切换游戏状态
     */
    public changeState(newState: GameState): void {
        const oldState = this._gameState;
        this._gameState = newState;
        console.log(`[GameManager] 状态切换: ${oldState} -> ${newState}`);
    }

    /**
     * 开始新游戏
     */
    public startNewGame(): void {
        this.changeState(GameState.CharacterCreation);
        // TODO: 跳转到角色创建场景
    }

    /**
     * 继续游戏
     */
    public continueGame(): void {
        this.changeState(GameState.Playing);
        // TODO: 加载存档并跳转到游戏场景
    }

    /**
     * 暂停游戏
     */
    public pauseGame(): void {
        if (this._gameState === GameState.Playing) {
            this.changeState(GameState.Paused);
        }
    }

    /**
     * 恢复游戏
     */
    public resumeGame(): void {
        if (this._gameState === GameState.Paused) {
            this.changeState(GameState.Playing);
        }
    }

    onDestroy() {
        if (GameManager._instance === this) {
            GameManager._instance = null;
        }
    }
}
