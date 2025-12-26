/**
 * Cocos Creator API Mock
 * 用于在 Node.js 环境中运行测试
 */

// 装饰器 mock
export const _decorator = {
    ccclass: (name?: string) => (target: any) => target,
    property: (options?: any) => (target: any, propertyKey: string) => {},
};

// Component mock
export class Component {
    node: any = {
        name: 'MockNode',
    };

    onLoad() {}
    start() {}
    update(dt: number) {}
    onDestroy() {}
}

// Node mock
export class Node {
    name: string = 'Node';
    children: Node[] = [];
    parent: Node | null = null;

    addChild(node: Node) {
        this.children.push(node);
        node.parent = this;
    }

    removeChild(node: Node) {
        const index = this.children.indexOf(node);
        if (index >= 0) {
            this.children.splice(index, 1);
            node.parent = null;
        }
    }

    destroy() {
        if (this.parent) {
            this.parent.removeChild(this);
        }
    }
}

// Director mock
export const director = {
    _persistRootNodes: new Map<string, Node>(),

    addPersistRootNode(node: Node) {
        this._persistRootNodes.set(node.name, node);
    },

    removePersistRootNode(node: Node) {
        this._persistRootNodes.delete(node.name);
    },

    loadScene(sceneName: string, callback?: () => void) {
        if (callback) callback();
    },
};

// Resources mock
export const resources = {
    load<T>(path: string, type: any, callback: (err: Error | null, asset: T) => void) {
        // 模拟异步加载
        setTimeout(() => {
            callback(null, { json: {} } as any);
        }, 0);
    },
};

// JsonAsset mock
export class JsonAsset {
    json: any = {};
}

// 其他常用类型
export class Vec2 {
    x: number;
    y: number;

    constructor(x: number = 0, y: number = 0) {
        this.x = x;
        this.y = y;
    }
}

export class Vec3 {
    x: number;
    y: number;
    z: number;

    constructor(x: number = 0, y: number = 0, z: number = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}

export class Color {
    r: number;
    g: number;
    b: number;
    a: number;

    constructor(r: number = 255, g: number = 255, b: number = 255, a: number = 255) {
        this.r = r;
        this.g = g;
        this.b = b;
        this.a = a;
    }
}

// 导出默认对象
export default {
    _decorator,
    Component,
    Node,
    director,
    resources,
    JsonAsset,
    Vec2,
    Vec3,
    Color,
};
