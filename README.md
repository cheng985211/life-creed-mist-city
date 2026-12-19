# 《人生信条：雾都回响》垂直切片 0.1

这是一个原创的蒸汽朋克宇宙恐怖肉鸽原型。

## 本版完成内容

- 烟潮码头单幕地图
- 三条人生信条：真相值得代价、人不该成为工具、秩序必须有人守护
- WASD 移动、鼠标射击、Space 冲刺
- 生命、蒸汽压力、理智、污染四条状态轴
- 随机敌人生成
- 一次异常事件：铁门后的第二个钟声
- 一个首领：雾潮看守
- 胜利与死亡后的城市记忆

## 运行

```bash
npm install
npm run dev
```

然后打开终端显示的本地地址。

## Sculta 资产管线

项目已经加入 tools/sculta/。它用 Sculta 的声明式脚本生成烟潮码头的 GLB、PNG 预览和 SVG 蓝图，作为后续 Godot 版本的环境资产来源：

    cd tools/sculta
    ./generate.ps1

Sculta 只在构建时运行，浏览器原型不会把它打进运行时包。上游项目使用 GPL-3.0-or-later，发布商业版本前需要重新检查许可边界；具体记录见 docs/SCULTA_PIPELINE.md 和 tools/sculta/NOTICE.md。

## GitHub Pages

仓库包含 .github/workflows/deploy-pages.yml。推送到 main 后会自动构建 dist/ 并部署到 GitHub Pages；Vite 使用相对资源路径，因此放在项目子路径下也能直接打开。

## 设计边界

本原型只抽取蒸汽机械、神秘学、认知污染和宇宙恐怖等通用母题，不使用其他作品的角色、神名、途径、序列或专有设定。

## 下一版

- 加入节点地图和安全屋
- 将事件标签写入存档
- 加入两种武器与三种遗物流派
- 把 Boss 的概念阶段和真名调查做成正式机制
- 加入第一幕的 10 个可回响事件
