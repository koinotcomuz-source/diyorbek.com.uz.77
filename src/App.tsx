import React, { useEffect, useRef, useState } from 'react';
import { AIAssistantPanel } from './components/AIAssistantPanel';
import { ApiConnectorPanel } from './components/ApiConnectorPanel';
import { CommandVault } from './components/CommandVault';
import { HeroShowcase } from './components/HeroShowcase';
import { TermuxKaliTerminal } from './components/TermuxKaliTerminal';
import { ThreeViewport } from './components/ThreeViewport';
import { TopBar } from './components/TopBar';
import { WCodeIDE } from './components/WCodeIDE';
import { UI_TEXT } from './data/i18n';
import { buildStarterProject, ProjectPreset } from './data/starterProjects';
import {
  AIMode,
  ApiConnectorKey,
  ChatMessage,
  Lang,
  Scene3DConfig,
  ShellPersona,
  TerminalLine,
  WorkspaceFile,
  WorkspaceSection,
} from './types';
import { executeTerminalCommand } from './utils/terminalEngine';

export default function App() {
  const [lang, setLang] = useState<Lang>('uz');
  const [codeLang, setCodeLang] = useState<Lang>('uz');
  const [preset, setPreset] = useState<ProjectPreset>('3d-web');
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('ide');

  const [apiKeys, setApiKeys] = useState<ApiConnectorKey[]>([
    {
      id: 'default-studio-key',
      key: 'wk_live_studio_9f4a2c8e1b7d',
      label: 'W.Code Studio Primary Project Key',
      scope: 'read:data,write:project,ai:proxy',
      createdAt: new Date().toISOString(),
    },
  ]);
  const [activeApiKey, setActiveApiKey] = useState<string>('wk_live_studio_9f4a2c8e1b7d');

  const [files, setFiles] = useState<WorkspaceFile[]>(() =>
    buildStarterProject('uz', '3d-web', 'wk_live_studio_9f4a2c8e1b7d')
  );
  const [activeFileName, setActiveFileName] = useState<string>('index.html');

  const [scene3D, setScene3D] = useState<Scene3DConfig>({
    preset: 'quantum-core',
    accentHex: '#06B6D4',
    wireframe: false,
    explode: 0,
    rotationSpeed: 0.5,
    finish: 'obsidian',
  });

  const [persona, setPersona] = useState<ShellPersona>('termux');
  const [terminalLines, setTerminalLines] = useState<TerminalLine[]>([
    {
      id: 'boot-1',
      type: 'info',
      text: 'W.Code Termux / Kali / Uzbek Pro Shell ready. Type "yordam", "помощь", or "help".',
    },
  ]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [vaultSearch, setVaultSearch] = useState<string>('');

  const [aiMode, setAiMode] = useState<AIMode>('architect');
  const [aiLoading, setAiLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-ai',
      role: 'assistant',
      mode: 'architect',
      text:
        'Salom! Men W.Code Studio AI Arxitektorman. Uch tilda (O‘zbek, Rus, Ingliz) 3D web saytlar yarataman, Python va backend kodlarni yozaman, Terminal va W.Code ni o‘rgataman hamda API kalitlarni avtomatik ulab beraman.',
      suggestedCommands: ['yordam', 'neofetch', 'python3 my.py'],
    },
  ]);

  const workspaceAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    fetch('/api/sandbox/keys')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.keys?.length) {
          setApiKeys(data.keys);
          setActiveApiKey(data.keys[0].key);
        }
      })
      .catch(() => {
        // Keep seeded key if offline
      });
  }, []);

  const t = UI_TEXT[lang];

  const handleLanguageChange = (nextLang: Lang) => {
    setLang(nextLang);
    setCodeLang(nextLang);
    setFiles(buildStarterProject(nextLang, preset, activeApiKey));
    setActiveFileName(preset === 'backend-py' ? 'my.py' : preset === 'uzbek-cli' ? 'uzbek_kod.py' : 'index.html');
  };

  const handlePresetChange = (nextPreset: ProjectPreset) => {
    setPreset(nextPreset);
    const nextFiles = buildStarterProject(codeLang, nextPreset, activeApiKey);
    setFiles(nextFiles);
    setActiveFileName(nextFiles[0].name);
  };

  const handleUpdateFile = (name: string, content: string) => {
    setFiles((prev) => prev.map((f) => (f.name === name ? { ...f, content } : f)));
  };

  const handleCreateFile = (name: string) => {
    if (files.some((f) => f.name === name)) {
      setActiveFileName(name);
      return;
    }
    const ext = name.split('.').pop()?.toLowerCase();
    const language: WorkspaceFile['language'] =
      ext === 'py'
        ? 'python'
        : ext === 'html'
        ? 'html'
        : ext === 'css'
        ? 'css'
        : ext === 'js'
        ? 'javascript'
        : ext === 'md'
        ? 'markdown'
        : ext === 'json'
        ? 'json'
        : 'text';
    setFiles((prev) => [...prev, { name, language, content: '' }]);
    setActiveFileName(name);
  };

  const handleDeleteFile = (name: string) => {
    setFiles((prev) => {
      const next = prev.filter((f) => f.name !== name);
      if (activeFileName === name && next.length > 0) {
        setActiveFileName(next[0].name);
      }
      return next;
    });
  };

  const handleRunTerminal = (rawCmd: string) => {
    const promptStr =
      persona === 'kali'
        ? 'root@wcode-kali:~/workspace#'
        : persona === 'uzbshell'
        ? 'dasturchi@uzb-shell:~/loyiha$'
        : 'u0_a102@termux:~/wcode$';

    const result = executeTerminalCommand({
      rawCmd,
      lang,
      persona,
      files,
      activeApiKey,
    });

    setCommandHistory((prev) => [...prev.slice(-40), rawCmd]);

    if (result.clear) {
      setTerminalLines([]);
      return;
    }

    if (result.createFile) {
      setFiles((prev) => [...prev, result.createFile!]);
      setActiveFileName(result.createFile.name);
    }

    if (result.deleteFileName) {
      handleDeleteFile(result.deleteFileName);
    }

    if (result.openFileName) {
      setActiveFileName(result.openFileName);
      setActiveSection('ide');
    }

    if (result.openVaultQuery) {
      setVaultSearch(result.openVaultQuery);
    }

    const newLines: TerminalLine[] = [
      { id: crypto.randomUUID(), type: 'input', text: rawCmd, prompt: promptStr },
      ...result.lines.map((l) => ({ ...l, id: crypto.randomUUID() })),
    ];
    setTerminalLines((prev) => [...prev, ...newLines]);
  };

  const handleInject3DToWCode = (html: string, js: string) => {
    setFiles((prev) =>
      prev.map((f) => {
        if (f.name === 'index.html') return { ...f, content: html };
        if (f.name === 'index.js') return { ...f, content: js };
        return f;
      })
    );
    setActiveFileName('index.html');
  };

  const handleInsertIntoWCode = (snippet: string) => {
    setFiles((prev) =>
      prev.map((f) =>
        f.name === activeFileName
          ? { ...f, content: f.content ? `${f.content}\n\n${snippet}` : snippet }
          : f
      )
    );
    setActiveSection('ide');
  };

  const handleGenerateKey = async (label: string) => {
    const res = await fetch('/api/sandbox/create-key', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ label }),
    });
    const data = await res.json();
    if (data?.keyRecord) {
      setApiKeys((prev) => [data.keyRecord, ...prev]);
      setActiveApiKey(data.keyRecord.key);
    }
  };

  const handleAutoConnectToWCode = (key: string) => {
    setFiles((prev) => {
      const updated = prev.map((f) => {
        if (f.name === '.env') {
          return {
            ...f,
            content: `# Auto-wired by W.Code API Connector\nWCODE_API_KEY=${key}\nWCODE_ENDPOINT=/api/sandbox/demo-data\nWCODE_AI_PROXY=/api/sandbox/ai-proxy\nAPP_LANG=${lang}\n`,
          };
        }
        if (f.name === 'index.js') {
          const replaced = f.content.includes('WCODE_API_KEY')
            ? f.content.replace(/const WCODE_API_KEY = ".*?";/, `const WCODE_API_KEY = "${key}";`)
            : `const WCODE_API_KEY = "${key}";\n` + f.content;
          return { ...f, content: replaced };
        }
        if (f.name === 'my.py') {
          const replaced = f.content.includes('WCODE_API_KEY')
            ? f.content.replace(/WCODE_API_KEY = os\.getenv\("WCODE_API_KEY", ".*?"\)/, `WCODE_API_KEY = os.getenv("WCODE_API_KEY", "${key}")`)
            : `import os\nWCODE_API_KEY = os.getenv("WCODE_API_KEY", "${key}")\n` + f.content;
          return { ...f, content: replaced };
        }
        return f;
      });
      return updated;
    });
  };

  const handleBuildProjectWithAI = async (prompt: string, include3D: boolean) => {
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      mode: 'architect',
      text: prompt,
    };
    setMessages((prev) => [...prev, userMsg]);
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/generate-project', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          lang,
          include3D,
          projectKey: activeApiKey,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI generation failed');

      const generatedFiles: WorkspaceFile[] = Array.isArray(data.files) ? data.files : [];
      const assistantMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        mode: 'architect',
        text: data.explanation || 'Project ready!',
        suggestedFiles: generatedFiles,
        suggestedCommands: Array.isArray(data.terminalCommands) ? data.terminalCommands : [],
        scene3D: data.scene3D,
      };
      setMessages((prev) => [...prev, assistantMsg]);

      if (generatedFiles.length > 0) {
        setFiles(generatedFiles);
        setActiveFileName(generatedFiles[0].name);
      }
      if (data.scene3D) {
        setScene3D((prev) => ({
          ...prev,
          preset: data.scene3D.preset || prev.preset,
          accentHex: data.scene3D.accentHex || prev.accentHex,
          wireframe: typeof data.scene3D.wireframe === 'boolean' ? data.scene3D.wireframe : prev.wireframe,
        }));
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Request failed';
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          mode: 'architect',
          text: `Error: ${message}`,
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleSendAIChat = async (prompt: string, mode: AIMode) => {
    const activeFile = files.find((f) => f.name === activeFileName);
    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      mode,
      text: prompt,
    };
    setMessages((prev) => [...prev, userMsg]);
    setAiMode(mode);
    setAiLoading(true);

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: prompt,
          mode,
          lang,
          activeFile: activeFile?.name,
          activeCode: activeFile?.content,
          terminalHistory: commandHistory.slice(-6),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI chat failed');

      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          mode,
          text: data.reply || '',
        },
      ]);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Request failed';
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          mode,
          text: `Error: ${message}`,
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const handleApplySuggestedFiles = (nextFiles: WorkspaceFile[], nextScene?: Partial<Scene3DConfig>) => {
    setFiles(nextFiles);
    if (nextFiles.length > 0) setActiveFileName(nextFiles[0].name);
    if (nextScene) {
      setScene3D((prev) => ({ ...prev, ...nextScene }));
    }
    setActiveSection('ide');
  };

  const scrollToWorkspace = (section: WorkspaceSection) => {
    setActiveSection(section);
    workspaceAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#0B0F17] text-slate-100">
      <TopBar
        lang={lang}
        activeSection={activeSection}
        onSelectSection={scrollToWorkspace}
        onOpenAIBuilder={() => {
          setAiMode('architect');
          scrollToWorkspace('ide');
        }}
      />

      <HeroShowcase
        lang={lang}
        onNavigate={scrollToWorkspace}
        onTriggerAI={() => {
          setAiMode('architect');
          scrollToWorkspace('ide');
        }}
      />

      {/* Workspace Control Toolbar (Trilingual Switcher + Project Presets + Mobile Nav) */}
      <div ref={workspaceAnchorRef} className="border-b border-slate-800/80 bg-[#0D131F]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          {/* Trilingual Language Switcher */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-400">{t.toolbar.languageLabel}:</span>
            <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#090D16] p-1">
              {(
                [
                  { id: 'uz', label: 'O‘zbek' },
                  { id: 'ru', label: 'Русский' },
                  { id: 'en', label: 'English' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLanguageChange(item.id)}
                  className={`rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    lang === item.id
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Section Switcher */}
          <div className="flex flex-wrap items-center gap-1 md:hidden">
            {(['ide', 'studio3d', 'terminal', 'vault', 'api'] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setActiveSection(sec)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap ${
                  activeSection === sec ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {t.nav[sec]}
              </button>
            ))}
          </div>

          {/* Starter Code Preset Selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-400">{t.toolbar.presetLabel}:</span>
            <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#090D16] p-1">
              {(
                [
                  { id: '3d-web', label: t.toolbar.preset3D },
                  { id: 'backend-py', label: t.toolbar.presetBackend },
                  { id: 'uzbek-cli', label: t.toolbar.presetUzbek },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handlePresetChange(p.id)}
                  className={`rounded-md px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                    preset === p.id
                      ? 'bg-slate-800 text-cyan-300'
                      : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Unified Studio Viewport */}
      <main className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 space-y-6">
        {activeSection === 'ide' && (
          <>
            <WCodeIDE
              lang={lang}
              files={files}
              activeFileName={activeFileName}
              onSelectFile={setActiveFileName}
              onUpdateFile={handleUpdateFile}
              onCreateFile={handleCreateFile}
              onDeleteFile={handleDeleteFile}
              onExplainFileWithAI={(file) => {
                const promptText =
                  lang === 'uz'
                    ? `${file.name} faylini qatorma-qator tushuntirib ber va yaxshilash yo‘llarini ko‘rsat.`
                    : lang === 'ru'
                    ? `Объясни файл ${file.name} построчно и предложи улучшения.`
                    : `Explain ${file.name} line by line and suggest improvements.`;
                handleSendAIChat(promptText, 'explain-code');
              }}
              onRunInTerminal={handleRunTerminal}
              scene3D={scene3D}
              onChangeScene3D={setScene3D}
              onInject3DToWCode={handleInject3DToWCode}
            />

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <TermuxKaliTerminal
                  lang={lang}
                  persona={persona}
                  onChangePersona={setPersona}
                  files={files}
                  lines={terminalLines}
                  commandHistory={commandHistory}
                  onExecuteCommand={handleRunTerminal}
                  onClear={() => setTerminalLines([])}
                  onTeachTerminal={() => {
                    const q =
                      lang === 'uz'
                        ? 'Termux va Kali Linux terminalini boshidan professional darajagacha o‘rgat.'
                        : lang === 'ru'
                        ? 'Обучи терминалу Termux и Kali Linux от базы до профи.'
                        : 'Teach me Termux and Kali Linux terminal commands from beginner to pro.';
                    handleSendAIChat(q, 'tutor-terminal');
                  }}
                />
              </div>
              <div className="lg:col-span-5">
                <AIAssistantPanel
                  lang={lang}
                  messages={messages}
                  activeMode={aiMode}
                  onChangeMode={setAiMode}
                  loading={aiLoading}
                  onSendChat={handleSendAIChat}
                  onBuildProject={handleBuildProjectWithAI}
                  onApplyFiles={handleApplySuggestedFiles}
                  onRunCommand={handleRunTerminal}
                />
              </div>
            </div>
          </>
        )}

        {activeSection === 'studio3d' && (
          <div className="space-y-6">
            <ThreeViewport
              lang={lang}
              config={scene3D}
              onChangeConfig={setScene3D}
              onInject3DToWCode={(html, js) => {
                handleInject3DToWCode(html, js);
                setActiveSection('ide');
              }}
            />
            <AIAssistantPanel
              lang={lang}
              messages={messages}
              activeMode={aiMode}
              onChangeMode={setAiMode}
              loading={aiLoading}
              onSendChat={handleSendAIChat}
              onBuildProject={handleBuildProjectWithAI}
              onApplyFiles={handleApplySuggestedFiles}
              onRunCommand={handleRunTerminal}
            />
          </div>
        )}

        {activeSection === 'terminal' && (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <TermuxKaliTerminal
                lang={lang}
                persona={persona}
                onChangePersona={setPersona}
                files={files}
                lines={terminalLines}
                commandHistory={commandHistory}
                onExecuteCommand={handleRunTerminal}
                onClear={() => setTerminalLines([])}
                onTeachTerminal={() => {
                  const q =
                    lang === 'uz'
                      ? 'Termux va Kali Linux terminalini boshidan professional darajagacha o‘rgat.'
                      : lang === 'ru'
                      ? 'Обучи терминалу Termux и Kali Linux от базы до профи.'
                      : 'Teach me Termux and Kali Linux terminal commands from beginner to pro.';
                  handleSendAIChat(q, 'tutor-terminal');
                }}
              />
            </div>
            <div className="lg:col-span-4">
              <AIAssistantPanel
                lang={lang}
                messages={messages}
                activeMode={aiMode}
                onChangeMode={setAiMode}
                loading={aiLoading}
                onSendChat={handleSendAIChat}
                onBuildProject={handleBuildProjectWithAI}
                onApplyFiles={handleApplySuggestedFiles}
                onRunCommand={handleRunTerminal}
              />
            </div>
          </div>
        )}

        {activeSection === 'vault' && (
          <CommandVault
            lang={lang}
            initialSearch={vaultSearch}
            onRunInTerminal={(cmd) => {
              handleRunTerminal(cmd);
              setActiveSection('terminal');
            }}
            onInsertIntoWCode={handleInsertIntoWCode}
          />
        )}

        {activeSection === 'api' && (
          <ApiConnectorPanel
            lang={lang}
            keys={apiKeys}
            activeKey={activeApiKey}
            onSelectActiveKey={setActiveApiKey}
            onGenerateKey={handleGenerateKey}
            onAutoConnectToWCode={handleAutoConnectToWCode}
          />
        )}

        {/* Always-accessible quick 1,096+ Vault & API tabs when in IDE */}
        {activeSection === 'ide' && (
          <div className="space-y-6 pt-2">
            <ApiConnectorPanel
              lang={lang}
              keys={apiKeys}
              activeKey={activeApiKey}
              onSelectActiveKey={setActiveApiKey}
              onGenerateKey={handleGenerateKey}
              onAutoConnectToWCode={handleAutoConnectToWCode}
            />
            <CommandVault
              lang={lang}
              initialSearch={vaultSearch}
              onRunInTerminal={handleRunTerminal}
              onInsertIntoWCode={handleInsertIntoWCode}
            />
          </div>
        )}
      </main>

      <footer className="border-t border-slate-800/80 bg-[#090D16] py-5">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:px-6">
          <span>W.Code AI Terminal Studio · UZ · RU · EN</span>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToWorkspace('ide')}
              className="hover:text-slate-300"
            >
              {t.nav.ide}
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace('studio3d')}
              className="hover:text-slate-300"
            >
              {t.nav.studio3d}
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace('terminal')}
              className="hover:text-slate-300"
            >
              {t.nav.terminal}
            </button>
            <button
              type="button"
              onClick={() => scrollToWorkspace('vault')}
              className="hover:text-slate-300"
            >
              {t.nav.vault}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
