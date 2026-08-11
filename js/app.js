/* ==========================================================================
   GUNDAMMA CALCULATOR - Main UI Controller & Event Handlers
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // DOM Elements
  const exprDisplay = document.getElementById('exprDisplay');
  const resDisplay = document.getElementById('resDisplay');
  const historyList = document.getElementById('historyList');
  const angleIndicator = document.getElementById('angleIndicator');
  const memIndicator = document.getElementById('memIndicator');
  const navTabs = document.querySelectorAll('.nav-tab');
  const viewContainer = document.getElementById('viewContent');

  let currentExpression = '';
  let activeView = 'basic';
  let historyData = [];
  let formatMode = 'STD'; // STD, SCI, ENG, FRAC

  // Init App
  initTheme();
  setupKeypad();
  setupKeyboardListeners();
  renderView('basic');

  // --- View Renderer ---
  function renderView(viewName) {
    activeView = viewName;
    navTabs.forEach(tab => {
      tab.classList.toggle('active', tab.dataset.view === viewName);
    });

    if (viewName === 'basic' || viewName === 'scientific') {
      viewContainer.innerHTML = getCalculatorKeypadHTML(viewName);
      setupKeypad();
    } else if (viewName === 'graphing') {
      viewContainer.innerHTML = getGraphingStudioHTML();
      setTimeout(() => {
        window.grapher = new window.GundammaGraphingEngine('graphCanvas');
      }, 50);
    } else if (viewName === 'solver') {
      viewContainer.innerHTML = getSolverHTML();
    } else if (viewName === 'calculus') {
      viewContainer.innerHTML = getCalculusHTML();
    } else if (viewName === 'matrix') {
      viewContainer.innerHTML = getMatrixHTML();
    } else if (viewName === 'programmer') {
      viewContainer.innerHTML = getProgrammerHTML();
    } else if (viewName === 'converter') {
      viewContainer.innerHTML = getConverterHTML();
    } else if (viewName === 'finance') {
      viewContainer.innerHTML = getFinanceHTML();
    } else if (viewName === 'science') {
      viewContainer.innerHTML = getScienceHTML();
    } else if (viewName === 'statistics') {
      viewContainer.innerHTML = getStatisticsHTML();
    } else if (viewName === 'uncertainty') {
      viewContainer.innerHTML = getUncertaintyHTML();
    } else if (viewName === 'formulas') {
      viewContainer.innerHTML = getFormulasHTML();
    } else if (viewName === 'education') {
      viewContainer.innerHTML = getEducationHTML();
    } else if (viewName === 'ai') {
      viewContainer.innerHTML = getAIHTML();
    }
  }

  // Nav Tab Click Handlers
  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      renderView(tab.dataset.view);
    });
  });

  // --- Keypad Generator ---
  function getCalculatorKeypadHTML(mode) {
    return `
      <div class="keypad-tabs">
        <button class="keypad-tab-btn ${mode === 'basic' ? 'active' : ''}" onclick="window.gundammaApp.switchKeypad('basic')">🧮 Basic Ops</button>
        <button class="keypad-tab-btn ${mode === 'scientific' ? 'active' : ''}" onclick="window.gundammaApp.switchKeypad('scientific')">🔬 Scientific & Functions</button>
        <button class="keypad-tab-btn" onclick="window.gundammaApp.switchKeypad('trig')">📐 Trigonometry</button>
        <button class="keypad-tab-btn" onclick="window.gundammaApp.switchKeypad('const')">⚡ Constants Library</button>
      </div>

      <div class="keypad-grid animate-fade">
        <button class="calc-btn clear" onclick="window.gundammaApp.handleInput('AC')">AC</button>
        <button class="calc-btn clear" onclick="window.gundammaApp.handleInput('DEL')">⌫</button>
        <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('(')">(</button>
        <button class="calc-btn fn" onclick="window.gundammaApp.handleInput(')')">)</button>
        <button class="calc-btn op" onclick="window.gundammaApp.handleInput('÷')">÷</button>

        ${mode === 'scientific' ? `
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('sin(')">sin</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('cos(')">cos</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('tan(')">tan</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('^')">xʸ</button>
          <button class="calc-btn op" onclick="window.gundammaApp.handleInput('×')">×</button>
          
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('log(')">log₁₀</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('ln(')">ln</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('sqrt(')">√x</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('!')">n!</button>
          <button class="calc-btn op" onclick="window.gundammaApp.handleInput('−')">−</button>
        ` : `
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('^2')">x²</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('sqrt(')">√x</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('%')">%</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('^')">xʸ</button>
          <button class="calc-btn op" onclick="window.gundammaApp.handleInput('×')">×</button>

          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('1/')">1/x</button>
          <button class="calc-btn const" onclick="window.gundammaApp.handleInput('π')">π</button>
          <button class="calc-btn const" onclick="window.gundammaApp.handleInput('e')">e</button>
          <button class="calc-btn fn" onclick="window.gundammaApp.handleInput('abs(')">|x|</button>
          <button class="calc-btn op" onclick="window.gundammaApp.handleInput('−')">−</button>
        `}

        <button class="calc-btn" onclick="window.gundammaApp.handleInput('7')">7</button>
        <button class="calc-btn" onclick="window.gundammaApp.handleInput('8')">8</button>
        <button class="calc-btn" onclick="window.gundammaApp.handleInput('9')">9</button>
        <button class="calc-btn op" onclick="window.gundammaApp.handleInput('+')">+</button>
        <button class="calc-btn fn" onclick="window.gundammaApp.handleMemory('M+')">M+</button>

        <button class="calc-btn" onclick="window.gundammaApp.handleInput('4')">4</button>
        <button class="calc-btn" onclick="window.gundammaApp.handleInput('5')">5</button>
        <button class="calc-btn" onclick="window.gundammaApp.handleInput('6')">6</button>
        <button class="calc-btn const" onclick="window.gundammaApp.handleInput('ans')">ans</button>
        <button class="calc-btn fn" onclick="window.gundammaApp.handleMemory('MR')">MR</button>

        <button class="calc-btn" onclick="window.gundammaApp.handleInput('1')">1</button>
        <button class="calc-btn" onclick="window.gundammaApp.handleInput('2')">2</button>
        <button class="calc-btn" onclick="window.gundammaApp.handleInput('3')">3</button>
        <button class="calc-btn equals" onclick="window.gundammaApp.calculate()">=</button>

        <button class="calc-btn" onclick="window.gundammaApp.handleInput('0')">0</button>
        <button class="calc-btn" onclick="window.gundammaApp.handleInput('.')">.</button>
        <button class="calc-btn" onclick="window.gundammaApp.handleInput('±')">±</button>
      </div>
    `;
  }

  // --- Dynamic Dashboard Views ---
  function getGraphingStudioHTML() {
    return `
      <div class="animate-fade">
        <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 12px; flex-wrap: wrap;">
          <input type="text" id="graphExpr1" class="input-field" value="sin(x)" placeholder="y = f(x)" style="flex: 1;">
          <button class="btn-primary" onclick="window.gundammaApp.updateGraph()">📈 Plot Curve</button>
          <button class="btn-secondary" onclick="window.grapher.zoom(0.8)">🔍 Zoom In</button>
          <button class="btn-secondary" onclick="window.grapher.zoom(1.25)">🔍 Zoom Out</button>
          <button class="btn-secondary" onclick="window.grapher.resetView()">🔄 Reset</button>
        </div>
        <div class="canvas-container">
          <canvas id="graphCanvas"></canvas>
        </div>
      </div>
    `;
  }

  function getSolverHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-cyan); margin-bottom: 12px;">📐 Polynomial & Systems Solver</h3>
        <div class="form-group">
          <label class="form-label">Select Equation Type</label>
          <select id="solverType" class="select-field" onchange="window.gundammaApp.toggleSolverForm()">
            <option value="quad">Quadratic Equation (ax² + bx + c = 0)</option>
            <option value="linear">Linear Equation (ax + b = c)</option>
            <option value="2x2">2×2 System of Linear Equations</option>
          </select>
        </div>
        <div id="solverInputs" class="grid-3">
          <input type="number" id="coeffA" class="input-field" placeholder="a (e.g. 2)" value="2">
          <input type="number" id="coeffB" class="input-field" placeholder="b (e.g. 5)" value="5">
          <input type="number" id="coeffC" class="input-field" placeholder="c (e.g. -3)" value="-3">
        </div>
        <button class="btn-primary" style="margin-top: 14px;" onclick="window.gundammaApp.solveEquation()">⚡ Solve Equation</button>
        <div id="solverOutput"></div>
      </div>
    `;
  }

  function getCalculusHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-purple); margin-bottom: 12px;">∫ Calculus & Numerical Studio</h3>
        <div class="grid-2">
          <div class="card-panel">
            <h4 style="color: var(--accent-cyan); margin-bottom: 8px;">Numerical Derivative f'(x)</h4>
            <div class="form-group"><input type="text" id="calcDiffExpr" class="input-field" value="x^3 + 5*x" placeholder="f(x)"></div>
            <div class="form-group"><input type="number" id="calcDiffX" class="input-field" value="2" placeholder="x value"></div>
            <button class="btn-primary" onclick="window.gundammaApp.computeDerivative()">Compute Derivative</button>
            <div id="diffResult" style="margin-top: 10px; font-family: var(--font-mono); color: var(--accent-cyan);"></div>
          </div>
          <div class="card-panel">
            <h4 style="color: var(--accent-cyan); margin-bottom: 8px;">Definite Integral ∫ f(x) dx</h4>
            <div class="form-group"><input type="text" id="calcIntExpr" class="input-field" value="sin(x)" placeholder="f(x)"></div>
            <div class="grid-2">
              <input type="number" id="calcIntA" class="input-field" value="0" placeholder="Lower bound a">
              <input type="number" id="calcIntB" class="input-field" value="3.14159" placeholder="Upper bound b">
            </div>
            <button class="btn-primary" style="margin-top: 8px;" onclick="window.gundammaApp.computeIntegral()">Compute Integral</button>
            <div id="intResult" style="margin-top: 10px; font-family: var(--font-mono); color: var(--accent-cyan);"></div>
          </div>
        </div>
      </div>
    `;
  }

  function getMatrixHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-amber); margin-bottom: 12px;">🧮 2×2 Matrix Operations</h3>
        <div class="grid-2">
          <div class="card-panel">
            <h4>Matrix A</h4>
            <div class="grid-2" style="margin-top: 8px;">
              <input type="number" id="mA00" class="input-field" value="1">
              <input type="number" id="mA01" class="input-field" value="2">
              <input type="number" id="mA10" class="input-field" value="3">
              <input type="number" id="mA11" class="input-field" value="4">
            </div>
          </div>
          <div class="card-panel">
            <h4>Matrix B</h4>
            <div class="grid-2" style="margin-top: 8px;">
              <input type="number" id="mB00" class="input-field" value="5">
              <input type="number" id="mB01" class="input-field" value="6">
              <input type="number" id="mB10" class="input-field" value="7">
              <input type="number" id="mB11" class="input-field" value="8">
            </div>
          </div>
        </div>
        <div style="display: flex; gap: 8px; margin-top: 12px; flex-wrap: wrap;">
          <button class="btn-primary" onclick="window.gundammaApp.calcMatrix('add')">A + B</button>
          <button class="btn-primary" onclick="window.gundammaApp.calcMatrix('sub')">A - B</button>
          <button class="btn-primary" onclick="window.gundammaApp.calcMatrix('mult')">A × B</button>
          <button class="btn-secondary" onclick="window.gundammaApp.calcMatrix('detA')">det(A)</button>
          <button class="btn-secondary" onclick="window.gundammaApp.calcMatrix('invA')">inv(A)</button>
        </div>
        <div id="matrixOutput" style="margin-top: 14px; font-family: var(--font-mono); color: var(--accent-cyan);"></div>
      </div>
    `;
  }

  function getProgrammerHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-emerald); margin-bottom: 12px;">💻 Base & Bitwise Converter</h3>
        <div class="form-group">
          <label class="form-label">Input Decimal Number</label>
          <input type="number" id="progDecInput" class="input-field" value="255" oninput="window.gundammaApp.updateProgrammerBases()">
        </div>
        <div class="grid-2" style="margin-top: 12px;">
          <div class="card-panel"><span style="color: var(--text-muted);">DECIMAL:</span> <strong id="progDec" style="color: var(--accent-cyan); font-family: var(--font-mono);">255</strong></div>
          <div class="card-panel"><span style="color: var(--text-muted);">BINARY:</span> <strong id="progBin" style="color: var(--accent-cyan); font-family: var(--font-mono);">11111111</strong></div>
          <div class="card-panel"><span style="color: var(--text-muted);">HEXADECIMAL:</span> <strong id="progHex" style="color: var(--accent-cyan); font-family: var(--font-mono);">FF</strong></div>
          <div class="card-panel"><span style="color: var(--text-muted);">OCTAL:</span> <strong id="progOct" style="color: var(--accent-cyan); font-family: var(--font-mono);">377</strong></div>
        </div>
      </div>
    `;
  }

  function getConverterHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-blue); margin-bottom: 12px;">📏 Unit & Currency Converter</h3>
        <div class="form-group">
          <label class="form-label">Category</label>
          <select id="convCategory" class="select-field" onchange="window.gundammaApp.updateConverterUnits()">
            <option value="length">Length</option>
            <option value="mass">Weight / Mass</option>
            <option value="temperature">Temperature</option>
            <option value="currency">Live Currency</option>
          </select>
        </div>
        <div class="grid-3">
          <input type="number" id="convVal" class="input-field" value="100" oninput="window.gundammaApp.convertUnitsNow()">
          <select id="convFrom" class="select-field" onchange="window.gundammaApp.convertUnitsNow()"></select>
          <select id="convTo" class="select-field" onchange="window.gundammaApp.convertUnitsNow()"></select>
        </div>
        <div id="convResult" style="margin-top: 16px; font-size: 1.4rem; font-family: var(--font-mono); color: var(--accent-cyan); text-align: center;"></div>
      </div>
    `;
  }

  function getFinanceHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-amber); margin-bottom: 12px;">💰 Financial EMI & Investment Studio</h3>
        <div class="grid-3">
          <div class="form-group"><label class="form-label">Loan Amount (₹/$)</label><input type="number" id="finP" class="input-field" value="500000"></div>
          <div class="form-group"><label class="form-label">Interest Rate (%)</label><input type="number" id="finR" class="input-field" value="8.5" step="0.1"></div>
          <div class="form-group"><label class="form-label">Tenure (Years)</label><input type="number" id="finY" class="input-field" value="5"></div>
        </div>
        <button class="btn-primary" onclick="window.gundammaApp.computeEMI()">⚡ Calculate EMI</button>
        <div id="finOutput" style="margin-top: 14px;"></div>
      </div>
    `;
  }

  function getScienceHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-emerald); margin-bottom: 12px;">🧪 Chemistry & Biology Tools</h3>
        <div class="grid-2">
          <div class="card-panel">
            <h4>Molar Mass Calculator</h4>
            <div class="form-group"><input type="text" id="chemFormula" class="input-field" value="H2SO4" placeholder="Chemical Formula e.g. H2SO4"></div>
            <button class="btn-primary" onclick="window.gundammaApp.computeMolarMass()">Compute Molar Mass</button>
            <div id="molarOutput" style="margin-top: 10px; font-family: var(--font-mono); color: var(--accent-cyan);"></div>
          </div>
          <div class="card-panel">
            <h4>DNA Reverse Complement</h4>
            <div class="form-group"><input type="text" id="dnaSeq" class="input-field" value="ATGCGATCG" placeholder="DNA Sequence"></div>
            <button class="btn-primary" onclick="window.gundammaApp.computeDNA()">Translate & Complement</button>
            <div id="dnaOutput" style="margin-top: 10px; font-family: var(--font-mono); color: var(--accent-cyan);"></div>
          </div>
        </div>
      </div>
    `;
  }

  function getStatisticsHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-cyan); margin-bottom: 12px;">📊 Statistics & Dataset Analyzer</h3>
        <div class="form-group">
          <label class="form-label">Enter Dataset (comma or space separated values)</label>
          <input type="text" id="statsInput" class="input-field" value="12, 15, 18, 22, 25, 30, 35, 40">
        </div>
        <button class="btn-primary" onclick="window.gundammaApp.computeStats()">Compute Statistics</button>
        <div id="statsOutput" style="margin-top: 14px;"></div>
      </div>
    `;
  }

  function getUncertaintyHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-rose); margin-bottom: 12px;">🔬 Error & Uncertainty Propagation</h3>
        <div class="grid-2">
          <div class="form-group"><label class="form-label">Measurement X ± dx</label><input type="number" id="uncX" class="input-field" value="25.4"><input type="number" id="uncDX" class="input-field" value="0.2" style="margin-top: 4px;"></div>
          <div class="form-group"><label class="form-label">Measurement Y ± dy</label><input type="number" id="uncY" class="input-field" value="10.1"><input type="number" id="uncDY" class="input-field" value="0.1" style="margin-top: 4px;"></div>
        </div>
        <div style="display: flex; gap: 8px; margin-top: 10px;">
          <button class="btn-primary" onclick="window.gundammaApp.computeUncertainty('add')">Add (X + Y)</button>
          <button class="btn-primary" onclick="window.gundammaApp.computeUncertainty('mult')">Multiply (X × Y)</button>
        </div>
        <div id="uncOutput" style="margin-top: 14px; font-family: var(--font-mono); color: var(--accent-cyan); font-size: 1.2rem;"></div>
      </div>
    `;
  }

  function getFormulasHTML() {
    let items = window.gundammaEducationAIEngine.formulaLibrary.map(item => `
      <div class="card-panel" style="margin-bottom: 10px;">
        <span style="font-size: 0.75rem; color: var(--accent-cyan); font-weight: 700;">${item.category}</span>
        <h4 style="color: var(--text-main);">${item.title}</h4>
        <div style="font-family: var(--font-mono); color: var(--accent-amber); margin: 6px 0;">${item.formula}</div>
      </div>
    `).join('');

    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-amber); margin-bottom: 12px;">📚 Interactive Formula Library</h3>
        <div class="grid-2">${items}</div>
      </div>
    `;
  }

  function getEducationHTML() {
    let quizzes = window.gundammaEducationAIEngine.quizzes.map((q, idx) => `
      <div class="card-panel" style="margin-bottom: 12px;">
        <h4 style="color: var(--accent-cyan);">Question ${idx + 1}: ${q.question}</h4>
        <button class="btn-secondary" style="margin-top: 8px;" onclick="document.getElementById('qAns_${idx}').style.display='block'">Show Answer & Explanation</button>
        <div id="qAns_${idx}" style="display: none; margin-top: 8px;" class="step-card">
          <strong>Answer: ${q.answer}</strong>
          <p>${q.explanation}</p>
        </div>
      </div>
    `).join('');

    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-purple); margin-bottom: 12px;">🎓 Education & Practice Quiz Studio</h3>
        ${quizzes}
      </div>
    `;
  }

  function getAIHTML() {
    return `
      <div class="animate-fade">
        <h3 style="color: var(--accent-cyan); margin-bottom: 12px;">🤖 Smart AI Natural Language Calculator</h3>
        <div class="form-group">
          <label class="form-label">Ask any math, loan, conversion or physics question in plain English:</label>
          <input type="text" id="aiInput" class="input-field" placeholder="e.g. Calculate EMI for ₹5 lakh at 9% for 5 years" value="Calculate EMI for ₹5 lakh at 9% for 5 years">
        </div>
        <button class="btn-primary" onclick="window.gundammaApp.processAI()">✨ Solve with AI</button>
        <div id="aiOutput" style="margin-top: 14px;"></div>
      </div>
    `;
  }

  // --- Keyboard & Keypad Input Engine ---
  function setupKeypad() {}

  function handleInput(val) {
    if (val === 'AC') {
      currentExpression = '';
      resDisplay.innerText = '0';
      exprDisplay.innerText = '';
    } else if (val === 'DEL') {
      currentExpression = currentExpression.slice(0, -1);
      exprDisplay.innerText = currentExpression;
    } else {
      currentExpression += val;
      exprDisplay.innerText = currentExpression;
    }
  }

  function calculate() {
    try {
      let res = window.gundammaEngine.evaluate(currentExpression);
      let formatted = res;

      if (formatMode === 'SCI') formatted = window.gundammaEngine.formatScientific(res);
      else if (formatMode === 'ENG') formatted = window.gundammaEngine.formatEngineering(res);
      else if (formatMode === 'FRAC') formatted = window.gundammaEngine.toFraction(res);

      resDisplay.innerText = formatted;
      addHistory(currentExpression, formatted);
    } catch (e) {
      resDisplay.innerText = "Syntax Error";
    }
  }

  function addHistory(expr, res) {
    historyData.unshift({ expr, res });
    renderHistory();
  }

  function renderHistory() {
    historyList.innerHTML = historyData.slice(0, 15).map(item => `
      <div class="history-item" onclick="window.gundammaApp.loadHistory('${item.expr}')">
        <div class="history-expr">${item.expr}</div>
        <div class="history-res">${item.res}</div>
      </div>
    `).join('');
  }

  function setupKeyboardListeners() {
    window.addEventListener('keydown', (e) => {
      if (['INPUT', 'SELECT'].includes(document.activeElement.tagName)) return;
      if (e.key === 'Enter') calculate();
      else if (e.key === 'Escape') handleInput('AC');
      else if (e.key === 'Backspace') handleInput('DEL');
      else if ('0123456789+-*/().^'.includes(e.key)) handleInput(e.key);
    });
  }

  function initTheme() {
    document.body.setAttribute('data-theme', 'cyberpunk');
  }

  // Global Handlers attached to window
  window.gundammaApp = {
    handleInput,
    calculate,
    switchKeypad: (mode) => {
      viewContainer.innerHTML = getCalculatorKeypadHTML(mode);
    },
    handleMemory: (op) => {
      if (op === 'MR') {
        currentExpression += window.gundammaEngine.memory;
        exprDisplay.innerText = currentExpression;
      } else if (op === 'M+') {
        let val = parseFloat(resDisplay.innerText) || 0;
        window.gundammaEngine.memory += val;
        memIndicator.classList.add('active');
      }
    },
    toggleAngleMode: () => {
      let modes = ['DEG', 'RAD', 'GRAD'];
      let idx = (modes.indexOf(window.gundammaEngine.angleMode) + 1) % 3;
      window.gundammaEngine.setAngleMode(modes[idx]);
      angleIndicator.innerText = modes[idx];
    },
    setFormat: (mode) => {
      formatMode = mode;
      document.querySelectorAll('.format-btn').forEach(btn => {
        btn.classList.toggle('active', btn.innerText === mode);
      });
      calculate();
    },
    updateGraph: () => {
      let expr = document.getElementById('graphExpr1').value;
      if (window.grapher) {
        window.grapher.functions[0].expr = expr;
        window.grapher.render();
      }
    },
    solveEquation: () => {
      let a = parseFloat(document.getElementById('coeffA').value) || 0;
      let b = parseFloat(document.getElementById('coeffB').value) || 0;
      let c = parseFloat(document.getElementById('coeffC').value) || 0;
      let res = window.gundammaAlgebraSolver.solveQuadratic(a, b, c);
      document.getElementById('solverOutput').innerHTML = `
        <div class="step-card">
          <h4>Solution: ${res.solution}</h4>
          ${res.steps.map(s => `<p>${s}</p>`).join('')}
        </div>
      `;
    },
    computeDerivative: () => {
      let expr = document.getElementById('calcDiffExpr').value;
      let x = parseFloat(document.getElementById('calcDiffX').value) || 0;
      let res = window.gundammaCalculusEngine.firstDerivative(expr, x);
      document.getElementById('diffResult').innerText = `f'(${x}) = ${res.toFixed(6)}`;
    },
    computeIntegral: () => {
      let expr = document.getElementById('calcIntExpr').value;
      let a = parseFloat(document.getElementById('calcIntA').value) || 0;
      let b = parseFloat(document.getElementById('calcIntB').value) || 0;
      let res = window.gundammaCalculusEngine.integrateSimpson(expr, a, b);
      document.getElementById('intResult').innerText = `∫ = ${res.result.toFixed(6)}`;
    },
    calcMatrix: (op) => {
      let A = [
        [parseFloat(document.getElementById('mA00').value), parseFloat(document.getElementById('mA01').value)],
        [parseFloat(document.getElementById('mA10').value), parseFloat(document.getElementById('mA11').value)]
      ];
      let B = [
        [parseFloat(document.getElementById('mB00').value), parseFloat(document.getElementById('mB01').value)],
        [parseFloat(document.getElementById('mB10').value), parseFloat(document.getElementById('mB11').value)]
      ];
      let res;
      if (op === 'add') res = window.gundammaMatrixEngine.add(A, B);
      else if (op === 'sub') res = window.gundammaMatrixEngine.subtract(A, B);
      else if (op === 'mult') res = window.gundammaMatrixEngine.multiply(A, B);
      else if (op === 'detA') res = `det(A) = ${window.gundammaMatrixEngine.determinant(A)}`;
      else if (op === 'invA') res = window.gundammaMatrixEngine.inverse(A);

      document.getElementById('matrixOutput').innerText = typeof res === 'string' ? res : JSON.stringify(res);
    },
    updateProgrammerBases: () => {
      let val = document.getElementById('progDecInput').value;
      let bases = window.gundammaProgrammerEngine.getSynchronizedBases(val);
      document.getElementById('progDec').innerText = bases.DEC;
      document.getElementById('progBin').innerText = bases.BIN;
      document.getElementById('progHex').innerText = bases.HEX;
      document.getElementById('progOct').innerText = bases.OCT;
    },
    updateConverterUnits: () => {
      let cat = document.getElementById('convCategory').value;
      let fromSel = document.getElementById('convFrom');
      let toSel = document.getElementById('convTo');

      if (cat === 'currency') {
        let options = Object.keys(window.gundammaConverterEngine.currencyRates).map(c => `<option value="${c}">${c}</option>`).join('');
        fromSel.innerHTML = options;
        toSel.innerHTML = options;
        fromSel.value = 'USD';
        toSel.value = 'INR';
      } else {
        let units = Object.keys(window.gundammaConverterEngine.getUnitFactors()[cat] || {});
        let options = units.map(u => `<option value="${u}">${u}</option>`).join('');
        fromSel.innerHTML = options;
        toSel.innerHTML = options;
      }
      window.gundammaApp.convertUnitsNow();
    },
    convertUnitsNow: () => {
      let cat = document.getElementById('convCategory').value;
      let val = parseFloat(document.getElementById('convVal').value) || 0;
      let fromU = document.getElementById('convFrom').value;
      let toU = document.getElementById('convTo').value;
      let res;
      if (cat === 'currency') res = window.gundammaConverterEngine.convertCurrency(val, fromU, toU);
      else res = window.gundammaConverterEngine.convertUnits(cat, val, fromU, toU);

      document.getElementById('convResult').innerText = `${val} ${fromU} = ${res.toFixed(4)} ${toU}`;
    },
    computeEMI: () => {
      let p = parseFloat(document.getElementById('finP').value) || 0;
      let r = parseFloat(document.getElementById('finR').value) || 0;
      let y = parseFloat(document.getElementById('finY').value) || 0;
      let res = window.gundammaAppliedScienceEngine.calculateEMI(p, r, y);
      document.getElementById('finOutput').innerHTML = `
        <div class="step-card">
          <h4>Monthly EMI: ₹${res.emi.toFixed(2)}</h4>
          <p>Total Payment: ₹${res.totalPayment.toFixed(2)}</p>
          <p>Total Interest Payable: ₹${res.totalInterest.toFixed(2)}</p>
        </div>
      `;
    },
    computeMolarMass: () => {
      let formula = document.getElementById('chemFormula').value;
      let mass = window.gundammaAppliedScienceEngine.calculateMolarMass(formula);
      document.getElementById('molarOutput').innerText = `Molar Mass of ${formula} = ${mass.toFixed(4)} g/mol`;
    },
    computeDNA: () => {
      let seq = document.getElementById('dnaSeq').value;
      let revComp = window.gundammaAppliedScienceEngine.dnaReverseComplement(seq);
      let rna = window.gundammaAppliedScienceEngine.dnaToRna(seq);
      let gc = window.gundammaAppliedScienceEngine.calculateGCPercentage(seq);
      document.getElementById('dnaOutput').innerHTML = `
        Reverse Complement: ${revComp}<br>
        RNA Transcript: ${rna}<br>
        GC Content: ${gc.toFixed(2)}%
      `;
    },
    computeStats: () => {
      let str = document.getElementById('statsInput').value;
      let arr = str.split(/[\s,]+/).map(Number).filter(n => !isNaN(n));
      let stats = window.gundammaStatisticsEngine.calculateDescriptive(arr);
      document.getElementById('statsOutput').innerHTML = `
        <div class="step-card">
          <h4>Summary Metrics</h4>
          <p>Count: ${stats.count} | Mean: ${stats.mean.toFixed(2)} | Median: ${stats.median}</p>
          <p>Std Dev (Sample): ${stats.sampleStdDev.toFixed(4)} | Min: ${stats.min} | Max: ${stats.max}</p>
        </div>
      `;
    },
    computeUncertainty: (op) => {
      let x = parseFloat(document.getElementById('uncX').value);
      let dx = parseFloat(document.getElementById('uncDX').value);
      let y = parseFloat(document.getElementById('uncY').value);
      let dy = parseFloat(document.getElementById('uncDY').value);
      let res = op === 'add' ? window.gundammaUncertaintyEngine.add(x, dx, y, dy) : window.gundammaUncertaintyEngine.multiply(x, dx, y, dy);
      document.getElementById('uncOutput').innerText = `Result = ${res.str}`;
    },
    processAI: () => {
      let q = document.getElementById('aiInput').value;
      let res = window.gundammaEducationAIEngine.processAIQuery(q);
      document.getElementById('aiOutput').innerHTML = `
        <div class="step-card">
          <h4>${res.intent}</h4>
          <p style="font-size: 1.2rem; color: var(--accent-cyan); font-weight: 700;">${res.result}</p>
          <pre style="white-space: pre-wrap; font-family: var(--font-sans); margin-top: 8px;">${res.explanation}</pre>
        </div>
      `;
    },
    loadHistory: (expr) => {
      currentExpression = expr;
      exprDisplay.innerText = currentExpression;
      calculate();
    },
    clearHistory: () => {
      historyData = [];
      renderHistory();
    }
  };
});
