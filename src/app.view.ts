export const getLandingPageHtml = (): string => `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>NestJS Enterprise | API Gateway</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg-base: #050505;
            --glass-bg: rgba(20, 20, 20, 0.6);
            --glass-border: rgba(255, 255, 255, 0.08);
            --accent-1: #4ade80;
            --accent-2: #3b82f6;
            --accent-3: #8b5cf6;
            --text-primary: #f8fafc;
            --text-secondary: #94a3b8;
            --text-tertiary: #64748b;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Outfit', sans-serif;
            background-color: var(--bg-base);
            color: var(--text-primary);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
            position: relative;
        }

        /* Complex Animated Mesh Gradient Background */
        .mesh-bg {
            position: absolute;
            inset: -20%;
            z-index: 0;
            background: 
                radial-gradient(circle at 15% 50%, rgba(74, 222, 128, 0.15), transparent 40%),
                radial-gradient(circle at 85% 30%, rgba(59, 130, 246, 0.15), transparent 40%),
                radial-gradient(circle at 50% 80%, rgba(139, 92, 246, 0.15), transparent 40%);
            filter: blur(60px);
            animation: mesh-morph 15s ease-in-out infinite alternate;
        }

        @keyframes mesh-morph {
            0% { transform: rotate(0deg) scale(1); }
            50% { transform: rotate(2deg) scale(1.05); }
            100% { transform: rotate(-2deg) scale(0.95); }
        }

        /* Grid Pattern Overlay */
        .grid-overlay {
            position: absolute;
            inset: 0;
            z-index: 1;
            background-image: 
                linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px);
            background-size: 50px 50px;
            mask-image: radial-gradient(circle at center, black 40%, transparent 80%);
            -webkit-mask-image: radial-gradient(circle at center, black 40%, transparent 80%);
        }

        .main-container {
            position: relative;
            z-index: 10;
            width: 100%;
            max-width: 900px;
            padding: 2rem;
            display: flex;
            flex-direction: column;
            gap: 2.5rem;
            animation: fade-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes fade-up {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* Hero Section */
        .header {
            text-align: center;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1.25rem;
        }

        .status-pill {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            padding: 0.5rem 1.25rem;
            background: rgba(74, 222, 128, 0.1);
            border: 1px solid rgba(74, 222, 128, 0.2);
            border-radius: 9999px;
            font-size: 0.875rem;
            font-weight: 500;
            color: var(--accent-1);
            box-shadow: 0 0 20px rgba(74, 222, 128, 0.1);
            animation: pulse-glow 3s infinite;
        }

        .status-dot {
            width: 8px;
            height: 8px;
            background: var(--accent-1);
            border-radius: 50%;
            box-shadow: 0 0 10px var(--accent-1);
            animation: blink 2s infinite;
        }

        @keyframes pulse-glow {
            0%, 100% { box-shadow: 0 0 20px rgba(74, 222, 128, 0.1); }
            50% { box-shadow: 0 0 30px rgba(74, 222, 128, 0.3); }
        }
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.4; }
        }

        h1 {
            font-size: clamp(2.5rem, 5vw, 4.5rem);
            font-weight: 800;
            line-height: 1;
            letter-spacing: -0.02em;
            background: linear-gradient(180deg, #ffffff 0%, #94a3b8 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .subtitle {
            font-size: 1.125rem;
            color: var(--text-secondary);
            max-width: 600px;
            line-height: 1.6;
        }

        /* Interactive Cards Grid */
        .cards-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            gap: 1.5rem;
        }

        .card {
            background: var(--glass-bg);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid var(--glass-border);
            border-radius: 20px;
            padding: 2rem;
            text-decoration: none;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            position: relative;
            overflow: hidden;
            group: group;
        }

        .card::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: linear-gradient(135deg, rgba(255,255,255,0.1) 0%, transparent 100%);
            opacity: 0;
            transition: opacity 0.4s;
        }

        .card:hover {
            transform: translateY(-8px) scale(1.02);
            border-color: rgba(255,255,255,0.2);
            box-shadow: 0 20px 40px rgba(0,0,0,0.4), 
                        inset 0 1px 0 rgba(255,255,255,0.1);
        }
        
        .card:hover::before {
            opacity: 1;
        }

        .card-icon {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            margin-bottom: 0.5rem;
        }

        .card-docs .card-icon { background: rgba(59, 130, 246, 0.1); color: var(--accent-2); }
        .card-health .card-icon { background: rgba(74, 222, 128, 0.1); color: var(--accent-1); }
        .card-metrics .card-icon { background: rgba(139, 92, 246, 0.1); color: var(--accent-3); }

        .card h2 {
            font-size: 1.25rem;
            font-weight: 600;
            color: var(--text-primary);
        }

        .card p {
            font-size: 0.875rem;
            color: var(--text-secondary);
            line-height: 1.5;
            flex-grow: 1;
        }

        .card-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-top: 0.5rem;
            font-size: 0.875rem;
            font-weight: 500;
            font-family: 'Space Mono', monospace;
        }

        .card-docs .card-footer { color: var(--accent-2); }
        .card-health .card-footer { color: var(--accent-1); }
        .card-metrics .card-footer { color: var(--accent-3); }

        .arrow {
            transition: transform 0.3s;
        }
        .card:hover .arrow {
            transform: translateX(5px);
        }

        /* Terminal Window */
        .terminal-wrapper {
            background: rgba(0, 0, 0, 0.6);
            border: 1px solid var(--glass-border);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 20px 40px rgba(0,0,0,0.5);
            backdrop-filter: blur(12px);
        }

        .terminal-header {
            background: rgba(255,255,255,0.03);
            padding: 0.75rem 1.25rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            border-bottom: 1px solid var(--glass-border);
        }

        .window-controls {
            display: flex;
            gap: 8px;
        }

        .control { width: 12px; height: 12px; border-radius: 50%; }
        .close { background: #ef4444; }
        .min { background: #f59e0b; }
        .max { background: #10b981; }

        .terminal-title {
            font-family: 'Space Mono', monospace;
            font-size: 0.75rem;
            color: var(--text-tertiary);
        }

        .terminal-body {
            padding: 1.5rem;
            font-family: 'Space Mono', monospace;
            font-size: 0.875rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            cursor: pointer;
            position: relative;
        }
        
        .terminal-body:hover .copy-hint {
            opacity: 1;
            transform: translateY(0);
        }

        .code-line {
            color: var(--text-secondary);
            display: flex;
            align-items: center;
            gap: 1rem;
        }

        .prompt {
            color: var(--accent-3);
        }

        .command {
            color: var(--accent-1);
        }

        .url {
            color: var(--text-primary);
        }

        .copy-hint {
            background: rgba(255,255,255,0.1);
            color: #fff;
            padding: 0.25rem 0.75rem;
            border-radius: 6px;
            font-size: 0.75rem;
            font-family: 'Outfit', sans-serif;
            opacity: 0;
            transform: translateY(5px);
            transition: all 0.2s;
        }

        /* Notification */
        .toast {
            position: fixed;
            bottom: 2rem;
            left: 50%;
            transform: translateX(-50%) translateY(100px);
            background: var(--text-primary);
            color: var(--bg-base);
            padding: 0.75rem 1.5rem;
            border-radius: 50px;
            font-weight: 600;
            font-size: 0.875rem;
            opacity: 0;
            transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
            z-index: 100;
            box-shadow: 0 10px 30px rgba(255,255,255,0.2);
        }

        .toast.show {
            transform: translateX(-50%) translateY(0);
            opacity: 1;
        }

        @media (max-width: 768px) {
            .cards-grid { grid-template-columns: 1fr; }
            h1 { font-size: 2.5rem; }
            .main-container { padding: 1.5rem; }
            .code-line { flex-direction: column; align-items: flex-start; gap: 0.5rem;}
        }
    </style>
</head>
<body>
    <div class="mesh-bg"></div>
    <div class="grid-overlay"></div>

    <div class="main-container">
        <header class="header">
            <div class="status-pill">
                <div class="status-dot"></div>
                Gateway Online
            </div>
            <h1>API Gateway</h1>
            <p class="subtitle">
                High-performance enterprise backend architecture. Navigate to the documentation or monitor system health metrics below.
            </p>
        </header>

        <div class="cards-grid">
            <a href="/api/docs" class="card card-docs">
                <div class="card-icon">📚</div>
                <h2>API Documentation</h2>
                <p>Interactive Swagger OpenAPI documentation to explore endpoints, schemas, and test requests.</p>
                <div class="card-footer">
                    <span>/api/docs</span>
                    <span class="arrow">→</span>
                </div>
            </a>

            <a href="/api/v1/health" class="card card-health">
                <div class="card-icon">⚡️</div>
                <h2>System Health</h2>
                <p>Real-time status of database connections, memory usage, and core microservices.</p>
                <div class="card-footer">
                    <span>/api/v1/health</span>
                    <span class="arrow">→</span>
                </div>
            </a>
            
            <a href="https://docs.nestjs.com" target="_blank" class="card card-metrics">
                <div class="card-icon">🚀</div>
                <h2>NestJS Guides</h2>
                <p>Official NestJS framework documentation for advanced patterns and scaling techniques.</p>
                <div class="card-footer">
                    <span>docs.nestjs.com</span>
                    <span class="arrow">↗</span>
                </div>
            </a>
        </div>

        <div class="terminal-wrapper" onclick="copyCommand()">
            <div class="terminal-header">
                <div class="window-controls">
                    <div class="control close"></div>
                    <div class="control min"></div>
                    <div class="control max"></div>
                </div>
                <div class="terminal-title">bash — curl</div>
            </div>
            <div class="terminal-body">
                <div class="code-line">
                    <span class="prompt">~</span>
                    <span class="command">curl</span>
                    <span class="url">-X GET http://localhost:3000/api/v1/health</span>
                </div>
                <div class="copy-hint" id="copyHint">Click to copy</div>
            </div>
        </div>
    </div>

    <div class="toast" id="toast">Copied to clipboard!</div>

    <script>
        function copyCommand() {
            const command = 'curl -X GET http://localhost:3000/api/v1/health';
            navigator.clipboard.writeText(command).then(() => {
                const toast = document.getElementById('toast');
                const hint = document.getElementById('copyHint');
                
                hint.innerText = 'Copied!';
                toast.classList.add('show');
                
                setTimeout(() => {
                    toast.classList.remove('show');
                    hint.innerText = 'Click to copy';
                }, 2500);
            });
        }
    </script>
</body>
</html>
`;
