(function attachDocumentParser(global) {
  const namespace = (global.AIGCScanner = global.AIGCScanner || {});

  async function parseFile(file) {
    const extension = file.name.split(".").pop().toLowerCase();

    if (["txt", "md"].includes(extension) || file.type.startsWith("text/")) {
      return {
        name: file.name,
        type: "plain-text",
        text: await file.text()
      };
    }

    throw new Error("当前架构原型只支持 TXT/MD。PDF/DOCX 会在文档解析阶段扩展。");
  }

  function parseRawText(text, name = "pasted-text") {
    return {
      name,
      type: "plain-text",
      text
    };
  }

  namespace.documentParser = {
    parseFile,
    parseRawText
  };
})(window);
