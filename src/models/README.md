# 模型目录

这里用于放置离线检测模型和模型元数据。

建议结构：

```text
models/
├── heuristic/
│   └── thresholds.json
├── onnx/
│   ├── detector.onnx
│   └── tokenizer.json
└── MODEL_CARD.md
```

每个模型都应说明：

- 训练数据来源和范围
- 支持语言
- 适用论文类型
- 验证集指标
- 已知误判场景
- 文件体积和浏览器兼容性
