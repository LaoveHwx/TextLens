(function attachReport(global) {
  const namespace = (global.AIGCScanner = global.AIGCScanner || {});

  function toPercent(value) {
    return `${Math.round(value * 100)}%`;
  }

  function riskCaption(score) {
    if (score >= 0.68) return "高风险";
    if (score >= 0.42) return "中等风险";
    return "低风险";
  }

  function buildReport(document, detection) {
    const paragraphById = new Map(document.paragraphs.map((paragraph) => [paragraph.id, paragraph]));

    return {
      title: document.name,
      score: detection.documentScore,
      scoreText: toPercent(detection.documentScore),
      caption: riskCaption(detection.documentScore),
      disclaimer: detection.disclaimer,
      paragraphs: detection.paragraphScores.map((score) => ({
        ...score,
        scoreText: toPercent(score.score),
        caption: riskCaption(score.score),
        content: paragraphById.get(score.paragraphId)?.content || ""
      }))
    };
  }

  namespace.report = {
    buildReport,
    riskCaption,
    toPercent
  };
})(window);
