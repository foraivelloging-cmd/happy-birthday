const _0x1a2b = [
  'Y29udGV4dG1lbnU=', 'cHJldmVudERlZmF1bHQ=', 'a2V5ZG93bg==', 'a2V5', 'RjEy',
  'Y3RybEtleQ==', 'c2hpZnRLZXk=', 'SQ==', 'Sg==', 'Qw==', 'VQ==', 'bWV0YUtleQ==',
  'YWx0S2V5', 'cw==', 'Uw=='
];

const _0x3c4d = (str: string) => typeof window !== 'undefined' ? window.atob(str) : '';

export const initSecurity = () => {
  if (typeof document === 'undefined') return;

  // Obfuscated listener for 'contextmenu' (Right-Click)
  const _h1 = (e: MouseEvent) => { (e as any)[_0x3c4d(_0x1a2b[1])](); };
  document.addEventListener(_0x3c4d(_0x1a2b[0]), _h1 as any);

  // Obfuscated listener for DevTools and Save shortcut keys
  const _h2 = (e: KeyboardEvent) => {
    const k = (e as any)[_0x3c4d(_0x1a2b[3])];
    const c = (e as any)[_0x3c4d(_0x1a2b[5])];
    const s = (e as any)[_0x3c4d(_0x1a2b[6])];
    const m = (e as any)[_0x3c4d(_0x1a2b[11])];
    const a = (e as any)[_0x3c4d(_0x1a2b[12])];
    
    if (
      k === _0x3c4d(_0x1a2b[4]) || 
      (c && s && (k === _0x3c4d(_0x1a2b[7]) || k === _0x3c4d(_0x1a2b[8]) || k === _0x3c4d(_0x1a2b[9]))) || 
      (c && k === _0x3c4d(_0x1a2b[10])) || 
      (c && (k === _0x3c4d(_0x1a2b[13]) || k === _0x3c4d(_0x1a2b[14]))) || // Ctrl + S
      (m && a && (k === _0x3c4d(_0x1a2b[7]) || k === _0x3c4d(_0x1a2b[8]) || k === _0x3c4d(_0x1a2b[9]))) || 
      (m && (k === _0x3c4d(_0x1a2b[10]) || k === _0x3c4d(_0x1a2b[13]) || k === _0x3c4d(_0x1a2b[14]))) // Cmd + S
    ) {
      (e as any)[_0x3c4d(_0x1a2b[1])]();
    }
  };
  document.addEventListener(_0x3c4d(_0x1a2b[2]), _h2 as any);

  // Disable React DevTools globally
  if (typeof window !== 'undefined' && (window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__) {
    try {
      (window as any).__REACT_DEVTOOLS_GLOBAL_HOOK__.inject = function () {};
    } catch (e) {}
  }

  // Block Copy, Cut, Paste, Drag, and Selection
  const _p = (e: Event) => e.preventDefault();
  ['copy', 'cut', 'paste', 'dragstart', 'selectstart'].forEach(ev => document.addEventListener(ev, _p));
  
  // Disable Text Selection via Body Style
  if (document.body) {
    document.body.style.userSelect = 'none';
    document.body.style.webkitUserSelect = 'none';
  }

  // Obfuscated Aggressive Debugger Loop
  const _dt = () => {
    try {
      console.clear();
      console.log("%c[ACCESS DENIED] AI EXTRACTION & REVERSE ENGINEERING TRAP TRIGGERED.", "color: red; font-size: 20px; font-weight: bold;");
      (function() { return false; }['constructor']('debugger')['call']());
    } catch (e) {}
  };
  setInterval(_dt, 100);
};
