(function attachPreprocess(global) {
  const namespace = (global.AIGCScanner = global.AIGCScanner || {});

  function normalizeText(text) {
    return text
      .replace(/\r\n?/g, "\n")
      .replace(/[ \t]+/g, " ")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function splitParagraphs(text) {
    return normalizeText(text)
      .split(/\n\s*\n/g)
      .map((content, index) => ({
        id: `p-${index + 1}`,
        index,
        content: content.trim()
      }))
      .filter((paragraph) => paragraph.content.length >= 20);
  }

  function preprocess(document) {
    const normalized = normalizeText(document.text);

    return {
      ...document,
      text: normalized,
      paragraphs: splitParagraphs(normalized)
    };
  }

  namespace.preprocess = {
    normalizeText,
    splitParagraphs,
    preprocess
  };
})(window);
