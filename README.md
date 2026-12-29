<img src="docs/icon.png" width="72" alt="GlintLingo">

# GlintLingo | Windows OCR Screen Translator for Games

**[Download for Windows](https://github.com/odinrazdva/glintlingo-screen-translator/releases/latest)** · [Русский](README.ru.md) · [Build from source](#build-from-source)

Hover over a word in a game, subtitle or desktop app and press **Alt + Q**. GlintLingo uses Windows OCR to read the text near the pointer. It translates a standalone word or the sentence containing it, highlights the matching phrase and shows a dictionary entry in the same overlay.

## GTA San Andreas: “Ah shit, here we go again.”

<a href="https://odinrazdva.github.io/glintlingo-screen-translator/#art"><img src="docs/san-andreas.png" width="680" alt="CJ in the alley in GTA San Andreas. Click to try the interactive subtitle demo."></a>

**[Try the interactive demo](https://odinrazdva.github.io/glintlingo-screen-translator/#art)** · [Frame source](https://imgflip.com/memetemplate/184259525/GTA-San-Andreas-Ah-shit-here-we-go-again)

Hover over **again** in the subtitles to see how it fits into the Russian translation. Then move to **here** to see the whole expression.

> Ah shit, here we go **again**.<br>
> Вот чёрт, **опять** всё сначала.

**again** means *снова* or *ещё раз*. The web demo uses prepared examples. In the Windows app, point at a word and press **Alt + Q** to translate with your chosen model.

<details>
<summary>See the Windows dictionary overlay</summary>

![English game dialogue translated into Russian with a definition of train](docs/preview.png)

</details>

## How to translate game dialogue on Windows

GlintLingo runs in the system tray. Use it with games, visual novels, subtitles or text that cannot be selected. The interface is currently in Russian.

1. Download **GlintLingo.exe** from [Releases](https://github.com/odinrazdva/glintlingo-screen-translator/releases/latest) and run it. No installer is required. Tested on 64-bit Windows 11 with .NET Framework 4.8 and Windows OCR.
2. Choose the source language (Язык оригинала) and target (Язык перевода). The first list comes from Windows OCR. There are 20 target choices.
3. Open Подключение and choose a provider (Сервис), model (Модель) and API key (Ключ API). For local models start the server first and enter the exact model ID.
4. Click Сохранить и свернуть to save and minimize. Double-click the tray icon to reopen settings.

| Shortcut | Action |
| --- | --- |
| Alt + Q | Look up the word and translate its sentence |
| Alt + Shift + Q | Alternative if Alt + Q is taken |
| Alt + Shift + A | Drag to translate a region once |

<details>
<summary>Settings and provider screenshots</summary>

<img src="docs/settings.png" width="46%" alt="Source language, target language and shortcuts"> <img src="docs/connection.png" width="46%" alt="Provider, model and API key fields">

</details>

## Which translation providers work?

| Provider | What to enter |
| --- | --- |
| OpenRouter | OpenRouter key and model ID. The default is DeepSeek Flash. |
| DeepSeek or OpenAI | API key for that service and a chat model ID |
| Ollama or LM Studio | Name of a model running on the local server |
| Custom server | OpenAI-compatible base URL, model ID and key if required |

The OpenRouter profile was tested with DeepSeek. The other presets are available but have not been verified against live providers.

## Can I translate offline?

Yes, if you run a local model and keep requests on your machine. Ollama and LM Studio use localhost ports 11434 and 1234. For other OpenAI-compatible servers, enter the base URL including any version path such as /v1. The app appends /chat/completions. Use HTTPS for remote servers.

OCR runs locally on hotkey press. Recognized text and the translation prompt go to the selected endpoint. Screenshots stay on the PC. Avoid invoking the hotkey over secrets or private data. Cloud requests may cost money. Windows DPAPI protects saved settings under %LOCALAPPDATA%\GlintLingo for the current user. Never upload that folder.

## Build from source

Install the Windows 10 or 11 SDK and .NET Framework 4.8 on 64-bit Windows. From the repository root in PowerShell run

```powershell
.\build.ps1
```

The script compiles GlintLingo.exe with the .NET Framework C# compiler and Windows.winmd. No API key is needed to build.

## Troubleshooting

Use borderless windowed mode if a game blocks overlays. OCR can miss decorative fonts, vertical writing or low-contrast subtitles. Sentence boundaries are estimated from punctuation and line positions. Model support for languages and dictionary formatting varies. If a shortcut is taken, close the conflicting utility or use the alternate shortcut.

## Report a problem

[Open an issue](https://github.com/odinrazdva/glintlingo-screen-translator/issues/new) with your Windows version, source language, model and a short reproducible example. Remove keys and personal information from screenshots.
