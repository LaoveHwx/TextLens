# 论文 AIGC 率离线检测小程序

这是一个“静态网页 + 单机运行”的项目骨架。它的目标不是调用在线检测平台，而是在浏览器本地完成论文文本解析、特征提取、风险评分和报告生成。

## 结论

推荐做成静态网页/PWA，而不是传统桌面程序。

- 可以部署到 GitHub Pages，代码和模型文件都随网页一起发布。
- 检测过程不访问网络，论文内容不上传。
- 用户首次打开网页需要能访问 GitHub Pages；之后可通过浏览器缓存/PWA 离线使用。
- 也可以直接下载仓库，用本地静态服务打开。

## 可行性边界

AIGC 检测不能做到“绝对准确”。尤其在完全离线、没有大型服务器模型的条件下，结果应定义为“AI 生成风险/疑似比例”，不能承诺等同于学校或商业平台的官方查重结论。

可行路线：

- 第一阶段：基于文本统计特征做本地启发式评分，适合快速原型和展示报告结构。
- 第二阶段：收集样本，训练一个轻量分类器，导出为浏览器可运行的本地模型。
- 第三阶段：支持段落级标注、报告导出、模型版本管理和阈值校准。

## 当前骨架

```text
.
├── index.html
├── manifest.webmanifest
├── sw.js
├── assets/
│   └── samples/
├── docs/
│   ├── ARCHITECTURE.md
│   └── ROADMAP.md
├── src/
│   ├── core/
│   │   ├── detector.js
│   │   ├── document-parser.js
│   │   ├── feature-extractor.js
│   │   ├── pipeline.js
│   │   ├── preprocess.js
│   │   ├── report.js
│   │   └── text-utils.js
│   ├── models/
│   │   └── README.md
│   ├── ui/
│   │   ├── app.js
│   │   └── styles.css
│   └── workers/
│       └── analyze.worker.js
└── tests/
    └── README.md
```

## 本地试用

当前项目无依赖，直接打开 `index.html` 即可看到界面。后续如果加入 Service Worker、PDF/DOCX 解析或浏览器模型推理，建议用本地静态服务打开。

## 注意

当前 `src/core/detector.js` 只是架构占位的本地启发式评分器，用于验证数据流和报告结构，不代表真实可交付的 AIGC 检测能力。
