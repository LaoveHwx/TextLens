(function attachApp(global) {
  const scanner = global.AIGCScanner;
  const fileInput = document.querySelector("#file-input");
  const textArea = document.querySelector("#paper-text");
  const analyzeButton = document.querySelector("#analyze-button");
  const clearButton = document.querySelector("#clear-button");
  const scoreValue = document.querySelector("#score-value");
  const scoreCaption = document.querySelector("#score-caption");
  const resultList = document.querySelector("#result-list");

  async function loadSelectedFile() {
    const file = fileInput.files?.[0];
    if (!file) return;
    const parsed = await scanner.documentParser.parseFile(file);
    textArea.value = parsed.text;
  }

  function renderReport(report) {
    scoreValue.textContent = report.scoreText;
    scoreCaption.textContent = `${report.caption} · ${report.disclaimer}`;
    resultList.replaceChildren();

    report.paragraphs.forEach((paragraph) => {
      const item = document.createElement("article");
      item.className = `result-item ${paragraph.label}`;

      const header = document.createElement("div");
      header.className = "result-header";
      header.innerHTML = `<strong>${paragraph.caption}</strong><span>${paragraph.scoreText}</span>`;

      const reasons = document.createElement("p");
      reasons.className = "reasons";
      reasons.textContent = paragraph.reasons.join("、");

      const excerpt = document.createElement("p");
      excerpt.className = "excerpt";
      excerpt.textContent = paragraph.content.slice(0, 220);

      item.append(header, reasons, excerpt);
      resultList.append(item);
    });
  }

  function renderError(error) {
    scoreValue.textContent = "--";
    scoreCaption.textContent = error.message;
    resultList.innerHTML = '<p class="empty-state">请调整输入后重新分析。</p>';
  }

  async function analyze() {
    analyzeButton.disabled = true;
    analyzeButton.textContent = "分析中";

    try {
      const report = await scanner.pipeline.analyzeText(textArea.value);
      renderReport(report);
    } catch (error) {
      renderError(error);
    } finally {
      analyzeButton.disabled = false;
      analyzeButton.textContent = "开始分析";
    }
  }

  function clear() {
    fileInput.value = "";
    textArea.value = "";
    scoreValue.textContent = "--";
    scoreCaption.textContent = "等待输入";
    resultList.innerHTML = '<p class="empty-state">分析后会在这里显示段落级风险和触发原因。</p>';
  }

  fileInput.addEventListener("change", () => {
    loadSelectedFile().catch(renderError);
  });
  analyzeButton.addEventListener("click", analyze);
  clearButton.addEventListener("click", clear);

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})(window);
