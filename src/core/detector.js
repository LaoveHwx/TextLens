(function attachDetector(global) {
  const namespace = (global.AIGCScanner = global.AIGCScanner || {});
  const { clamp } = namespace.textUtils;

  function scoreParagraph(feature) {
    const regularitySignal = feature.lengthRegularity * 0.38;
    const lowDiversitySignal = clamp(1 - feature.lexicalDiversity * 2.2, 0, 1) * 0.28;
    const repetitionSignal = clamp(feature.repeatedTrigramRatio * 3, 0, 1) * 0.22;
    const sentenceDensitySignal = clamp(feature.sentenceCount / 8, 0, 1) * 0.12;
    const score = clamp(regularitySignal + lowDiversitySignal + repetitionSignal + sentenceDensitySignal, 0, 1);

    const reasons = [];
    if (feature.lengthRegularity > 0.72) reasons.push("句长波动偏低");
    if (feature.lexicalDiversity < 0.36) reasons.push("词汇/字形多样性偏低");
    if (feature.repeatedTrigramRatio > 0.08) reasons.push("重复片段偏多");
    if (!reasons.length) reasons.push("未触发明显高风险特征");

    return {
      paragraphId: feature.paragraphId,
      score,
      label: score >= 0.68 ? "high" : score >= 0.42 ? "medium" : "low",
      reasons
    };
  }

  function detect(features) {
    const paragraphScores = features.paragraphFeatures.map(scoreParagraph);
    const weightedTotal = paragraphScores.reduce((sum, item, index) => {
      const weight = Math.max(features.paragraphFeatures[index].tokenCount, 1);
      return sum + item.score * weight;
    }, 0);
    const totalWeight = features.paragraphFeatures.reduce((sum, item) => sum + Math.max(item.tokenCount, 1), 0);
    const documentScore = totalWeight ? weightedTotal / totalWeight : 0;

    return {
      model: "heuristic-architecture-placeholder-v0",
      disclaimer: "当前评分器用于架构验证，不代表正式 AIGC 检测结论。",
      documentScore,
      paragraphScores
    };
  }

  namespace.detector = {
    detect
  };
})(window);
