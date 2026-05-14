(function attachTextUtils(global) {
  const namespace = (global.AIGCScanner = global.AIGCScanner || {});

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function mean(values) {
    if (!values.length) return 0;
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  }

  function standardDeviation(values) {
    if (values.length < 2) return 0;
    const avg = mean(values);
    const variance = mean(values.map((value) => (value - avg) ** 2));
    return Math.sqrt(variance);
  }

  function splitSentences(text) {
    return text
      .split(/(?<=[。！？!?；;])\s*|\n+/u)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function tokenize(text) {
    const words = text.match(/[A-Za-z]+(?:'[A-Za-z]+)?|\d+(?:\.\d+)?|[\u4e00-\u9fa5]/gu);
    return words || [];
  }

  namespace.textUtils = {
    clamp,
    mean,
    standardDeviation,
    splitSentences,
    tokenize
  };
})(window);
