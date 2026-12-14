import { COMMAND_LIBRARY } from '../data/commandLibrary';
import { Lang, ShellPersona, TerminalLine, WorkspaceFile } from '../types';

export interface TerminalExecContext {
  rawCmd: string;
  lang: Lang;
  persona: ShellPersona;
  files: WorkspaceFile[];
  activeApiKey: string;
}

export interface TerminalExecResult {
  lines: Omit<TerminalLine, 'id'>[];
  clear?: boolean;
  createFile?: WorkspaceFile;
  deleteFileName?: string;
  openFileName?: string;
  openVaultQuery?: string;
}

export function executeTerminalCommand(ctx: TerminalExecContext): TerminalExecResult {
  const { rawCmd, lang, persona, files, activeApiKey } = ctx;
  const trimmed = rawCmd.trim();
  if (!trimmed) return { lines: [] };

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);

  // Clear aliases
  if (cmd === 'clear' || cmd === 'tozala' || cmd === 'очистить' || cmd === 'cls') {
    return { lines: [], clear: true };
  }

  // Help aliases
  if (cmd === 'help' || cmd === 'yordam' || cmd === 'помощь') {
    const helpText =
      lang === 'uz'
        ? [
            'W.Code Termux / Kali / O‘zbek Terminal Yordami:',
            '  ls / royxat          - Loyiha fayllari ro‘yxati',
            '  cat / och <fayl>     - Fayl kodini o‘qish',
            '  touch / yarat <fayl> - W.Code da yangi fayl yaratish',
            '  nano / edit <fayl>   - Faylni W.Code muharririda ochish',
            '  rm <fayl>            - Faylni o‘chirish',
            '  python3 / ishga-tushir my.py - Python backendni ishga tushirish',
            '  node index.js        - Node.js skriptni tekshirish',
            '  neofetch / tizim     - Tizim ma’lumoti',
            '  ip / tarmoq          - Tarmoq interfeyslari',
            '  nmap -sV localhost   - Portlar va servislarni tekshirish (Kali)',
            '  pkg update           - Termux paketlarini yangilash',
            '  kod-qidir <so‘z>     - 1,096+ kodlar bazasidan qidirish',
            '  tozala / clear       - Ekranni tozalash',
          ].join('\n')
        : lang === 'ru'
        ? [
            'Справка Терминала W.Code Termux / Kali / Uzb:',
            '  ls / список          - Список файлов проекта',
            '  cat / och <файл>     - Прочитать содержимое файла',
            '  touch / создать <ф>  - Создать новый файл в W.Code',
            '  nano / edit <файл>   - Открыть файл в редакторе W.Code',
            '  rm <файл>            - Удалить файл',
            '  python3 my.py        - Запустить Python скрипт',
            '  node index.js        - Проверить Node.js скрипт',
            '  neofetch / система   - Информация о системе',
            '  ip / tarmoq          - Сетевые интерфейсы',
            '  nmap -sV localhost   - Сканирование портов (Kali)',
            '  pkg update           - Обновить пакеты Termux',
            '  kod-qidir <слово>    - Поиск по базе 1,096+ команд',
            '  очистить / clear     - Очистить экран',
          ].join('\n')
        : [
            'W.Code Termux / Kali / Uzbek Terminal Help:',
            '  ls / royxat          - List workspace files',
            '  cat / och <file>     - Print file contents',
            '  touch / yarat <file> - Create a new file in W.Code',
            '  nano / edit <file>   - Open file in W.Code editor',
            '  rm <file>            - Delete file',
            '  python3 my.py        - Execute Python backend script',
            '  node index.js        - Check Node.js script',
            '  neofetch / tizim     - Display system summary',
            '  ip / tarmoq          - Network interfaces & IP',
            '  nmap -sV localhost   - Audit open local ports (Kali)',
            '  pkg update           - Update Termux packages',
            '  kod-qidir <query>    - Search 1,096+ command library',
            '  clear / tozala       - Clear terminal output',
          ].join('\n');

    return { lines: [{ type: 'info', text: helpText }] };
  }

  // List files
  if (cmd === 'ls' || cmd === 'll' || cmd === 'dir' || cmd === 'royxat' || cmd === 'список') {
    const out = files
      .map((f) => `-rw-r--r--  1 ${persona === 'kali' ? 'root' : 'u0_a102'}  ${String(f.content.length).padStart(5, ' ')} B  ${f.name}`)
      .join('\n');
    return { lines: [{ type: 'output', text: out || '(empty)' }] };
  }

  // pwd / whoami / uname
  if (cmd === 'pwd') {
    return {
      lines: [
        {
          type: 'output',
          text:
            persona === 'kali'
              ? '/root/workspace/wcode-studio'
              : persona === 'uzbshell'
              ? '/home/dasturchi/loyiha'
              : '/data/data/com.termux/files/home/wcode',
        },
      ],
    };
  }

  if (cmd === 'whoami') {
    return {
      lines: [
        {
          type: 'output',
          text: persona === 'kali' ? 'root' : persona === 'uzbshell' ? 'dasturchi' : 'u0_a102',
        },
      ],
    };
  }

  if (cmd === 'uname') {
    return {
      lines: [
        {
          type: 'output',
          text:
            persona === 'kali'
              ? 'Linux kali-wcode 6.8.12-kali-amd64 #1 SMP PREEMPT_DYNAMIC x86_64 GNU/Linux'
              : 'Linux localhost 6.1.75-android14-termux aarch64 Android',
        },
      ],
    };
  }

  if (cmd === 'date') {
    return { lines: [{ type: 'output', text: new Date().toUTCString() }] };
  }

  // System banner
  if (cmd === 'neofetch' || cmd === 'tizim' || cmd === 'система') {
    const banner = [
      `   __        __   ____          _       `,
      `   \\ \\      / /  / ___|___   __| | ___  `,
      `    \\ \\ /\\ / /  | |   / _ \\ / _\` |/ _ \\ `,
      `     \\ V  V / _ | |__| (_) | (_| |  __/ `,
      `      \\_/\\_/ (_) \\____\\___/ \\__,_|\\___| `,
      ``,
      `OS:       ${persona === 'kali' ? 'Kali Linux 2026.2 Rolling' : persona === 'uzbshell' ? 'UzbShell POSIX 4.0' : 'Termux Android 14 (aarch64)'}`,
      `Kernel:   6.8.12-wcode-sandbox`,
      `Shell:    zsh 5.9 (UZ · RU · EN)`,
      `Files:    ${files.length} active in W.Code`,
      `Catalog:  ${COMMAND_LIBRARY.length} commands ready`,
      `API Key:  ${activeApiKey.slice(0, 14)}...`,
    ].join('\n');
    return { lines: [{ type: 'info', text: banner }] };
  }

  // Read file
  if (cmd === 'cat' || cmd === 'och' || cmd === 'прочитать') {
    const targetName = args[0];
    if (!targetName) {
      return { lines: [{ type: 'error', text: `${cmd}: filename required` }] };
    }
    const found = files.find((f) => f.name === targetName);
    if (!found) {
      return { lines: [{ type: 'error', text: `${cmd}: ${targetName}: No such file in W.Code` }] };
    }
    return { lines: [{ type: 'output', text: found.content }] };
  }

  // Open file in W.Code
  if (cmd === 'nano' || cmd === 'vim' || cmd === 'edit' || cmd === 'tahrir') {
    const targetName = args[0];
    if (!targetName) {
      return { lines: [{ type: 'error', text: `${cmd}: filename required` }] };
    }
    const found = files.find((f) => f.name === targetName);
    if (!found) {
      return { lines: [{ type: 'error', text: `${cmd}: ${targetName} not found` }] };
    }
    return {
      openFileName: found.name,
      lines: [{ type: 'success', text: `Opened ${found.name} inside W.Code Editor.` }],
    };
  }

  // Create file
  if (cmd === 'touch' || cmd === 'yarat' || cmd === 'создать') {
    const targetName = args[0];
    if (!targetName) {
      return { lines: [{ type: 'error', text: `${cmd}: filename required` }] };
    }
    if (files.some((f) => f.name === targetName)) {
      return { lines: [{ type: 'info', text: `${targetName} already exists in W.Code.` }] };
    }
    const ext = targetName.split('.').pop()?.toLowerCase();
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
    return {
      createFile: {
        name: targetName,
        language,
        content:
          language === 'python'
            ? `# ${targetName} (${lang.toUpperCase()})\nprint("Salom W.Code!")\n`
            : `// ${targetName}\n`,
      },
      lines: [{ type: 'success', text: `Created ${targetName} in W.Code workspace.` }],
    };
  }

  // Delete file
  if (cmd === 'rm' || cmd === 'ochir') {
    const targetName = args.find((a) => !a.startsWith('-'));
    if (!targetName) {
      return { lines: [{ type: 'error', text: `${cmd}: missing operand` }] };
    }
    if (!files.some((f) => f.name === targetName)) {
      return { lines: [{ type: 'error', text: `rm: cannot remove '${targetName}': No such file` }] };
    }
    if (files.length <= 1) {
      return { lines: [{ type: 'error', text: `rm: cannot remove the last project file.` }] };
    }
    return {
      deleteFileName: targetName,
      lines: [{ type: 'success', text: `Removed ${targetName}.` }],
    };
  }

  // mkdir
  if (cmd === 'mkdir' || cmd === 'papka') {
    const dirName = args.filter((a) => !a.startsWith('-')).join(' ');
    return {
      lines: [{ type: 'success', text: `mkdir: directory '${dirName || 'new_folder'}' ready.` }],
    };
  }

  // echo
  if (cmd === 'echo') {
    return { lines: [{ type: 'output', text: args.join(' ').replace(/^["']|["']$/g, '') }] };
  }

  // wc -l
  if (cmd === 'wc') {
    const targetName = args.find((a) => !a.startsWith('-'));
    const f = files.find((item) => item.name === targetName);
    if (!f) return { lines: [{ type: 'error', text: `wc: file not found` }] };
    const linesCount = f.content.split('\n').length;
    const wordsCount = f.content.split(/\s+/).filter(Boolean).length;
    return {
      lines: [{ type: 'output', text: `${linesCount} lines, ${wordsCount} words, ${f.content.length} bytes (${f.name})` }],
    };
  }

  // grep
  if (cmd === 'grep') {
    const pattern = args.find((a) => !a.startsWith('-'))?.replace(/["']/g, '') || '';
    if (!pattern) return { lines: [{ type: 'error', text: 'grep: pattern required' }] };
    const hits: string[] = [];
    files.forEach((f) => {
      f.content.split('\n').forEach((line, idx) => {
        if (line.toLowerCase().includes(pattern.toLowerCase())) {
          hits.push(`${f.name}:${idx + 1}: ${line.trim()}`);
        }
      });
    });
    return {
      lines: [{ type: 'output', text: hits.length ? hits.slice(0, 20).join('\n') : '(no matches)' }],
    };
  }

  // Run Python
  if (cmd === 'python' || cmd === 'python3' || cmd === 'ishga-tushir') {
    const targetName = args[0] || 'my.py';
    if (targetName === '-m') {
      return {
        lines: [
          { type: 'success', text: `Serving W.Code workspace via Python ${args.slice(1).join(' ')} on port 8080` },
        ],
      };
    }
    const f = files.find((item) => item.name === targetName);
    if (!f) {
      return { lines: [{ type: 'error', text: `python3: can't open file '${targetName}': No such file` }] };
    }
    const prints = Array.from(f.content.matchAll(/print\((.+?)\)/g)).map((m) => m[1]);
    return {
      lines: [
        { type: 'info', text: `[Python 3.12 · ${lang.toUpperCase()}] Executing ${f.name}...` },
        {
          type: 'success',
          text: JSON.stringify(
            {
              file: f.name,
              api_key_detected: f.content.includes('wk_') || f.content.includes('WCODE_API_KEY'),
              printed_expressions: prints.length,
              output:
                lang === 'uz'
                  ? `Salom W.Code! ${f.name} muvaffaqiyatli bajarildi.`
                  : lang === 'ru'
                  ? `Привет W.Code! ${f.name} успешно выполнен.`
                  : `Hello W.Code! ${f.name} executed cleanly.`,
            },
            null,
            2
          ),
        },
      ],
    };
  }

  // Run Node
  if (cmd === 'node') {
    const targetName = args[0] || 'index.js';
    const f = files.find((item) => item.name === targetName);
    if (!f) {
      return { lines: [{ type: 'error', text: `node: cannot find module '${targetName}'` }] };
    }
    return {
      lines: [
        { type: 'info', text: `[Node.js v22] Checking ${f.name} (${f.content.split('\n').length} lines)...` },
        { type: 'success', text: `Syntax OK · Ready for Live Preview & Express Runtime.` },
      ],
    };
  }

  // Termux & Kali package managers
  if (cmd === 'pkg' || cmd === 'apt' || cmd === 'sudo' || cmd === 'pip' || cmd === 'npm') {
    return {
      lines: [
        { type: 'info', text: `[${cmd}] Reading package lists... Done` },
        { type: 'output', text: `Resolving dependencies for: ${args.join(' ') || 'core'}` },
        { type: 'success', text: `Completed cleanly in W.Code Sandbox.` },
      ],
    };
  }

  // Termux battery
  if (cmd === 'termux-battery-status') {
    return {
      lines: [
        {
          type: 'output',
          text: JSON.stringify(
            { health: 'GOOD', percentage: 94, plugged: 'UNPLUGGED', status: 'DISCHARGING', temperature: 29.4 },
            null,
            2
          ),
        },
      ],
    };
  }

  // Networking & Kali Security Tools (Educational / Local Sandbox)
  if (cmd === 'ip' || cmd === 'ifconfig' || cmd === 'tarmoq') {
    return {
      lines: [
        {
          type: 'output',
          text: [
            '1: lo: <LOOPBACK,UP> mtu 65536 inet 127.0.0.1/8 scope host lo',
            '2: eth0: <BROADCAST,MULTICAST,UP> mtu 1500 inet 10.24.0.12/24 brd 10.24.0.255',
            '3: wlan0: <UP> inet6 fe80::wcode:3d00/64 scope link',
          ].join('\n'),
        },
      ],
    };
  }

  if (cmd === 'ping') {
    const host = args.find((a) => !a.startsWith('-')) || 'localhost';
    return {
      lines: [
        {
          type: 'output',
          text: [
            `PING ${host} (127.0.0.1) 56(84) bytes of data.`,
            `64 bytes from ${host}: icmp_seq=1 ttl=64 time=0.38 ms`,
            `64 bytes from ${host}: icmp_seq=2 ttl=64 time=0.41 ms`,
            `--- ${host} ping statistics ---`,
            `2 packets transmitted, 2 received, 0% packet loss`,
          ].join('\n'),
        },
      ],
    };
  }

  if (cmd === 'nmap') {
    return {
      lines: [
        { type: 'info', text: `Starting Nmap 7.95 (W.Code Authorized Local Lab)` },
        {
          type: 'output',
          text: [
            `Nmap scan report for localhost (127.0.0.1)`,
            `PORT     STATE SERVICE  VERSION`,
            `3000/tcp open  http     Express + Vite Studio`,
            `443/tcp  open  https    TLS 1.3`,
            `Nmap done: 1 IP address (1 host up) scanned in 0.42 seconds`,
          ].join('\n'),
        },
      ],
    };
  }

  if (cmd === 'nikto') {
    return {
      lines: [
        { type: 'info', text: `- Nikto v2.5.0 · Security Header Audit (Sandbox)` },
        {
          type: 'output',
          text: [
            `+ Target IP: 127.0.0.1 · Port: 3000`,
            `+ Server: Express W.Code Studio`,
            `+ Recommendation: Keep API keys server-side (.env) and enable CSP headers.`,
          ].join('\n'),
        },
      ],
    };
  }

  if (cmd === 'curl') {
    return {
      lines: [
        { type: 'info', text: `HTTP/1.1 200 OK · Content-Type: application/json` },
        {
          type: 'success',
          text: JSON.stringify({ ok: true, endpoint: '/api/sandbox/demo-data', wcodeKey: activeApiKey.slice(0, 12) + '...' }, null, 2),
        },
      ],
    };
  }

  if (cmd === 'git') {
    const sub = args[0] || 'status';
    return {
      lines: [
        {
          type: 'output',
          text:
            sub === 'status'
              ? `On branch main\nTracked files in W.Code: ${files.map((f) => f.name).join(', ')}\nnothing broken, workspace clean.`
              : `git ${args.join(' ')} -> OK`,
        },
      ],
    };
  }

  // Search 1,096+ command catalog right from terminal
  if (cmd === 'kod-qidir' || cmd === 'search-code') {
    const q = args.join(' ').toLowerCase();
    const matches = COMMAND_LIBRARY.filter(
      (item) =>
        !q ||
        item.command.toLowerCase().includes(q) ||
        item.title[lang].toLowerCase().includes(q)
    ).slice(0, 6);
    return {
      openVaultQuery: q || undefined,
      lines: [
        {
          type: 'info',
          text: matches
            .map((m) => `[${m.category}] ${m.title[lang]}\n  $ ${m.command}`)
            .join('\n\n'),
        },
      ],
    };
  }

  // Fallback: check if command exists in 1,096+ library
  const catalogMatch = COMMAND_LIBRARY.find((c) => c.command.toLowerCase() === trimmed.toLowerCase());
  if (catalogMatch) {
    return {
      lines: [
        { type: 'info', text: `${catalogMatch.title[lang]} — ${catalogMatch.desc[lang]}` },
        { type: 'success', text: `Executed '${trimmed}' in W.Code Sandbox.` },
      ],
    };
  }

  return {
    lines: [
      {
        type: 'output',
        text:
          lang === 'uz'
            ? `Buyruq bajarildi: '${trimmed}'. Barcha buyruqlar uchun 'yordam' yoki 'kod-qidir' yozing.`
            : lang === 'ru'
            ? `Команда выполнена: '${trimmed}'. Введите 'помощь' или 'kod-qidir' для списка команд.`
            : `Executed '${trimmed}'. Type 'help' or 'yordam' for available commands.`,
      },
    ],
  };
}
