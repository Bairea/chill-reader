# Chill Reader (隐蔽阅读器)

**Chill Reader** 是一款专为 VSCode 设计的隐蔽小说阅读器。它将小说内容伪装成代码注释，让你在编码的同时享受阅读，完美平衡工作与放松。

## ✨ 核心功能

- 🛡️ **极度隐蔽**：内容以代码注释形式出现在行末，支持自定义颜色与透明度，完美融入各类主题。
- ⌨️ **快捷控制**：支持下一页、上一页、一键隐藏（老板键），操作行云流水。
- 📖 **智能进度**：自动记住每本书的阅读位置，下次启动直接续读。
- 🔍 **高效导航**：支持关键词全文搜索及精确页码跳转。
- 🌐 **悬浮翻译**：鼠标悬停在单词或小说行上，即刻显示中文翻译（内置稳定接口）。
- 📝 **格式支持**：全面支持 `.txt` 与 `.epub` 格式。

## 📦 安装

项目已包含编译产物（`out/`）与依赖（`node_modules/`），无需额外准备即可运行。两种安装方式任选其一：

### 方式一：临时调试运行（最简单）

1. 用 VSCode 打开本项目文件夹。
2. 按 `F5`，选择 **Run Extension**。
3. VSCode 会新开一个 `[Extension Development Host]` 窗口，插件仅在该窗口生效，关闭即失效。

### 方式二：打包为 .vsix 长期安装（推荐）

在项目目录执行：

```powershell
npm install -g @vscode/vsce
vsce package
```

会生成 `chill-reader-<version>.vsix`，然后任选一种方式安装：

- 命令行：`code --install-extension chill-reader-1.0.0.vsix`
- 界面：扩展面板右上角 `...` → `Install from VSIX...` → 选择该文件

安装完成后执行 `Developer: Reload Window` 生效。

> 注：`vsce package` 若提示 repository 字段警告，忽略或选择 Continue 即可，不影响安装。

## 🚀 快速开始

1. **先打开一个代码文件**作为页面承载（小说内容渲染在当前编辑器行尾注释上，空窗口或无编辑器时不会有显示效果）。
2. **选择书籍**：按 `Ctrl+Shift+P` / `Cmd+Shift+P` 打开命令面板，运行 `Chill Reader: Open New Book` 选择本地 `.txt` / `.epub` 文件。
3. **启动阅读**：运行 `Chill Reader: Continue / Start Reading`，自动从上次进度续读。
4. **导航与隐藏**：
   - `Chill Reader: Next Page` / `Previous Page`
   - `Chill Reader: Boss Key (Hide)` 一键清空所有阅读痕迹。
   - `Chill Reader: Search` 关键词搜索。

## ⚙️ 个性化配置

在 VSCode 设置中搜索 `Chill Reader` 即可调整：

- `chill-reader.charsPerLine`：每行显示字符数，默认 `50`。
- `chill-reader.linesPerPage`：同时显示的行数，默认 `1`。
- `chill-reader.displayMode`：显示模式，`overlay`（默认）整行覆盖隐藏原代码，从行首显示小说；`append` 在行尾代码后追加显示。
- `chill-reader.customColor`：自定义文本颜色（如 `#6A9955`）；留空则使用主题的 CodeLens 颜色。
- `chill-reader.opacity`：文本透明度，默认 `0.5`。
- `chill-reader.cleanText`：自动清洗冗余换行符，默认 `false`。
- `chill-reader.baiduAppId` / `chill-reader.baiduAppKey`：百度翻译 App ID 与 Key，用于悬浮翻译功能；不填则该功能不可用。

> 另：`Chill Reader: Jump to Page` 命令可精确跳转到指定页码。

## ⌨️ 推荐快捷键

建议在 `keybindings.json` 中绑定以下快捷键以达到最佳体验。
打开方式：`Ctrl+K Ctrl+S` 打开快捷键设置 → 右上角「打开键盘快捷方式 (JSON)」。

```json
{
  "key": "alt+n",
  "command": "chill-reader.nextPage",
  "when": "editorTextFocus"
},
{
  "key": "alt+p",
  "command": "chill-reader.prevPage",
  "when": "editorTextFocus"
},
{
  "key": "alt+q",
  "command": "chill-reader.bossKey",
  "when": "editorTextFocus"
}
```

## 📜 免责声明

本插件仅供学习与交流使用，请合理安排阅读时间，避免影响正常工作。因使用本插件导致的相关后果由用户自行承担。
