# 地道生活 - UniApp 项目

这是一个基于 UniApp 框架开发的移动端应用项目，主要用于展示和管理订单、客户服务、商品管理等功能。

## 项目技术栈

- **框架**: UniApp
- **语言**: Vue 2
- **UI 组件**: uView UI
- **状态管理**: Vuex
- **构建工具**: Vite

## 项目结构

```
src/
├── api/           # API 请求封装
├── components/     # 公共组件
├── directive/      # 自定义指令
├── pages/          # 页面组件
├── plugins/        # 插件配置
├── static/         # 静态资源
├── store/          # Vuex 状态管理
├── uni_modules/    # UniApp 模块
├── utils/          # 工具函数
├── App.vue         # 应用入口组件
├── main.js         # 应用入口文件
├── manifest.json   # 应用配置
└── pages.json      # 页面路由配置
```

## 功能模块

- **订单管理**: 订单处理、配送、中转等功能
- **客户服务**: 客户信息管理、服务记录
- **商品管理**: 商品列表、规格管理、库存管理
- **工作台**: 经营数据展示
- **个人中心**: 用户信息、分销、佣金管理

## 运行方式

### 开发环境

1. 安装 **HBuilderX** (推荐)
2. 在 HBuilderX 中打开项目
3. 点击运行 -> 运行到浏览器 / 运行到小程序模拟器

### 命令行方式

```bash
# 安装依赖
npm install

# H5 开发
npm run dev:h5

# H5 构建
npm run build:h5

# 微信小程序开发
npm run dev:mp-weixin

# 微信小程序构建
npm run build:mp-weixin
```

## 注意事项

- 项目需要在 HBuilderX 中打开以获得最佳开发体验
- 部分功能依赖后端 API 服务
- 微信小程序需要配置小程序 AppID

## License

MIT License