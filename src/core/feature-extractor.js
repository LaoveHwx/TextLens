(function attachFeatureExtractor(global) {
  const namespace = (global.AIGCScanner = global.AIGCScanner || {});
  const { mean, standardDeviation, splitSentences, tokenize, clamp } = namespace.textUtils;

  function repeatedNgramRatio(tokens, size) {
    if (tokens.length < size * 2) return 0;

    const counts = new Map();
    for (let index = 0; index <= tokens.length - size; index += 1) {
      const key = tokens.slice(index, index + size).join("");
      counts.set(key, (counts.get(key) || 0) + 1);
    }

    const repeated = Array.from(counts.values()).filter((count) => count > 1).length;
    return repeated / counts.size;
  }

  function extractParagraphFeatures(paragraph) {
    const sentences = splitSentences(paragraph.content);
    const sentenceLengths = sentences.map((sentence) => tokenize(sentence).length).filter(Boolean);
    const tokens = tokenize(paragraph.content);
    const uniqueTokenCount = new Set(tokens.map((token) => token.toLowerCase())).size;
    const averageSentenceLength = mean(sentenceLengths);
    const sentenceLengthDeviation = standardDeviation(sentenceLengths);
    const variation = averageSentenceLength ? sentenceLengthDeviation / averageSentenceLength : 0;

    return {
      paragraphId: paragraph.id,
      tokenCount: tokens.length,
      sentenceCount: sentences.length,
      averageSentenceLength,
      sentenceLengthVariation: variation,
      lexicalDiversity: tokens.length ? uniqueTokenCount / tokens.length : 0,
      repeatedTrigramRatio: repeatedNgramRatio(tokens, 3),
      lengthRegularity: clamp(1 - variation, 0, 1)
    };
  }

  function extractDocumentFeatures(paragraphs) {
    const paragraphFeatures = paragraphs.map(extractParagraphFeatures);
    const paragraphLengths = paragraphFeatures.map((feature) => feature.tokenCount);
    const avgParagraphLength = mean(paragraphLengths);
    const paragraphVariation = avgParagraphLength
      ? standardDeviation(paragraphLengths) / avgParagraphLength
      : 0;

    return {
      paragraphFeatures,
      documentFeatures: {
        paragraphCount: paragraphs.length,
        totalTokenCount: paragraphLengths.reduce((sum, value) => sum + value, 0),
        paragraphLengthVariation: paragraphVariation
      }
    };
  }

  namespace.featureExtractor = {
    extractDocumentFeatures,
    extractParagraphFeatures
  };
})(window);
