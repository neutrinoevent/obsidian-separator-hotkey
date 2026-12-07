const { Plugin } = require("obsidian");

module.exports = class SeparatorHotkey extends Plugin {
  onload() {
    this.addCommand({
      id: "insert-spaced-separator",
      name: "Insert spaced separator",
      editorCallback: (editor) => {
        editor.replaceSelection("\n\n---\n\n");
      },
    });
  }
};
