/**
 * 配置加载器
 * 负责加载和管理游戏配置数据
 */

import { resources, JsonAsset } from 'cc';

/**
 * 配置加载状态
 */
export enum ConfigLoadState {
    NotLoaded = 'not_loaded',
    Loading = 'loading',
    Loaded = 'loaded',
    Error = 'error',
}

/**
 * 配置加载器类
 */
export class ConfigLoader {
    private static _instance: ConfigLoader | null = null;

    /** 配置缓存 */
    private _configCache: Map<string, any> = new Map();

    /** 加载状态 */
    private _loadState: ConfigLoadState = ConfigLoadState.NotLoaded;

    /** 获取单例实例 */
    public static get instance(): ConfigLoader {
        if (!ConfigLoader._instance) {
            ConfigLoader._instance = new ConfigLoader();
        }
        return ConfigLoader._instance;
    }

    /** 获取加载状态 */
    public get loadState(): ConfigLoadState {
        return this._loadState;
    }

    /**
     * 加载单个配置文件
     * @param path 配置文件路径（相对于 resources/configs/）
     * @returns 配置数据
     */
    public async loadConfig<T>(path: string): Promise<T> {
        // 检查缓存
        if (this._configCache.has(path)) {
            return this._configCache.get(path) as T;
        }

        return new Promise((resolve, reject) => {
            const fullPath = `configs/${path}`;
            resources.load(fullPath, JsonAsset, (err, asset) => {
                if (err) {
                    console.error(`[ConfigLoader] 加载配置失败: ${fullPath}`, err);
                    reject(err);
                    return;
                }

                const data = asset.json as T;
                this._configCache.set(path, data);
                console.log(`[ConfigLoader] 配置加载成功: ${fullPath}`);
                resolve(data);
            });
        });
    }

    /**
     * 加载所有核心配置
     */
    public async loadAllConfigs(): Promise<void> {
        this._loadState = ConfigLoadState.Loading;
        console.log('[ConfigLoader] 开始加载所有配置...');

        try {
            // 配置文件列表
            const configFiles = [
                'realms',           // 境界配置
                'spiritual_roots',  // 灵根配置
                'talents',          // 天赋配置
                // TODO: 后续添加更多配置
                // 'cultivation_paths',
                // 'auxiliary_skills',
                // 'events',
                // 'sects',
                // 'nations',
            ];

            // 并行加载所有配置
            await Promise.all(
                configFiles.map(file => this.loadConfig(file).catch(err => {
                    console.warn(`[ConfigLoader] 配置 ${file} 加载失败，使用默认值`);
                    return null;
                }))
            );

            this._loadState = ConfigLoadState.Loaded;
            console.log('[ConfigLoader] 所有配置加载完成');
        } catch (error) {
            this._loadState = ConfigLoadState.Error;
            console.error('[ConfigLoader] 配置加载出错:', error);
            throw error;
        }
    }

    /**
     * 获取已加载的配置
     * @param path 配置路径
     * @returns 配置数据或 undefined
     */
    public getConfig<T>(path: string): T | undefined {
        return this._configCache.get(path) as T | undefined;
    }

    /**
     * 清除配置缓存
     */
    public clearCache(): void {
        this._configCache.clear();
        this._loadState = ConfigLoadState.NotLoaded;
    }
}
