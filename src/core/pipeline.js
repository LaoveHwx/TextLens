(function attachPipeline(global) {
  const namespace = (global.AIGCScanner = global.AIGCScanner || {});

  async function analyzeText(text) {
    const document = namespace.documentParser.parseRawText(text);
    return analyzeDocument(document);
  }

  async function analyzeFile(file) {
    const document = await namespace.documentParser.parseFile(file);
    return analyzeDocument(document);
  }

  async function analyzeDocument(document) {
    const processed = namespace.preprocess.preprocess(document);
    if (!processed.paragraphs.length) {
      throw new Error("可分析正文过短，请粘贴更完整的论文段落。");
    }

    const features = namespace.featureExtractor.extractDocumentFeatures(processed.paragraphs);
    const detection = namespace.detector.detect(features);
    return namespace.report.buildReport(processed, detection);
  }

  namespace.pipeline = {
    analyzeText,
    analyzeFile,
    analyzeDocument
  };
})(window);
