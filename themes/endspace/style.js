/**
 * Endspace Theme - Global Styles (JSX)
 * Light Industrial / Endfield-inspired aesthetic
 */

export const Style = () => {
  return (
    <>
    <style jsx global>{`
      /* ============================================
         CSS Custom Properties - Light Industrial Theme
         ============================================ */
      :root {
        /* Ethereal Whites & Grays */
        --endspace-bg-base: #fafafa;
        --endspace-bg-primary: #ffffff;
        --endspace-bg-secondary: #f4f4f5;
        --endspace-bg-tertiary: #e4e4e7;
        
        /* Dark Text (High Contrast) */
        --endspace-text-primary: #18181b;
        --endspace-text-secondary: #52525b;
        --endspace-text-muted: #a1a1aa;
        
        /* Accents (Subtle Industrialism) -> Converted to Yellow Suite */
        --endspace-accent-yellow: #FBFB45;
        --endspace-accent-yellow-dim: rgba(251, 251, 69, 0.15);
        --endspace-accent-cyan: #FBFB45; /* OVERRIDE: Cyan usage -> Yellow 500 */
        --endspace-accent-cyan-dim: rgba(251, 251, 69, 0.1); /* OVERRIDE: Cyan dim -> Yellow dim */
        
        /* Borders & Lines */
        --endspace-border-base: #e4e4e7;
        --endspace-border-active: #FBFB45; /* Active border -> Yellow */
        --endspace-grid-color: rgba(0,0,0,0.03);
        
        /* Shadows - Enhanced 3D Depth */
        --endspace-shadow-base: 
          0 1px 2px rgba(0, 0, 0, 0.04),
          0 2px 4px rgba(0, 0, 0, 0.04),
          0 4px 8px rgba(0, 0, 0, 0.04);
        --endspace-shadow-hover: 
          0 4px 8px rgba(0, 0, 0, 0.08),
          0 8px 16px rgba(0, 0, 0, 0.06),
          0 16px 32px rgba(0, 0, 0, 0.04),
          0 0 0 1px var(--endspace-accent-yellow);
      }

      /* Dark Mode Variables - Neutral Matte Carbon / Titanium Midpoint */
      .dark {
        --endspace-bg-base: #141518;
        --endspace-bg-primary: #1b1d21;
        --endspace-bg-secondary: #22242a;
        --endspace-bg-tertiary: #2c2f37;
        
        --endspace-text-primary: #e8eaee;
        --endspace-text-secondary: #a6acb8;
        --endspace-text-muted: #787e8c;
        
        --endspace-accent-yellow: #FBFB45;
        --endspace-accent-yellow-dim: rgba(251, 251, 69, 0.15);
        --endspace-accent-cyan: #FBFB45; /* Dark Mode: Yellow 600 */
        --endspace-accent-cyan-dim: rgba(251, 251, 69, 0.11);
        
        --endspace-border-base: #2c2f37;
        --endspace-border-active: #FBFB45;
        --endspace-grid-color: rgba(255,255,255,0.028);
        
        --endspace-shadow-base: 
          0 1px 2px rgba(0, 0, 0, 0.22),
          0 2px 4px rgba(0, 0, 0, 0.16),
          0 4px 8px rgba(0, 0, 0, 0.12);
        --endspace-shadow-hover: 
          0 4px 8px rgba(0, 0, 0, 0.28),
          0 8px 16px rgba(0, 0, 0, 0.22),
          0 16px 32px rgba(0, 0, 0, 0.18),
          0 0 0 1px var(--endspace-accent-yellow);
      }

      /* ============================================
         Viewport Scaling (Responsive Font Size)
         ============================================ */
      html {
        /* CSS fallback for viewport scaling when JS not loaded */
        /* Desktop: scale based on viewport width relative to 1440px base (larger content) */
        font-size: clamp(14px, calc(16px * (100vw / 1440)), 24px);
      }
      
      /* Portrait/Mobile orientation: different scaling base */
      @media (orientation: portrait), (max-width: 767px) {
        html {
          font-size: clamp(14px, calc(16px * (100vw / 390)), 20px);
        }
      }

      /* ============================================
         Global Base Styles
         ============================================ */
      #theme-endspace {
        background-color: var(--endspace-bg-base);
        color: var(--endspace-text-primary);
        font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        overflow-x: hidden;
        /* Custom Tech Cursor - Sharp Spearhead with Heavy Shadow */
        cursor: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cpath d='M2 2 L12 28 L16 18 L26 14 L2 2 Z' fill='%2318181b' stroke='%23ffffff' stroke-width='1.5' style='filter: drop-shadow(4px 4px 0px rgba(0,0,0,0.3));'/%3E%3C/svg%3E") 2 2, auto;
      }
      
      #theme-endspace a, #theme-endspace button, #theme-endspace [role="button"], #theme-endspace .cursor-pointer {
        /* Pointer Cursor - Target Reticle Style */
        cursor: url("data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Cpath d='M2 2 L12 28 L16 18 L26 14 L2 2 Z' fill='%2362F0F5' stroke='%23000000' stroke-width='1.5' style='filter: drop-shadow(4px 4px 0px rgba(0,0,0,0.3));'/%3E%3Ccircle cx='24' cy='24' r='4' fill='none' stroke='%2362F0F5' stroke-width='2'/%3E%3C/svg%3E") 2 2, pointer;
      }

      /* Technical Grid Background */
      #theme-endspace::before {
        content: '';
        position: fixed;
        inset: 0;
        background-image: 
          linear-gradient(var(--endspace-grid-color) 1px, transparent 1px),
          linear-gradient(90deg, var(--endspace-grid-color) 1px, transparent 1px);
        background-size: 40px 40px;
        z-index: -1;
        pointer-events: none;
      }

      /* ============================================
         Typography & Technical Text
         ============================================ */
      .tech-text {
        font-family: 'JetBrains Mono', 'Courier New', monospace;
        letter-spacing: 0.5px;
        text-transform: uppercase;
        font-weight: 500;
      }
      
      .tech-num {
        font-family: 'Oswald', sans-serif;
        letter-spacing: 1px;
      }

      /* ============================================
         "Float" Container Styles (Glassmorphism -> Solid Block)
         ============================================ */
      .endspace-frame {
        background: var(--endspace-bg-primary); /* Solid background for floating block effect */
        border: 1px solid var(--endspace-border-base);
        position: relative;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 
           0 10px 30px -10px rgba(0,0,0,0.1),
           0 4px 6px -2px rgba(0,0,0,0.05); /* Enhanced shadow for lift */
        z-index: 10;
      }

      .dark .endspace-frame {
        background: #18181b; /* Solid dark background */
        border-color: #3f3f46;
      }

      /* Corner Markers (Minimalist L-shape) */
      .endspace-frame::before {
        content: '';
        position: absolute;
        top: -1px; left: -1px;
        width: 0; height: 0;
        border-top: 3px solid var(--endspace-text-primary);
        border-left: 3px solid var(--endspace-text-primary);
        transition: all 0.3s ease;
        opacity: 0;
        z-index: 20;
      }
      .endspace-frame::after {
        content: '';
        position: absolute;
        bottom: -1px; right: -1px;
        width: 0; height: 0;
        border-bottom: 3px solid var(--endspace-text-primary);
        border-right: 3px solid var(--endspace-text-primary);
        transition: all 0.3s ease;
        opacity: 0;
        z-index: 20;
      }

      /* Active State: Heavy Corners appear */
      .endspace-frame:hover {
        border-color: var(--endspace-border-active);
        box-shadow: var(--endspace-shadow-hover);
        transform: translateY(-2px);
      }
      .endspace-frame:hover::before, .endspace-frame:hover::after {
        opacity: 1;
        width: 16px; height: 16px;
      }

      /* ============================================
         Card Styles - Enhanced 3D Depth
         ============================================ */
      .endspace-card {
        background: var(--endspace-bg-primary); /* Solid background */
        border: 1px solid var(--endspace-border-base);
        position: relative;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: var(--endspace-shadow-base);
      }

      .endspace-card:hover {
        border-color: var(--endspace-border-active);
        box-shadow: 
          0 20px 25px -5px rgba(0, 0, 0, 0.1), 
          0 10px 10px -5px rgba(0, 0, 0, 0.04),
          0 0 0 1px var(--endspace-accent-yellow); /* Glow border */
        transform: translateY(-4px) scale(1.01);
        z-index: 20;
      }
      
      .dark .endspace-card {
         background: #18181b;
      }

      /* ============================================
         Notion Content Overrides (Light Mode)
         ============================================ */
      #notion-article {
        color: var(--endspace-text-primary);
        font-size: 1.05rem;
        line-height: 1.75;
      }

      /* Headers - NieR: Automata Style Dynamic Shadow */
      /* Requirement: Misaligned when not hovered, Merged when hovered */
      #notion-article h1, #notion-article h2, #notion-article h3 {
        color: var(--endspace-text-primary);
        font-weight: 800;
        margin-top: 2.5em;
        margin-bottom: 1em;
        position: relative;
        padding-left: 1rem;
        letter-spacing: 0.02em; /* Slightly wider spacing for the 'digital' look */
        transition: all 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94); /* Snappy tech transition */
        
        /* Default: Distinctly Misaligned / Interlaced Layers */
        /* Layer 1: Cyan Ghost (Top Left) */
        /* Layer 2: Red/Dark Ghost (Bottom Right) */
        text-shadow: 
          -4px -2px 0 rgba(6, 182, 212, 0.5), 
          4px 2px 0 rgba(255, 50, 50, 0.3);
          
        /* Subtle opacity drop to emphasize the 'hologram' feel when idle */
        opacity: 0.85; 
      }
      
      /* Hover: Merge / Snap to focus */
      #notion-article h1:hover, #notion-article h2:hover, #notion-article h3:hover {
        /* Shadows merge into the text */
        text-shadow: 
          0 0 0 rgba(6, 182, 212, 0),
          0 0 0 rgba(255, 50, 50, 0);
        opacity: 1;
        transform: translateX(2px); /* Slight physical shift on 'lock-on' */
      }
      
      .dark #notion-article h1, .dark #notion-article h2, .dark #notion-article h3 {
        /* Dark mode: Stronger, glow-like ghosts */
        text-shadow: 
          -4px -2px 0 rgba(98, 240, 245, 0.5),
          4px 2px 0 rgba(255, 50, 50, 0.4);
      }
      
      .dark #notion-article h1:hover, .dark #notion-article h2:hover, .dark #notion-article h3:hover {
         text-shadow: none;
      }
      
      #notion-article h1::before, 
      #notion-article h2::before,
      #notion-article h3::before {
        content: '';
        position: absolute;
        left: 0; top: 0.2em; bottom: 0.2em;
        width: 6px;
        background: var(--endspace-accent-yellow);
        box-shadow: 2px 2px 0px rgba(0, 0, 0, 0.2);
        transition: all 0.3s ease;
      }
      
      /* Bar also reacts to hover */
      #notion-article h1:hover::before,
      #notion-article h2:hover::before,
      #notion-article h3:hover::before {
        background: var(--endspace-text-primary);
        width: 8px;
        box-shadow: none;
      }

      /* Quotes */
      #notion-article blockquote {
        background: var(--endspace-bg-secondary);
        border-left: 3px solid var(--endspace-text-primary);
        color: var(--endspace-text-secondary);
        padding: 1.2rem 1.5rem;
        margin: 2rem 0;
        font-style: italic;
      }

      /* Lists */
      #notion-article ul li, #notion-article ol li {
        margin-bottom: 0.5em;
        color: var(--endspace-text-secondary);
      }
      #notion-article ul li::marker {
        color: var(--endspace-accent-cyan);
        font-weight: bold;
      }

      /* Links in Content */
      #notion-article a {
        color: var(--endspace-text-primary);
        text-decoration: none;
        border-bottom: 2px solid var(--endspace-accent-cyan-dim);
        transition: all 0.2s;
        font-weight: 600;
      }
      #notion-article a:hover {
        background: var(--endspace-accent-cyan-dim);
        border-bottom-color: var(--endspace-accent-cyan);
      }

      /* Code Blocks */
      #notion-article pre {
        background: #18181b !important;
        border: 1px solid rgba(0,0,0,0.1);
        border-radius: 4px !important;
        box-shadow: var(--endspace-shadow-base);
      }

      /* ============================================
         Buttons (Cut Corner Aesthetic)
         ============================================ */
      .endspace-btn {
        background: transparent;
        border: 2px solid var(--endspace-border-active);
        color: var(--endspace-text-primary);
        padding: 0.6rem 1.5rem;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 700;
        text-transform: uppercase;
        font-size: 0.85em;
        cursor: pointer;
        position: relative;
        overflow: hidden;
        transition: all 0.2s;
      }
      
      .endspace-btn:hover {
        background: var(--endspace-border-active);
        color: white;
        transform: translateY(-1px);
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
      }

      .endspace-button-primary {
        background: var(--endspace-border-active);
        border: none;
        color: white;
        padding: 0.75rem 1.5rem;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 700;
        text-transform: uppercase;
        font-size: 0.85em;
        cursor: pointer;
        transition: all 0.2s;
      }

      .endspace-button-primary:hover {
        background: #2563eb;
        transform: translateY(-1px);
      }

      /* ============================================
         Tech Decorations Utilities (Minimalist)
         ============================================ */
      .scan-line {
        width: 100%;
        height: 1px;
        background: var(--endspace-border-base);
        margin: 1rem 0;
      }

      /* Spectrum bar decoration */
      .spectrum-bar {
        height: 2px;
        background: linear-gradient(90deg, 
          var(--endspace-accent-cyan) 0%, 
          var(--endspace-accent-yellow) 50%, 
          var(--endspace-accent-cyan) 100%
        );
      }

      /* Loading Animation (Spinner) */
      @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      .loading-radar {
        width: 24px; height: 24px;
        border: 2px solid var(--endspace-border-base);
        border-top-color: var(--endspace-text-primary);
        border-radius: 50%;
        animation: spin 0.8s linear infinite;
      }

      /* Tech corner decoration */
      .tech-corner {
        position: relative;
      }
      .tech-corner::before {
        content: '';
        position: absolute;
        top: 0; left: 0;
        width: 8px; height: 8px;
        border-top: 2px solid var(--endspace-accent-cyan);
        border-left: 2px solid var(--endspace-accent-cyan);
      }
      .tech-corner::after {
        content: '';
        position: absolute;
        bottom: 0; right: 0;
        width: 8px; height: 8px;
        border-bottom: 2px solid var(--endspace-accent-cyan);
        border-right: 2px solid var(--endspace-accent-cyan);
      }

      /* ============================================
         Mobile Responsive Styles
         ============================================ */
      
      /* Safe area support for notched devices */
      .safe-area-bottom {
        padding-bottom: env(safe-area-inset-bottom);
      }
      .safe-area-top {
        padding-top: env(safe-area-inset-top);
      }

      /* Mobile-specific adjustments */
      @media (max-width: 767px) {
        /* Smaller grid on mobile */
        #theme-endspace::before {
          background-size: 30px 30px;
        }

        /* Reduce padding on mobile */
        .endspace-frame {
          padding: 1rem !important;
        }

        /* Smaller technical text */
        .tech-text {
          font-size: 0.75rem;
          letter-spacing: 0.3px;
        }

        /* Ensure minimum touch targets */
        button, a, [role="button"] {
          min-height: 44px;
        }

        /* Notion content adjustments */
        #notion-article {
          font-size: 1.1rem;
          line-height: 1.75;
        }

        #notion-article p {
          margin-bottom: 1.25em;
        }
      }

      /* ============================================
         Player Styles
         ============================================ */
      .endspace-player-glow {
        box-shadow: 0 0 10px var(--endspace-accent-yellow);
      }

      @keyframes rotate {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }

      .endspace-player-rotating {
        animation: rotate 8s linear infinite;
      }

      /* ============================================
         Scan Line & HUD Animations
         ============================================ */
      
      /* Horizontal Scan Line */
      @keyframes ef-scan-horizontal {
        0% { transform: translateY(-100%); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(100vh); opacity: 0; }
      }
      
      .ef-scan-line {
        position: absolute;
        left: 0;
        width: 100%;
        height: 2px;
        background: linear-gradient(90deg, 
          transparent, 
          var(--endspace-accent-cyan) 20%, 
          var(--endspace-accent-cyan) 80%, 
          transparent
        );
        animation: ef-scan-horizontal 4s linear infinite;
        pointer-events: none;
        opacity: 0.5;
      }
      
      /* Vertical Scan Line */
      @keyframes ef-scan-vertical {
        0% { transform: translateX(-100%); opacity: 0; }
        10% { opacity: 0.8; }
        90% { opacity: 0.8; }
        100% { transform: translateX(100vw); opacity: 0; }
      }

      .ef-scan-line-v {
        position: absolute;
        top: 0;
        width: 1px;
        height: 100%;
        background: linear-gradient(180deg, 
          transparent, 
          var(--endspace-accent-cyan) 30%, 
          var(--endspace-accent-cyan) 70%, 
          transparent
        );
        animation: ef-scan-vertical 6s linear infinite;
        pointer-events: none;
        opacity: 0.3;
      }

      /* Pulse Glow Animation */
      @keyframes ef-pulse-glow {
        0%, 100% { 
          box-shadow: 0 0 5px rgba(59, 130, 246, 0.3);
        }
        50% { 
          box-shadow: 0 0 15px rgba(59, 130, 246, 0.6), 0 0 30px rgba(59, 130, 246, 0.3);
        }
      }
      
      .ef-pulse-glow {
        animation: ef-pulse-glow 3s ease-in-out infinite;
      }

      /* ============================================
         Endfield Button Styles
         ============================================ */
      
      /* Button with Left Highlight Bar */
      .ef-button {
        position: relative;
        background: var(--endspace-bg-primary);
        border: 1px solid var(--endspace-border-base);
        padding: 0.75rem 1.5rem 0.75rem 2rem;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 600;
        text-transform: uppercase;
        font-size: 0.85em;
        cursor: pointer;
        overflow: hidden;
        transition: all 0.2s ease;
      }
      
      .ef-button::before {
        content: '';
        position: absolute;
        left: 0.5rem;
        top: 50%;
        transform: translateY(-50%);
        width: 3px;
        height: 55%;
        background-color: var(--endspace-accent-yellow);
        transition: all 0.2s ease;
      }
      
      .ef-button:hover {
        background: var(--endspace-border-active);
        color: white;
        border-color: var(--endspace-border-active);
      }
      
      .ef-button:hover::before {
        height: 70%;
        background-color: #FBFB45;
      }

      /* ============================================
         Card Enhancement Styles
         ============================================ */
      
      /* Enhanced Card with texture */
      .ef-card {
        position: relative;
        background: var(--endspace-bg-primary);
        border: 1px solid var(--endspace-border-base);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .ef-card:hover {
        border-color: var(--endspace-accent-yellow);
        box-shadow: 0 8px 32px rgba(59, 130, 246, 0.15);
        transform: translateY(-2px);
      }

      /* Index Number Badge - Industrial Style */
      .ef-index-badge {
        position: absolute;
        top: -1px;
        left: -1px;
        padding: 0.25rem 0.5rem;
        background: var(--endspace-accent-yellow);
        color: #000;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.7rem;
        font-weight: 700;
        letter-spacing: 0.5px;
      }

      /* ============================================
         HUD Corner Decorations
         ============================================ */
      
      .ef-hud-corners {
        position: relative;
      }
      
      /* Top Left HUD */
      .ef-hud-tl::before {
        content: '';
        position: fixed;
        top: 1rem;
        left: 1rem;
        width: 3rem;
        height: 3rem;
        border-top: 2px solid rgba(6, 182, 212, 0.4);
        border-left: 2px solid rgba(6, 182, 212, 0.4);
        pointer-events: none;
        z-index: 50;
      }
      
      /* Bottom Right HUD */
      .ef-hud-br::after {
        content: '';
        position: fixed;
        bottom: 1rem;
        right: 1rem;
        width: 3rem;
        height: 3rem;
        border-bottom: 2px solid rgba(6, 182, 212, 0.4);
        border-right: 2px solid rgba(6, 182, 212, 0.4);
        pointer-events: none;
        z-index: 50;
      }

      /* ============================================
         Glowing Border Animation
         ============================================ */
      
      @keyframes ef-border-glow {
        0%, 100% { 
          border-color: var(--endspace-border-base);
          box-shadow: none;
        }
        50% { 
          border-color: var(--endspace-accent-cyan);
          box-shadow: 0 0 10px rgba(6, 182, 212, 0.3);
        }
      }
      
      .ef-glow-border:hover {
        animation: ef-border-glow 2s ease-in-out infinite;
      }

      /* ============================================
         NieR: Automata Style Title (Reusable)
         ============================================ */
      .nier-title {
        position: relative;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-shadow: 
          2px 2px 0 rgba(98, 240, 245, 0.35),
          4px 4px 0 rgba(98, 240, 245, 0.18),
          6px 6px 10px rgba(0, 0, 0, 0.15);
      }
      
      .dark .nier-title {
        text-shadow: 
          2px 2px 0 rgba(98, 240, 245, 0.45),
          4px 4px 0 rgba(98, 240, 245, 0.25),
          6px 6px 15px rgba(0, 0, 0, 0.6);
      }

      /* ============================================
         3D Button Effects
         ============================================ */
      .endspace-btn-3d {
        position: relative;
        background: var(--endspace-bg-primary);
        border: 2px solid var(--endspace-accent-yellow);
        color: var(--endspace-text-primary);
        padding: 0.75rem 1.5rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.1em;
        transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        box-shadow: 
          0 4px 0 rgba(98, 240, 245, 0.6),
          0 6px 12px rgba(0, 0, 0, 0.15);
      }
      
      .endspace-btn-3d:hover {
        transform: translateY(-2px);
        box-shadow: 
          0 6px 0 rgba(98, 240, 245, 0.7),
          0 10px 20px rgba(0, 0, 0, 0.2);
      }
      
      .endspace-btn-3d:active {
        transform: translateY(2px);
        box-shadow: 
          0 2px 0 rgba(98, 240, 245, 0.5),
          0 3px 6px rgba(0, 0, 0, 0.1);
      }

      /* ============================================
         Sidebar & Navigation 3D Depth
         ============================================ */
      .endspace-sidebar-3d {
        box-shadow: 
          4px 0 8px rgba(0, 0, 0, 0.05),
          8px 0 16px rgba(0, 0, 0, 0.03);
      }
      
      .dark .endspace-sidebar-3d {
        box-shadow: 
          4px 0 8px rgba(0, 0, 0, 0.3),
          8px 0 16px rgba(0, 0, 0, 0.2);
      }
      /* ============================================
         NieR: Automata Style Navigation Transition
         ============================================ */
      /* ============================================
         NieR: Automata Style Navigation Transition
         ============================================ */
      .nier-nav-item {
        position: relative;
        overflow: hidden;
        transition: color 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        z-index: 1;
        /* Default Text Color */
        color: var(--endspace-text-muted); 
        border-radius: 1px; /* Rounded corners as seen in screenshot */
        margin-bottom: 2px; /* Slight spacing between items */
      }

      /* Sliding Background Layer */
      .nier-nav-item::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        width: 0%;
        height: 100%;
        background: #E0E0E0; /* Hover: Darker Grey */
        transition: width 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        z-index: -1;
      }
      
      /* Active / Hover State Text Color */
      .nier-nav-item:hover, .nier-nav-item.active {
        color: var(--endspace-text-primary) !important;
      }
      
      /* Hover State: Slide to full width */
      .nier-nav-item:hover::before {
        width: 100%;
      }

      /* Active State: Always full width with Distinct Color */
      .nier-nav-item.active::before {
        width: 100%;
        background: #EBEBEB; /* Active: Lighter Grey */
      }
      
      /* Target the icon specifically if needed to ensure color fill */
      .nier-nav-item svg, .nier-nav-item .icon-container {
        transition: color 0.3s ease;
        z-index: 2;
      }
      
      /* Removed specific active override to keep consistent grey background */
      
      /* Also update the base hover/active shared rule to use this darker grey */
      
      .dark .nier-nav-item::before {
        background: #f4f4f5; /* Light bg in dark mode */
      }
      .dark .nier-nav-item:hover, .dark .nier-nav-item.active {
        color: #fafafa !important; /* Dark text in dark mode */
      }

      /* ============================================
         Endfield Category Button Styles
         ============================================ */
      /* ============================================
         Endfield Unified Button Styles
         ============================================ */
      /* ============================================
         Endfield Unified Button Styles (High Priority)
         ============================================ */
      .ef-btn {
        display: inline-flex !important;
        align-items: center;
        gap: 0.75rem; /* Space between indicator and text */
        padding: 0.5rem 1rem 0.5rem 0.75rem;
        background-color: #3F3F46 !important; /* Normal: Dark Grey matching screenshot */
        border-radius: 1px;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        width: fit-content;
        min-width: min-content;
        border: 1px solid transparent; 
        text-decoration: none !important; /* Remove default link underline */
        position: relative;
        z-index: 10;
      }
      
      .ef-btn:hover {
        background-color: #27272A !important; /* Hover: Darker Grey */
        border-radius: 3px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        transform: translateY(-1px);
      }
      
      /* Indicator Element */
      .ef-btn-indicator {
        display: block;
        width: 4px;
        height: 18px;
        background-color: #FBFB45; /* Yellow */
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); /* Rectangle */
      }
      
      .ef-btn:hover .ef-btn-indicator {
        width: 12px;
        height: 12px;
        background-color: #FBFB45;
        clip-path: polygon(0 0, 100% 50%, 0 100%); /* Triangle */
      }
      
      /* Text Styles */
      .ef-btn-text {
        color: #e4e4e7 !important;
        font-weight: 600;
        font-size: 0.95rem;
        letter-spacing: 0.05em;
        white-space: nowrap;
        transition: color 0.3s ease;
      }
      
      .ef-btn:hover .ef-btn-text {
        color: #ffffff !important;
      }
    `}</style>
    <style jsx global>{`
      /* ============================================
         Self-Hosted JetBrains Mono Font Faces
         ============================================ */
      @font-face {
        font-family: 'JetBrains Mono';
        font-style: normal;
        font-display: swap;
        font-weight: 400;
        src: url('/fonts/jetbrains-mono-latin-400-normal.woff2') format('woff2');
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
      @font-face {
        font-family: 'JetBrains Mono';
        font-style: normal;
        font-display: swap;
        font-weight: 400;
        src: url('/fonts/jetbrains-mono-latin-ext-400-normal.woff2') format('woff2');
        unicode-range: U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
      }
      @font-face {
        font-family: 'JetBrains Mono';
        font-style: italic;
        font-display: swap;
        font-weight: 400;
        src: url('/fonts/jetbrains-mono-latin-400-italic.woff2') format('woff2');
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
      @font-face {
        font-family: 'JetBrains Mono';
        font-style: normal;
        font-display: swap;
        font-weight: 500;
        src: url('/fonts/jetbrains-mono-latin-500-normal.woff2') format('woff2');
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
      @font-face {
        font-family: 'JetBrains Mono';
        font-style: normal;
        font-display: swap;
        font-weight: 600;
        src: url('/fonts/jetbrains-mono-latin-600-normal.woff2') format('woff2');
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
      @font-face {
        font-family: 'JetBrains Mono';
        font-style: normal;
        font-display: swap;
        font-weight: 700;
        src: url('/fonts/jetbrains-mono-latin-700-normal.woff2') format('woff2');
        unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+2074, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
      }
      @font-face {
        font-family: 'JetBrains Mono';
        font-style: normal;
        font-display: swap;
        font-weight: 700;
        src: url('/fonts/jetbrains-mono-latin-ext-700-normal.woff2') format('woff2');
        unicode-range: U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF;
      }

      /* ============================================
         Inline Code - Endspace Industrial Tag
         ============================================ */
      #theme-endspace #notion-article .notion-inline-code {
        font-family: 'JetBrains Mono', 'Cascadia Code', 'SFMono-Regular', Consolas, monospace;
        font-size: 0.86em;
        font-weight: 500;
        color: #18181b;
        background: #f4f4f5;
        border: 1px solid #d4d4d8;
        border-bottom: 2px solid #18181b;
        border-radius: 2px;
        padding: 0.12em 0.42em;
        margin: 0 0.12em;
        vertical-align: baseline;
      }

      .dark #theme-endspace #notion-article .notion-inline-code {
        color: #f3ec78;
        background: #25282f;
        border: 1px solid #383c46;
        border-bottom: 2px solid rgba(251, 251, 69, 0.58);
      }

      /* ============================================
         Code Blocks - Endfield Hazard Frame (Scheme C: Light Blueprint / Dark Carbon Console)
         ============================================ */
      #theme-endspace #notion-article pre.notion-code:not(.language-mermaid) {
        background: #f6f7f9 !important;
        color: #18181b !important;
        border: 1px solid #dcdce1;
        border-radius: 0 !important;
        font-family: 'JetBrains Mono', 'Cascadia Code', 'SFMono-Regular', Consolas, monospace !important;
      }

      .dark #theme-endspace #notion-article pre.notion-code:not(.language-mermaid) {
        background: #15171b !important;
        color: #e8eaee !important;
        border-color: #2f333c;
      }

      #theme-endspace #notion-article .es-code-frame {
        position: relative;
        width: 100%;
        margin: 1.4rem 0;
        border-radius: 0;
        background: #f6f7f9;
        border: 1px solid #dcdce1;
        border-top: 2px solid #18181b;
        box-shadow:
          0 4px 14px rgba(0, 0, 0, 0.045),
          3px 3px 0 rgba(24, 24, 27, 0.05);
        transition: border-color 0.22s ease, box-shadow 0.22s ease, background-color 0.22s ease;
      }

      .dark #theme-endspace #notion-article .es-code-frame {
        background: #15171b;
        border-color: #2f333c;
        border-top-color: #FBFB45;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.36),
          4px 4px 0 rgba(251, 251, 69, 0.08);
      }

      #theme-endspace #notion-article .es-code-frame::before,
      #theme-endspace #notion-article .es-code-frame::after {
        content: '';
        position: absolute;
        width: 0;
        height: 0;
        opacity: 0;
        pointer-events: none;
        z-index: 15;
        transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
      }

      #theme-endspace #notion-article .es-code-frame::before {
        top: -2px;
        left: -1px;
        border-top: 2px solid #18181b;
        border-left: 2px solid #18181b;
      }

      #theme-endspace #notion-article .es-code-frame::after {
        bottom: -1px;
        right: -1px;
        border-bottom: 2px solid #18181b;
        border-right: 2px solid #18181b;
      }

      .dark #theme-endspace #notion-article .es-code-frame::before {
        border-top-color: #FBFB45;
        border-left-color: #FBFB45;
      }

      .dark #theme-endspace #notion-article .es-code-frame::after {
        border-bottom-color: #FBFB45;
        border-right-color: #FBFB45;
      }

      #theme-endspace #notion-article .es-code-frame:hover::before,
      #theme-endspace #notion-article .es-code-frame:hover::after {
        width: 12px;
        height: 12px;
        opacity: 1;
      }

      #theme-endspace #notion-article .es-code-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        min-height: 38px;
        padding: 0 12px 0 0;
        user-select: none;
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(24, 24, 27, 0.028),
            rgba(24, 24, 27, 0.028) 6px,
            transparent 6px,
            transparent 12px
          ),
          #eceef2;
        border-bottom: 1px solid #dcdce1;
      }

      .dark #theme-endspace #notion-article .es-code-header {
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(255, 255, 255, 0.026),
            rgba(255, 255, 255, 0.026) 6px,
            transparent 6px,
            transparent 12px
          ),
          #212329;
        border-bottom-color: #2f333c;
      }

      #theme-endspace #notion-article .es-code-frame.is-collapsed .es-code-header {
        border-bottom-color: transparent;
      }

      #theme-endspace #notion-article .es-code-header-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      #theme-endspace #notion-article .es-code-badge {
        display: inline-flex;
        align-items: center;
        height: 38px;
        padding: 0 22px 0 14px;
        background: #FBFB45;
        color: #09090b;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        line-height: 1;
        white-space: nowrap;
        clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
      }

      #theme-endspace #notion-article .es-code-meta {
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: 0.06em;
        color: #64748b;
        white-space: nowrap;
      }

      .dark #theme-endspace #notion-article .es-code-meta {
        color: #a1a1aa;
      }

      #theme-endspace #notion-article .es-code-actions {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;
      }

      #theme-endspace #notion-article .es-code-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 24px;
        min-height: 24px !important;
        padding: 0 10px;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        line-height: 1;
        border-radius: 1px;
        background-color: #ffffff;
        border: 1px solid #d4d4d8;
        color: #3f3f46;
        cursor: pointer;
        transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease;
      }

      #theme-endspace #notion-article .es-code-btn:hover {
        background-color: #18181b;
        border-color: #18181b;
        color: #FBFB45;
      }

      #theme-endspace #notion-article .es-code-btn.is-copied {
        background-color: #FBFB45;
        border-color: #18181b;
        color: #09090b;
      }

      html.dark #theme-endspace #notion-article .es-code-btn,
      .dark #theme-endspace #notion-article .es-code-btn {
        background-color: #2c2f37 !important;
        border-color: #3e424d !important;
        color: #e8eaee !important;
      }

      html.dark #theme-endspace #notion-article .es-code-btn:hover,
      .dark #theme-endspace #notion-article .es-code-btn:hover {
        background-color: #FBFB45 !important;
        border-color: #FBFB45 !important;
        color: #09090b !important;
      }

      html.dark #theme-endspace #notion-article .es-code-btn.is-copied,
      .dark #theme-endspace #notion-article .es-code-btn.is-copied {
        background-color: #62F0F5 !important;
        border-color: #62F0F5 !important;
        color: #09090b !important;
      }

      #theme-endspace #notion-article .es-code-body {
        overflow: hidden;
        transition: max-height 0.28s cubic-bezier(0.4, 0, 0.2, 1);
      }

      #theme-endspace #notion-article .es-code-frame .code-toolbar {
        position: relative;
        width: 100%;
        margin: 0 !important;
        padding: 0 !important;
        background: transparent !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
      }

      #theme-endspace #notion-article .es-code-frame .code-toolbar > .toolbar {
        display: none !important;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code {
        display: block !important;
        width: 100% !important;
        margin: 0 !important;
        padding: 15px 18px !important;
        background: transparent !important;
        border: none !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        color: #18181b !important;
        font-family: 'JetBrains Mono', 'Cascadia Code', 'SFMono-Regular', Consolas, monospace !important;
        font-size: 0.86rem !important;
        line-height: 1.7 !important;
        tab-size: 4 !important;
        white-space: pre !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        text-shadow: none !important;
        font-variant-ligatures: contextual;
        font-feature-settings: "liga" 1, "calt" 1;
        scrollbar-width: thin;
        scrollbar-color: #a1a1aa transparent;
      }

      .dark #theme-endspace #notion-article .es-code-frame pre.notion-code {
        color: #e4e4e7 !important;
        scrollbar-color: #3f3f46 transparent;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code.line-numbers {
        padding-left: 3.9em !important;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code::-webkit-scrollbar {
        height: 6px;
        width: 6px;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code::-webkit-scrollbar-track {
        background: transparent;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code::-webkit-scrollbar-thumb {
        background: rgba(24, 24, 27, 0.2);
        border-radius: 0;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code::-webkit-scrollbar-thumb:hover {
        background: #18181b;
      }

      .dark #theme-endspace #notion-article .es-code-frame pre.notion-code::-webkit-scrollbar-thumb {
        background: rgba(161, 161, 170, 0.28);
      }

      .dark #theme-endspace #notion-article .es-code-frame pre.notion-code::-webkit-scrollbar-thumb:hover {
        background: #FBFB45;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code > code {
        display: block !important;
        position: relative;
        width: max-content;
        min-width: 100%;
        padding: 0 18px 0 0 !important;
        margin: 0 !important;
        background: transparent !important;
        color: #18181b !important;
        font-family: inherit !important;
        font-size: inherit !important;
        line-height: inherit !important;
        white-space: pre !important;
        text-shadow: none !important;
        border: none !important;
        box-shadow: none !important;
      }

      .dark #theme-endspace #notion-article .es-code-frame pre.notion-code > code {
        color: #e4e4e7 !important;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code ::selection {
        background: rgba(251, 251, 69, 0.55);
        color: #09090b;
      }

      .dark #theme-endspace #notion-article .es-code-frame pre.notion-code ::selection {
        background: rgba(251, 251, 69, 0.26);
        color: #ffffff;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code.line-numbers .line-numbers-rows {
        position: absolute;
        top: 0;
        left: -3.9em;
        width: 3.1em;
        font-size: 100%;
        line-height: 1.7;
        letter-spacing: 0;
        border-right: 1px solid #e0e2e7;
        pointer-events: none;
        user-select: none;
      }

      .dark #theme-endspace #notion-article .es-code-frame pre.notion-code.line-numbers .line-numbers-rows {
        border-right-color: rgba(251, 251, 69, 0.16);
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code.line-numbers .line-numbers-rows > span {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        height: 1.7em;
        line-height: 1.7em;
        counter-increment: linenumber;
      }

      #theme-endspace #notion-article .es-code-frame pre.notion-code.line-numbers .line-numbers-rows > span::before {
        content: counter(linenumber);
        display: block;
        padding-right: 0.85em;
        text-align: right;
        color: #9ca3af;
        font-size: 0.84em;
        line-height: 1;
      }

      .dark #theme-endspace #notion-article .es-code-frame pre.notion-code.line-numbers .line-numbers-rows > span::before {
        color: #636875;
      }

      #theme-endspace #notion-article .es-code-frame + .notion-asset-caption {
        margin-top: -0.9rem;
        margin-bottom: 1.25rem;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 0.78rem;
        color: var(--endspace-text-muted);
      }

      /* ============================================
         Light Mode Syntax Palette (Industrial Blueprint)
         ============================================ */
      #theme-endspace #notion-article .es-code-frame .token {
        background: transparent !important;
        text-shadow: none !important;
      }
      #theme-endspace #notion-article .es-code-frame .token.comment,
      #theme-endspace #notion-article .es-code-frame .token.prolog,
      #theme-endspace #notion-article .es-code-frame .token.doctype,
      #theme-endspace #notion-article .es-code-frame .token.cdata {
        color: #71717a;
        font-style: italic;
      }
      #theme-endspace #notion-article .es-code-frame .token.punctuation,
      #theme-endspace #notion-article .es-code-frame .token.double-colon {
        color: #64748b;
      }
      #theme-endspace #notion-article .es-code-frame .token.operator,
      #theme-endspace #notion-article .es-code-frame .token.entity,
      #theme-endspace #notion-article .es-code-frame .token.url {
        color: #475569;
      }
      #theme-endspace #notion-article .es-code-frame .token.property,
      #theme-endspace #notion-article .es-code-frame .token.tag,
      #theme-endspace #notion-article .es-code-frame .token.symbol {
        color: #0284c7;
      }
      #theme-endspace #notion-article .es-code-frame .token.boolean,
      #theme-endspace #notion-article .es-code-frame .token.number,
      #theme-endspace #notion-article .es-code-frame .token.constant {
        color: #be123c;
      }
      #theme-endspace #notion-article .es-code-frame .token.string,
      #theme-endspace #notion-article .es-code-frame .token.char,
      #theme-endspace #notion-article .es-code-frame .token.inserted,
      #theme-endspace #notion-article .es-code-frame .token.attr-value {
        color: #15803d;
      }
      #theme-endspace #notion-article .es-code-frame .token.keyword,
      #theme-endspace #notion-article .es-code-frame .token.atrule {
        color: #0369a1;
        font-weight: 600;
      }
      #theme-endspace #notion-article .es-code-frame .token.function,
      #theme-endspace #notion-article .es-code-frame .token.selector,
      #theme-endspace #notion-article .es-code-frame .token.attr-name {
        color: #0f766e;
        font-weight: 600;
      }
      #theme-endspace #notion-article .es-code-frame .token.class-name,
      #theme-endspace #notion-article .es-code-frame .token.builtin,
      #theme-endspace #notion-article .es-code-frame .token.namespace {
        color: #6d28d9;
        font-weight: 500;
      }
      #theme-endspace #notion-article .es-code-frame .token.variable,
      #theme-endspace #notion-article .es-code-frame .token.regex,
      #theme-endspace #notion-article .es-code-frame .token.important {
        color: #c2410c;
      }
      #theme-endspace #notion-article .es-code-frame .token.deleted {
        color: #dc2626;
      }
      #theme-endspace #notion-article .es-code-frame .token.macro {
        color: #18181b;
      }
      #theme-endspace #notion-article .es-code-frame .token.directive,
      #theme-endspace #notion-article .es-code-frame .token.directive-hash {
        color: #b45309;
        font-weight: 600;
      }
      #theme-endspace #notion-article .es-code-frame .token.macro-name,
      #theme-endspace #notion-article .es-code-frame .token.macro > .token.expression {
        color: #9a3412;
        font-weight: 600;
      }
      #theme-endspace #notion-article .es-code-frame .token.macro .token.string {
        color: #15803d;
      }
      #theme-endspace #notion-article .es-code-frame .token.macro .token.comment {
        color: #71717a;
        font-style: italic;
      }
      #theme-endspace #notion-article .es-code-frame .token.bold {
        font-weight: 700;
      }
      #theme-endspace #notion-article .es-code-frame .token.italic {
        font-style: italic;
      }

      /* ============================================
         Dark Mode Syntax Palette (Endfield Cold-Synth)
         ============================================ */
      .dark #theme-endspace #notion-article .es-code-frame .token.comment,
      .dark #theme-endspace #notion-article .es-code-frame .token.prolog,
      .dark #theme-endspace #notion-article .es-code-frame .token.doctype,
      .dark #theme-endspace #notion-article .es-code-frame .token.cdata {
        color: #6b7280;
        font-style: italic;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.punctuation,
      .dark #theme-endspace #notion-article .es-code-frame .token.double-colon {
        color: #8c8c9a;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.operator,
      .dark #theme-endspace #notion-article .es-code-frame .token.entity,
      .dark #theme-endspace #notion-article .es-code-frame .token.url {
        color: #94a3b8;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.property,
      .dark #theme-endspace #notion-article .es-code-frame .token.tag,
      .dark #theme-endspace #notion-article .es-code-frame .token.symbol {
        color: #93c5fd;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.boolean,
      .dark #theme-endspace #notion-article .es-code-frame .token.number,
      .dark #theme-endspace #notion-article .es-code-frame .token.constant {
        color: #fda4af;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.string,
      .dark #theme-endspace #notion-article .es-code-frame .token.char,
      .dark #theme-endspace #notion-article .es-code-frame .token.inserted,
      .dark #theme-endspace #notion-article .es-code-frame .token.attr-value {
        color: #86efac;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.keyword,
      .dark #theme-endspace #notion-article .es-code-frame .token.atrule {
        color: #62f0f5;
        font-weight: 500;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.function,
      .dark #theme-endspace #notion-article .es-code-frame .token.selector,
      .dark #theme-endspace #notion-article .es-code-frame .token.attr-name {
        color: #f3f056;
        font-weight: 500;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.class-name,
      .dark #theme-endspace #notion-article .es-code-frame .token.builtin,
      .dark #theme-endspace #notion-article .es-code-frame .token.namespace {
        color: #c4b5fd;
        font-weight: 500;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.variable,
      .dark #theme-endspace #notion-article .es-code-frame .token.regex,
      .dark #theme-endspace #notion-article .es-code-frame .token.important {
        color: #fdba74;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.deleted {
        color: #f87171;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.macro {
        color: #e4e4e7;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.directive,
      .dark #theme-endspace #notion-article .es-code-frame .token.directive-hash {
        color: #f59e0b;
        font-weight: 600;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.macro-name,
      .dark #theme-endspace #notion-article .es-code-frame .token.macro > .token.expression {
        color: #fbbf24;
        font-weight: 500;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.macro .token.string {
        color: #86efac;
      }
      .dark #theme-endspace #notion-article .es-code-frame .token.macro .token.comment {
        color: #6b7280;
        font-style: italic;
      }

      @media (max-width: 767px) {
        #theme-endspace #notion-article .es-code-header {
          min-height: 34px;
          padding-right: 8px;
        }

        #theme-endspace #notion-article .es-code-badge {
          height: 34px;
          padding: 0 18px 0 11px;
          font-size: 11px;
        }

        #theme-endspace #notion-article .es-code-meta {
          font-size: 11px;
        }

        #theme-endspace #notion-article .es-code-btn {
          height: 24px;
          min-height: 24px !important;
          padding: 0 8px;
          font-size: 11px;
        }

        #theme-endspace #notion-article .es-code-frame pre.notion-code {
          font-size: 0.8rem !important;
          padding: 12px 14px !important;
        }

        #theme-endspace #notion-article .es-code-frame pre.notion-code.line-numbers {
          padding-left: 3.5em !important;
        }

        #theme-endspace #notion-article .es-code-frame pre.notion-code.line-numbers .line-numbers-rows {
          left: -3.5em;
          width: 2.75em;
        }
      }

      /* ============================================
         Image Before / After Compare (Endspace HUD)
         ============================================ */
      #theme-endspace #notion-article .es-compare-frame {
        position: relative;
        width: 100%;
        margin: 1.5rem 0;
        border-radius: 0;
        background: #f6f7f9;
        border: 1px solid #dcdce1;
        border-top: 2px solid #18181b;
        box-shadow:
          0 4px 14px rgba(0, 0, 0, 0.045),
          3px 3px 0 rgba(24, 24, 27, 0.05);
        transition: border-color 0.22s ease, box-shadow 0.22s ease, background-color 0.22s ease;
      }

      html.dark #theme-endspace #notion-article .es-compare-frame,
      .dark #theme-endspace #notion-article .es-compare-frame {
        background: #15171b;
        border-color: #2f333c;
        border-top-color: #FBFB45;
        box-shadow:
          0 8px 24px rgba(0, 0, 0, 0.36),
          4px 4px 0 rgba(251, 251, 69, 0.08);
      }

      #theme-endspace #notion-article .es-compare-frame::before,
      #theme-endspace #notion-article .es-compare-frame::after {
        content: '';
        position: absolute;
        width: 0;
        height: 0;
        opacity: 0;
        pointer-events: none;
        z-index: 15;
        transition: all 0.22s cubic-bezier(0.4, 0, 0.2, 1);
      }

      #theme-endspace #notion-article .es-compare-frame::before {
        top: -2px;
        left: -1px;
        border-top: 2px solid #18181b;
        border-left: 2px solid #18181b;
      }

      #theme-endspace #notion-article .es-compare-frame::after {
        bottom: -1px;
        right: -1px;
        border-bottom: 2px solid #18181b;
        border-right: 2px solid #18181b;
      }

      html.dark #theme-endspace #notion-article .es-compare-frame::before,
      .dark #theme-endspace #notion-article .es-compare-frame::before {
        border-top-color: #FBFB45;
        border-left-color: #FBFB45;
      }

      html.dark #theme-endspace #notion-article .es-compare-frame::after,
      .dark #theme-endspace #notion-article .es-compare-frame::after {
        border-bottom-color: #FBFB45;
        border-right-color: #FBFB45;
      }

      #theme-endspace #notion-article .es-compare-frame:hover::before,
      #theme-endspace #notion-article .es-compare-frame:hover::after,
      #theme-endspace #notion-article .es-compare-frame.is-dragging::before,
      #theme-endspace #notion-article .es-compare-frame.is-dragging::after {
        width: 12px;
        height: 12px;
        opacity: 1;
      }

      #theme-endspace #notion-article .es-compare-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        min-height: 38px;
        padding: 0 12px 0 0;
        user-select: none;
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(24, 24, 27, 0.028),
            rgba(24, 24, 27, 0.028) 6px,
            transparent 6px,
            transparent 12px
          ),
          #eceef2;
        border-bottom: 1px solid #dcdce1;
      }

      html.dark #theme-endspace #notion-article .es-compare-header,
      .dark #theme-endspace #notion-article .es-compare-header {
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(255, 255, 255, 0.026),
            rgba(255, 255, 255, 0.026) 6px,
            transparent 6px,
            transparent 12px
          ),
          #212329;
        border-bottom-color: #2f333c;
      }

      #theme-endspace #notion-article .es-compare-header-left {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        flex: 1;
      }

      #theme-endspace #notion-article .es-compare-badge {
        display: inline-flex;
        align-items: center;
        height: 38px;
        padding: 0 22px 0 14px;
        background: #FBFB45;
        color: #09090b;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        line-height: 1;
        white-space: nowrap;
        flex-shrink: 0;
        clip-path: polygon(0 0, 100% 0, calc(100% - 12px) 100%, 0 100%);
      }

      #theme-endspace #notion-article .es-compare-meta {
        font-family: 'JetBrains Mono', 'Noto Sans SC', 'PingFang SC', sans-serif;
        font-size: 12px;
        font-weight: 500;
        letter-spacing: 0.04em;
        color: #52525b;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }

      html.dark #theme-endspace #notion-article .es-compare-meta,
      .dark #theme-endspace #notion-article .es-compare-meta {
        color: #a1a1aa;
      }

      #theme-endspace #notion-article .es-compare-sep {
        margin: 0 4px;
        opacity: 0.5;
      }

      #theme-endspace #notion-article .es-compare-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      #theme-endspace #notion-article .es-compare-readout {
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 12px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        min-width: 3.1em;
        text-align: right;
        color: #18181b;
      }

      html.dark #theme-endspace #notion-article .es-compare-readout,
      .dark #theme-endspace #notion-article .es-compare-readout {
        color: #FBFB45;
      }

      #theme-endspace #notion-article .es-compare-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 24px;
        min-height: 24px !important;
        padding: 0 10px;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        line-height: 1;
        border-radius: 1px;
        background-color: #ffffff;
        border: 1px solid #d4d4d8;
        color: #3f3f46;
        cursor: pointer;
        transition: opacity 140ms ease;
      }

      #theme-endspace #notion-article .es-compare-btn:disabled {
        opacity: 0.42;
        cursor: default;
      }

      #theme-endspace #notion-article .es-compare-btn:not(:disabled):hover {
        background-color: #18181b;
        border-color: #18181b;
        color: #FBFB45;
      }

      html.dark #theme-endspace #notion-article .es-compare-btn,
      .dark #theme-endspace #notion-article .es-compare-btn {
        background-color: #2c2f37 !important;
        border-color: #3e424d !important;
        color: #e8eaee !important;
      }

      html.dark #theme-endspace #notion-article .es-compare-btn:not(:disabled):hover,
      .dark #theme-endspace #notion-article .es-compare-btn:not(:disabled):hover {
        background-color: #FBFB45 !important;
        border-color: #FBFB45 !important;
        color: #09090b !important;
      }

      #theme-endspace #notion-article .es-compare-stage {
        position: relative;
        width: 100%;
        overflow: hidden;
        user-select: none;
        -webkit-user-select: none;
        touch-action: pan-y;
        cursor: ew-resize;
        line-height: 0;
        background: #141418;
      }

      #theme-endspace #notion-article .es-compare-img {
        display: block;
        width: 100%;
        max-width: 100%;
        margin: 0 !important;
        pointer-events: none;
        user-select: none;
        -webkit-user-drag: none;
      }

      #theme-endspace #notion-article .es-compare-img-after {
        height: auto;
      }

      #theme-endspace #notion-article .es-compare-overlay {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        will-change: clip-path;
      }

      #theme-endspace #notion-article .es-compare-img-before {
        height: 100%;
        object-fit: cover;
        object-position: center;
      }

      #theme-endspace #notion-article .es-compare-tag {
        position: absolute;
        top: 12px;
        z-index: 6;
        pointer-events: none;
        max-width: 42%;
        padding: 5px 10px;
        font-family: 'JetBrains Mono', 'Noto Sans SC', 'PingFang SC', sans-serif;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.05em;
        line-height: 1.25;
        color: #fafafa;
        background: rgba(16, 16, 20, 0.78);
        -webkit-backdrop-filter: blur(6px);
        backdrop-filter: blur(6px);
        border: 1px solid rgba(255, 255, 255, 0.14);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        transition: opacity 160ms ease;
      }

      #theme-endspace #notion-article .es-compare-tag-left {
        left: 12px;
        border-left: 3px solid #FBFB45;
      }

      #theme-endspace #notion-article .es-compare-tag-right {
        right: 12px;
        border-right: 3px solid #62F0F5;
      }

      #theme-endspace #notion-article .es-compare-tag.is-hidden {
        opacity: 0;
      }

      #theme-endspace #notion-article .es-compare-divider {
        position: absolute;
        top: 0;
        bottom: 0;
        width: 0;
        z-index: 10;
        transform: translateX(-50%);
        outline: none;
        cursor: ew-resize;
      }

      #theme-endspace #notion-article .es-compare-line {
        position: absolute;
        top: 0;
        bottom: 0;
        left: -1px;
        width: 2px;
        background: #FBFB45;
        box-shadow:
          0 0 0 1px rgba(9, 9, 11, 0.55),
          0 0 12px rgba(251, 251, 69, 0.35);
        pointer-events: none;
      }

      #theme-endspace #notion-article .es-compare-handle {
        position: absolute;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        width: 38px;
        height: 38px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(16, 16, 20, 0.92);
        color: #FBFB45;
        border: 2px solid #FBFB45;
        box-shadow:
          0 4px 16px rgba(0, 0, 0, 0.45),
          0 0 0 1px rgba(9, 9, 11, 0.65);
        clip-path: polygon(6px 0, 100% 0, 100% calc(100% - 6px), calc(100% - 6px) 100%, 0 100%, 0 6px);
        transition: background-color 140ms ease, color 140ms ease, transform 140ms ease;
      }

      #theme-endspace #notion-article .es-compare-stage:hover .es-compare-handle,
      #theme-endspace #notion-article .es-compare-frame.is-dragging .es-compare-handle,
      #theme-endspace #notion-article .es-compare-divider:focus-visible .es-compare-handle {
        background: #FBFB45;
        color: #09090b;
        transform: translate(-50%, -50%) scale(1.06);
      }

      @media (max-width: 767px) {
        #theme-endspace #notion-article .es-compare-header {
          min-height: 34px;
          padding-right: 8px;
        }

        #theme-endspace #notion-article .es-compare-badge {
          height: 34px;
          padding: 0 18px 0 11px;
          font-size: 11px;
        }

        #theme-endspace #notion-article .es-compare-meta,
        #theme-endspace #notion-article .es-compare-readout {
          font-size: 11px;
        }

        #theme-endspace #notion-article .es-compare-btn {
          height: 24px;
          min-height: 24px !important;
          padding: 0 8px;
          font-size: 11px;
        }

        #theme-endspace #notion-article .es-compare-tag {
          top: 8px;
          padding: 4px 8px;
          font-size: 11px;
        }

        #theme-endspace #notion-article .es-compare-tag-left {
          left: 8px;
        }

        #theme-endspace #notion-article .es-compare-tag-right {
          right: 8px;
        }

        #theme-endspace #notion-article .es-compare-handle {
          width: 32px;
          height: 32px;
        }
      }

      /* ============================================
         Endspace Dark Mode Carbon Surfaces (Canvas & Cards)
         ============================================ */
      html.dark body {
        background-color: #141518;
      }

      html.dark #theme-endspace,
      .dark #theme-endspace {
        background-color: #141518;
        color: #e8eaee;
      }

      html.dark #theme-endspace #article-wrapper,
      .dark #theme-endspace #article-wrapper,
      html.dark #theme-endspace .endspace-frame,
      .dark #theme-endspace .endspace-frame {
        background-color: #1b1d21;
        border: 1px solid #2c2f37;
      }

      /* ============================================
         Endspace Slug-Prefix Series Navigation Panel
         ============================================ */
      #theme-endspace .es-series-frame {
        position: relative;
        margin: 0 0 24px 0;
        border: 1px solid #d8dce3;
        border-top: 2px solid #18181b;
        background: #ffffff;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
      }

      html.dark #theme-endspace .es-series-frame,
      .dark #theme-endspace .es-series-frame {
        border-color: #2f333c;
        border-top-color: #FBFB45;
        background: #1b1d21;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
      }

      #theme-endspace .es-series-header {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        min-height: 38px;
        padding: 0 10px 0 0;
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(24, 24, 27, 0.03),
            rgba(24, 24, 27, 0.03) 6px,
            transparent 6px,
            transparent 12px
          ),
          #eceef2;
        user-select: none;
      }

      html.dark #theme-endspace .es-series-header,
      .dark #theme-endspace .es-series-header {
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(255, 255, 255, 0.028),
            rgba(255, 255, 255, 0.028) 6px,
            transparent 6px,
            transparent 12px
          ),
          #22242a;
      }

      #theme-endspace .es-series-trigger {
        display: flex;
        align-items: center;
        gap: 10px;
        flex: 1;
        min-width: 0;
        min-height: 38px !important;
        padding: 0;
        margin: 0;
        border: 0;
        background: transparent !important;
        text-align: left;
        cursor: pointer;
      }

      #theme-endspace .es-series-badge {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        height: 38px;
        padding: 0 20px 0 14px;
        background: #FBFB45;
        color: #09090b;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.08em;
        line-height: 1;
        clip-path: polygon(0 0, 100% 0, calc(100% - 10px) 100%, 0 100%);
      }

      #theme-endspace .es-series-title {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 13.5px;
        font-weight: 700;
        color: #18181b;
      }

      html.dark #theme-endspace .es-series-title,
      .dark #theme-endspace .es-series-title {
        color: #f4f4f5;
      }

      #theme-endspace .es-series-meta {
        flex-shrink: 0;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: #71717a;
      }

      html.dark #theme-endspace .es-series-meta,
      .dark #theme-endspace .es-series-meta {
        color: #a1a1aa;
      }

      #theme-endspace .es-series-actions {
        display: flex;
        align-items: center;
        flex-shrink: 0;
      }

      #theme-endspace .es-series-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        height: 24px;
        min-height: 24px !important;
        padding: 0 10px;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 11.5px;
        font-weight: 600;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        line-height: 1;
        border-radius: 1px;
        background-color: #ffffff;
        border: 1px solid #d4d4d8;
        color: #3f3f46;
        cursor: pointer;
      }

      #theme-endspace .es-series-btn:hover {
        background-color: #18181b;
        border-color: #18181b;
        color: #FBFB45;
      }

      html.dark #theme-endspace .es-series-btn,
      .dark #theme-endspace .es-series-btn {
        background-color: #2c2f37 !important;
        border-color: #3e424d !important;
        color: #e8eaee !important;
      }

      html.dark #theme-endspace .es-series-btn:hover,
      .dark #theme-endspace .es-series-btn:hover {
        background-color: #FBFB45 !important;
        border-color: #FBFB45 !important;
        color: #09090b !important;
      }

      #theme-endspace .es-series-progress {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        height: 2px;
        background: rgba(24, 24, 27, 0.08);
        pointer-events: none;
      }

      html.dark #theme-endspace .es-series-progress,
      .dark #theme-endspace .es-series-progress {
        background: rgba(255, 255, 255, 0.08);
      }

      #theme-endspace .es-series-progress-fill {
        height: 100%;
        background: #18181b;
      }

      html.dark #theme-endspace .es-series-progress-fill,
      .dark #theme-endspace .es-series-progress-fill {
        background: #FBFB45;
      }

      #theme-endspace .es-series-body {
        position: relative;
        border-top: 1px solid #e0e3e9;
        max-height: 360px;
        overflow-y: auto;
        scrollbar-width: thin;
        scrollbar-color: #c4c9d4 #f2f4f7;
      }

      html.dark #theme-endspace .es-series-body,
      .dark #theme-endspace .es-series-body {
        border-top-color: #2c2f37;
        scrollbar-color: #3e424d #181a1e;
      }

      #theme-endspace .es-series-list {
        list-style: none;
        margin: 0;
        padding: 6px 0;
      }

      #theme-endspace .es-series-item {
        margin: 0;
        padding: 0;
      }

      #theme-endspace .es-series-row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 8px 16px;
        border-left: 3px solid transparent;
        font-size: 13.5px;
        line-height: 1.45;
        color: #3f3f46;
        text-decoration: none;
        transition: border-color 140ms ease, color 140ms ease;
      }

      html.dark #theme-endspace .es-series-row,
      .dark #theme-endspace .es-series-row {
        color: #c4c4cc;
      }

      #theme-endspace .es-series-link,
      #theme-endspace .es-series-link:hover {
        text-decoration: none !important;
      }

      #theme-endspace .es-series-link:hover {
        background: #f4f5f8;
        border-left-color: #18181b;
        color: #09090b;
      }

      html.dark #theme-endspace .es-series-link:hover,
      .dark #theme-endspace .es-series-link:hover {
        background: rgba(251, 251, 69, 0.08);
        border-left-color: #FBFB45;
        color: #fafafa;
      }

      #theme-endspace .es-series-item.is-current .es-series-row {
        background: rgba(251, 251, 69, 0.2);
        border-left-color: #18181b;
        color: #09090b;
        font-weight: 700;
      }

      html.dark #theme-endspace .es-series-item.is-current .es-series-row,
      .dark #theme-endspace .es-series-item.is-current .es-series-row {
        background: rgba(251, 251, 69, 0.13);
        border-left-color: #FBFB45;
        color: #fafafa;
        font-weight: 700;
      }

      #theme-endspace .es-series-num {
        flex-shrink: 0;
        min-width: 28px;
        padding: 1px 5px;
        text-align: center;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 11.5px;
        font-weight: 700;
        color: #71717a;
        background: #eceef2;
        border: 1px solid #d8dce3;
      }

      html.dark #theme-endspace .es-series-num,
      .dark #theme-endspace .es-series-num {
        color: #a6acb8;
        background: #24272e;
        border-color: #353944;
      }

      #theme-endspace .es-series-item.is-current .es-series-num {
        background: #FBFB45;
        border-color: #18181b;
        color: #09090b;
      }

      html.dark #theme-endspace .es-series-item.is-current .es-series-num,
      .dark #theme-endspace .es-series-item.is-current .es-series-num {
        background: #FBFB45;
        border-color: #FBFB45;
        color: #09090b;
      }

      #theme-endspace .es-series-item-title {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      #theme-endspace .es-series-state,
      #theme-endspace .es-series-chip {
        flex-shrink: 0;
        padding: 2px 6px;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 10.5px;
        font-weight: 700;
        letter-spacing: 0.06em;
        line-height: 1.2;
      }

      #theme-endspace .es-series-state {
        background: #18181b;
        color: #FBFB45;
      }

      html.dark #theme-endspace .es-series-state,
      .dark #theme-endspace .es-series-state {
        background: #FBFB45;
        color: #09090b;
      }

      #theme-endspace .es-series-chip {
        border: 1px solid #d4d4d8;
        color: #71717a;
        background: #ffffff;
      }

      html.dark #theme-endspace .es-series-chip,
      .dark #theme-endspace .es-series-chip {
        border-color: #3a3e48;
        color: #a6acb8;
        background: #22242a;
      }

      #theme-endspace .es-series-adj-badge {
        display: inline-flex;
        align-items: center;
        padding: 1px 6px;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 11px;
        font-weight: 700;
        background: #eceef2;
        border: 1px solid #d4d4d8;
        color: #18181b;
      }

      html.dark #theme-endspace .es-series-adj-badge,
      .dark #theme-endspace .es-series-adj-badge {
        background: #24272e;
        border-color: #383c46;
        color: #FBFB45;
      }

      /* ============================================
         Endspace Unified Notion Prose Typography
         Clean, restrained Endfield architectural minimalism
         ============================================ */

      /* H1: Chapter Heading - clean bottom rule with short solid left anchor */
      #theme-endspace #notion-article .notion-h1 {
        margin-top: 2.1em;
        margin-bottom: 0.75em;
        padding-bottom: 0.42em;
        border: 0;
        background: linear-gradient(90deg, #18181b 0 36px, #e2e5eb 36px 100%) left bottom / 100% 2px no-repeat;
        font-weight: 800;
        letter-spacing: -0.015em;
        color: #18181b;
      }

      html.dark #theme-endspace #notion-article .notion-h1,
      .dark #theme-endspace #notion-article .notion-h1 {
        background: linear-gradient(90deg, #FBFB45 0 36px, #2e323c 36px 100%) left bottom / 100% 2px no-repeat;
        color: #f0f2f5;
      }

      /* H2: Section Heading - pure typography + delicate hairline bottom rule */
      #theme-endspace #notion-article .notion-h2 {
        margin-top: 1.85em;
        margin-bottom: 0.7em;
        padding: 0 0 0.32em 0;
        border: 0;
        border-bottom: 1px solid #e6e8ee;
        font-weight: 700;
        letter-spacing: -0.01em;
        color: #18181b;
      }

      html.dark #theme-endspace #notion-article .notion-h2,
      .dark #theme-endspace #notion-article .notion-h2 {
        border-bottom-color: #292d36;
        color: #eceef2;
      }

      /* H3: Sub-section Heading - clean unornamented hierarchy */
      #theme-endspace #notion-article .notion-h3 {
        margin-top: 1.45em;
        margin-bottom: 0.5em;
        padding: 0;
        border: 0;
        font-weight: 650;
        color: #27272a;
      }

      html.dark #theme-endspace #notion-article .notion-h3,
      .dark #theme-endspace #notion-article .notion-h3 {
        color: #dde0e7;
      }

      #theme-endspace #notion-article summary > .notion-h,
      #theme-endspace #notion-article summary > .notion-h1,
      #theme-endspace #notion-article summary > .notion-h2,
      #theme-endspace #notion-article summary > .notion-h3 {
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
      }

      /* Callouts: Clean Flat Industrial Notice Card (semantic tint + crisp 2px top accent) */
      #theme-endspace #notion-article .notion-callout {
        --es-co-accent: #18181b;
        --es-co-bg: #f6f7f9;
        --es-co-border: #dde0e7;
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        width: 100%;
        margin: 18px 0 !important;
        padding: 15px 18px !important;
        border-radius: 0 !important;
        border: 1px solid var(--es-co-border) !important;
        border-top: 2px solid var(--es-co-accent) !important;
        background: var(--es-co-bg) !important;
        color: #27272a !important;
        box-shadow: none;
      }

      html.dark #theme-endspace #notion-article .notion-callout,
      .dark #theme-endspace #notion-article .notion-callout {
        --es-co-accent: #FBFB45;
        --es-co-bg: #202228;
        --es-co-border: #2f333d;
        color: #e6e8ee !important;
      }

      #theme-endspace #notion-article .notion-callout.notion-blue_background_co,
      #theme-endspace #notion-article .notion-callout.notion-blue_background {
        --es-co-accent: #0284c7;
        --es-co-bg: #f2f7fc;
        --es-co-border: #cfe2f3;
      }

      html.dark #theme-endspace #notion-article .notion-callout.notion-blue_background_co,
      html.dark #theme-endspace #notion-article .notion-callout.notion-blue_background,
      .dark #theme-endspace #notion-article .notion-callout.notion-blue_background_co,
      .dark #theme-endspace #notion-article .notion-callout.notion-blue_background {
        --es-co-accent: #38bdf8;
        --es-co-bg: #18212a;
        --es-co-border: #273c50;
      }

      #theme-endspace #notion-article .notion-callout.notion-yellow_background_co,
      #theme-endspace #notion-article .notion-callout.notion-yellow_background {
        --es-co-accent: #ca8a04;
        --es-co-bg: #fcfbe9;
        --es-co-border: #e8e0a8;
      }

      html.dark #theme-endspace #notion-article .notion-callout.notion-yellow_background_co,
      html.dark #theme-endspace #notion-article .notion-callout.notion-yellow_background,
      .dark #theme-endspace #notion-article .notion-callout.notion-yellow_background_co,
      .dark #theme-endspace #notion-article .notion-callout.notion-yellow_background {
        --es-co-accent: #FBFB45;
        --es-co-bg: #232219;
        --es-co-border: #423e21;
      }

      #theme-endspace #notion-article .notion-callout.notion-orange_background_co,
      #theme-endspace #notion-article .notion-callout.notion-orange_background {
        --es-co-accent: #ea580c;
        --es-co-bg: #fff7ed;
        --es-co-border: #fed7aa;
      }

      html.dark #theme-endspace #notion-article .notion-callout.notion-orange_background_co,
      html.dark #theme-endspace #notion-article .notion-callout.notion-orange_background,
      .dark #theme-endspace #notion-article .notion-callout.notion-orange_background_co,
      .dark #theme-endspace #notion-article .notion-callout.notion-orange_background {
        --es-co-accent: #fb923c;
        --es-co-bg: #241d18;
        --es-co-border: #4a3323;
      }

      #theme-endspace #notion-article .notion-callout.notion-red_background_co,
      #theme-endspace #notion-article .notion-callout.notion-red_background,
      #theme-endspace #notion-article .notion-callout.notion-pink_background_co,
      #theme-endspace #notion-article .notion-callout.notion-pink_background {
        --es-co-accent: #dc2626;
        --es-co-bg: #fef2f2;
        --es-co-border: #fecaca;
      }

      html.dark #theme-endspace #notion-article .notion-callout.notion-red_background_co,
      html.dark #theme-endspace #notion-article .notion-callout.notion-red_background,
      html.dark #theme-endspace #notion-article .notion-callout.notion-pink_background_co,
      html.dark #theme-endspace #notion-article .notion-callout.notion-pink_background,
      .dark #theme-endspace #notion-article .notion-callout.notion-red_background_co,
      .dark #theme-endspace #notion-article .notion-callout.notion-red_background,
      .dark #theme-endspace #notion-article .notion-callout.notion-pink_background_co,
      .dark #theme-endspace #notion-article .notion-callout.notion-pink_background {
        --es-co-accent: #f87171;
        --es-co-bg: #24191c;
        --es-co-border: #4c272f;
      }

      #theme-endspace #notion-article .notion-callout.notion-green_background_co,
      #theme-endspace #notion-article .notion-callout.notion-green_background {
        --es-co-accent: #16a34a;
        --es-co-bg: #f0fdf4;
        --es-co-border: #bbf7d0;
      }

      html.dark #theme-endspace #notion-article .notion-callout.notion-green_background_co,
      html.dark #theme-endspace #notion-article .notion-callout.notion-green_background,
      .dark #theme-endspace #notion-article .notion-callout.notion-green_background_co,
      .dark #theme-endspace #notion-article .notion-callout.notion-green_background {
        --es-co-accent: #4ade80;
        --es-co-bg: #17221d;
        --es-co-border: #264333;
      }

      #theme-endspace #notion-article .notion-callout.notion-purple_background_co,
      #theme-endspace #notion-article .notion-callout.notion-purple_background {
        --es-co-accent: #7c3aed;
        --es-co-bg: #f7f4fe;
        --es-co-border: #ddd6fe;
      }

      html.dark #theme-endspace #notion-article .notion-callout.notion-purple_background_co,
      html.dark #theme-endspace #notion-article .notion-callout.notion-purple_background,
      .dark #theme-endspace #notion-article .notion-callout.notion-purple_background_co,
      .dark #theme-endspace #notion-article .notion-callout.notion-purple_background {
        --es-co-accent: #c084fc;
        --es-co-bg: #1f1b29;
        --es-co-border: #3a2e52;
      }

      #theme-endspace #notion-article .notion-callout .notion-page-icon-inline {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 22px;
        height: 22px;
        margin-top: 3px;
        margin-right: 0;
        flex-shrink: 0;
        font-size: 17px;
        line-height: 1;
      }

      #theme-endspace #notion-article .notion-callout .notion-callout-text {
        margin-left: 0 !important;
        min-width: 0;
        flex: 1;
        font-size: 0.96em;
        line-height: 1.75;
        color: #27272a !important;
      }

      html.dark #theme-endspace #notion-article .notion-callout .notion-callout-text,
      html.dark #theme-endspace #notion-article .notion-callout .notion-text,
      .dark #theme-endspace #notion-article .notion-callout .notion-callout-text,
      .dark #theme-endspace #notion-article .notion-callout .notion-text {
        color: #e6e8ee !important;
      }

      /* Quotes: Minimal Engineering Note (frameless + JetBrains Mono terminal chevron >) */
      #theme-endspace #notion-article .notion-quote {
        position: relative;
        display: block;
        width: 100%;
        margin: 16px 0 !important;
        padding: 4px 10px 4px 26px !important;
        border-radius: 0 !important;
        border: 0 !important;
        background: transparent !important;
        color: #52525b !important;
        font-size: 0.95em !important;
        line-height: 1.8;
        white-space: pre-wrap;
        word-break: break-word;
      }

      #theme-endspace #notion-article .notion-quote::before {
        content: '>';
        position: absolute;
        left: 4px;
        top: 5px;
        font-family: 'JetBrains Mono', 'Cascadia Code', Consolas, monospace;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.7;
        color: #71717a;
        pointer-events: none;
      }

      html.dark #theme-endspace #notion-article .notion-quote,
      .dark #theme-endspace #notion-article .notion-quote {
        border: 0 !important;
        background: transparent !important;
        color: #a8aebc !important;
      }

      html.dark #theme-endspace #notion-article .notion-quote::before,
      .dark #theme-endspace #notion-article .notion-quote::before {
        color: rgba(251, 251, 69, 0.8);
      }

      /* Simple Tables */
      #theme-endspace #notion-article table.notion-simple-table {
        display: block !important;
        width: 100% !important;
        max-width: 100% !important;
        margin: 20px 0 !important;
        overflow-x: auto !important;
        overflow-y: hidden;
        white-space: normal !important;
        border: 1px solid #d8dce3 !important;
        border-top: 2px solid #18181b !important;
        background: #ffffff;
        scrollbar-width: thin;
        scrollbar-color: #c4c9d4 #f0f2f5;
      }

      html.dark #theme-endspace #notion-article table.notion-simple-table,
      .dark #theme-endspace #notion-article table.notion-simple-table {
        border-color: #2f333c !important;
        border-top-color: #FBFB45 !important;
        background: #16181c;
        scrollbar-color: #3e424d #181a1e;
      }

      #theme-endspace #notion-article table.notion-simple-table::-webkit-scrollbar {
        height: 6px;
      }

      #theme-endspace #notion-article table.notion-simple-table::-webkit-scrollbar-track {
        background: #f0f2f5;
      }

      #theme-endspace #notion-article table.notion-simple-table::-webkit-scrollbar-thumb {
        background: #c4c9d4;
      }

      html.dark #theme-endspace #notion-article table.notion-simple-table::-webkit-scrollbar-track,
      .dark #theme-endspace #notion-article table.notion-simple-table::-webkit-scrollbar-track {
        background: #181a1e;
      }

      html.dark #theme-endspace #notion-article table.notion-simple-table::-webkit-scrollbar-thumb,
      .dark #theme-endspace #notion-article table.notion-simple-table::-webkit-scrollbar-thumb {
        background: #3e424d;
      }

      #theme-endspace #notion-article table.notion-simple-table > tbody {
        display: table !important;
        width: 100% !important;
        table-layout: auto !important;
        border-collapse: collapse !important;
      }

      #theme-endspace #notion-article table.notion-simple-table > tbody > tr {
        display: table-row !important;
        width: auto !important;
        table-layout: auto !important;
        transition: background-color 120ms ease;
      }

      #theme-endspace #notion-article table.notion-simple-table > tbody > tr:nth-child(even) {
        background: #fafbfc;
      }

      html.dark #theme-endspace #notion-article table.notion-simple-table > tbody > tr:nth-child(even),
      .dark #theme-endspace #notion-article table.notion-simple-table > tbody > tr:nth-child(even) {
        background: rgba(255, 255, 255, 0.02);
      }

      #theme-endspace #notion-article table.notion-simple-table > tbody > tr:hover {
        background: rgba(251, 251, 69, 0.12);
      }

      html.dark #theme-endspace #notion-article table.notion-simple-table > tbody > tr:hover,
      .dark #theme-endspace #notion-article table.notion-simple-table > tbody > tr:hover {
        background: rgba(251, 251, 69, 0.06);
      }

      #theme-endspace #notion-article table.notion-simple-table td {
        display: table-cell !important;
        min-width: 112px;
        padding: 10px 14px !important;
        border: 1px solid #e4e7ec !important;
        font-size: 14px;
        line-height: 1.65;
        vertical-align: top;
        white-space: normal !important;
        overflow-wrap: break-word;
        word-break: normal;
        color: #27272a;
      }

      #theme-endspace #notion-article table.notion-simple-table .notion-inline-code {
        white-space: nowrap;
      }

      html.dark #theme-endspace #notion-article table.notion-simple-table td,
      .dark #theme-endspace #notion-article table.notion-simple-table td {
        border-color: #292c34 !important;
        color: #e4e6ec;
      }

      #theme-endspace #notion-article table.notion-simple-table .notion-simple-table-header-row td,
      #theme-endspace #notion-article table.notion-simple-table .notion-simple-table-header-cell {
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(24, 24, 27, 0.025),
            rgba(24, 24, 27, 0.025) 6px,
            transparent 6px,
            transparent 12px
          ),
          #eceef2 !important;
        font-weight: 700;
        color: #18181b;
        border-bottom: 1.5px solid #cfd4dd !important;
      }

      html.dark #theme-endspace #notion-article table.notion-simple-table .notion-simple-table-header-row td,
      html.dark #theme-endspace #notion-article table.notion-simple-table .notion-simple-table-header-cell,
      .dark #theme-endspace #notion-article table.notion-simple-table .notion-simple-table-header-row td,
      .dark #theme-endspace #notion-article table.notion-simple-table .notion-simple-table-header-cell {
        background:
          repeating-linear-gradient(
            -45deg,
            rgba(255, 255, 255, 0.028),
            rgba(255, 255, 255, 0.028) 6px,
            transparent 6px,
            transparent 12px
          ),
          #22242a !important;
        color: #f0f2f5;
        border-bottom-color: #363a45 !important;
      }

      #theme-endspace #notion-article table.notion-simple-table .notion-simple-table-cell {
        padding: 0 !important;
      }

      /* Math Equations (KaTeX): Quiet, breathable centered paper bay */
      #theme-endspace #notion-article .notion-equation-inline:hover {
        background: transparent !important;
      }

      #theme-endspace #notion-article .notion-equation-inline {
        padding: 0 2px;
        font-size: 0.98em;
      }

      html.dark #theme-endspace #notion-article .notion-equation-inline,
      .dark #theme-endspace #notion-article .notion-equation-inline {
        color: #f0f2f5;
      }

      #theme-endspace #notion-article .notion-equation-block {
        display: block !important;
        width: 100%;
        max-width: 100%;
        margin: 14px 0 !important;
        padding: 14px 20px !important;
        overflow-x: auto !important;
        overflow-y: hidden;
        text-align: center;
        border-radius: 0 !important;
        border: 1px solid #eceef2;
        background: #f8f9fb !important;
        color: #18181b;
        scrollbar-width: thin;
        scrollbar-color: #c4c9d4 #f0f2f5;
      }

      html.dark #theme-endspace #notion-article .notion-equation-block,
      .dark #theme-endspace #notion-article .notion-equation-block {
        border-color: #262932;
        background: rgba(255, 255, 255, 0.025) !important;
        color: #f0f2f5;
        scrollbar-color: #3e424d #181a1e;
      }

      #theme-endspace #notion-article .notion-equation-block:hover {
        background: #f8f9fb !important;
      }

      html.dark #theme-endspace #notion-article .notion-equation-block:hover,
      .dark #theme-endspace #notion-article .notion-equation-block:hover {
        background: rgba(255, 255, 255, 0.025) !important;
      }

      #theme-endspace #notion-article .notion-equation-block::-webkit-scrollbar {
        height: 6px;
      }

      #theme-endspace #notion-article .notion-equation-block::-webkit-scrollbar-track {
        background: #f0f2f5;
      }

      #theme-endspace #notion-article .notion-equation-block::-webkit-scrollbar-thumb {
        background: #c4c9d4;
      }

      html.dark #theme-endspace #notion-article .notion-equation-block::-webkit-scrollbar-track,
      .dark #theme-endspace #notion-article .notion-equation-block::-webkit-scrollbar-track {
        background: #181a1e;
      }

      html.dark #theme-endspace #notion-article .notion-equation-block::-webkit-scrollbar-thumb,
      .dark #theme-endspace #notion-article .notion-equation-block::-webkit-scrollbar-thumb {
        background: #3e424d;
      }

      #theme-endspace #notion-article .notion-equation-block .katex-display {
        margin: 0 !important;
        overflow: visible;
      }

      /* Toggles */
      #theme-endspace #notion-article .notion-toggle {
        width: 100%;
        margin: 12px 0;
        padding: 0 !important;
        border: 1px solid #e0e3e9;
        background: #fafbfc;
      }

      html.dark #theme-endspace #notion-article .notion-toggle,
      .dark #theme-endspace #notion-article .notion-toggle {
        border-color: #2e323b;
        background: #1e2026;
      }

      #theme-endspace #notion-article .notion-toggle > summary {
        padding: 10px 14px;
        font-weight: 600;
        cursor: pointer;
        background: #f2f4f7;
        color: #18181b;
        list-style-position: inside;
      }

      html.dark #theme-endspace #notion-article .notion-toggle > summary,
      .dark #theme-endspace #notion-article .notion-toggle > summary {
        background: #24272e;
        color: #f0f2f5;
      }

      #theme-endspace #notion-article .notion-toggle[open] > summary {
        border-bottom: 1px solid #e0e3e9;
      }

      html.dark #theme-endspace #notion-article .notion-toggle[open] > summary,
      .dark #theme-endspace #notion-article .notion-toggle[open] > summary {
        border-bottom-color: #2e323b;
      }

      #theme-endspace #notion-article .notion-toggle > div {
        margin-left: 0 !important;
        padding: 12px 16px;
      }

      /* Dividers: Minimal clean hairline */
      #theme-endspace #notion-article .notion-hr {
        width: 100%;
        height: 1px;
        margin: 28px 0;
        border: 0 !important;
        background: linear-gradient(90deg, transparent 0%, #dfe2e8 15%, #dfe2e8 85%, transparent 100%);
      }

      html.dark #theme-endspace #notion-article .notion-hr,
      .dark #theme-endspace #notion-article .notion-hr {
        background: linear-gradient(90deg, transparent 0%, #30343e 15%, #30343e 85%, transparent 100%);
      }

      @media (max-width: 767px) {
        #theme-endspace .es-series-header {
          min-height: 34px;
          padding-right: 8px;
        }

        #theme-endspace .es-series-trigger {
          min-height: 34px !important;
          gap: 8px;
        }

        #theme-endspace .es-series-badge {
          height: 34px;
          padding: 0 16px 0 10px;
          font-size: 11px;
        }

        #theme-endspace .es-series-title {
          font-size: 12.5px;
        }

        #theme-endspace .es-series-meta {
          font-size: 11px;
        }

        #theme-endspace .es-series-row {
          padding: 8px 12px;
          gap: 10px;
          font-size: 13px;
        }

        #theme-endspace #notion-article .notion-callout {
          padding: 12px 13px !important;
          gap: 10px;
        }

        #theme-endspace #notion-article .notion-equation-block {
          padding: 12px 14px !important;
        }

        #theme-endspace #notion-article table.notion-simple-table td {
          padding: 8px 10px !important;
          font-size: 13px;
        }
      }
    `}</style>
    </>
  )
}
