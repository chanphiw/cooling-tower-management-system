const coolingTowerData = {
  // --- Overall Status ---
  systemStatus: {
    title: "Cooling Tower System",
    status: "NORMAL", // Based on the green indicators
    alarmCount: 1, // Based on the "PAGE ACK." and "ALARM" status
  },

  // --- Pump Data (75K001A - 75K001F) ---
  pumps: [
    { 
      id: "75K001A", 
      palTag: "PAL7600101A",
      sublabel: "75C001A",
      flowIndicator: "VI7600101A", 
      currentFlow: 170.5, 
      setpointFlow: 1.07, 
      unit: "mm/s", 
      status: "RUNNING", 
      mode: "REMOTE", 
      temp: 170.5 
    },
    { 
      id: "75K001B", 
      palTag: "PAL7600102A",
      sublabel: "75C001B",
      flowIndicator: "VI7600101B", 
      currentFlow: 0.0, 
      setpointFlow: 0.22, 
      unit: "mm/s", 
      status: "STOP", 
      mode: "LOCAL", 
      temp: 0.0 
    },
    { 
      id: "75K001C", 
      palTag: "PAL7600103A",
      sublabel: "75C001C",
      flowIndicator: "VI7600101C", 
      currentFlow: 170.5, 
      setpointFlow: 0.96, 
      unit: "mm/s", 
      status: "RUNNING", 
      mode: "REMOTE", 
      temp: 170.5 
    },
    { 
      id: "75K001D", 
      palTag: "PAL7600101B",
      sublabel: "75C001D",
      flowIndicator: "VI7600101D", 
      currentFlow: 82.9, 
      setpointFlow: 0.91, 
      unit: "mm/s", 
      status: "RUNNING", 
      mode: "REMOTE", 
      temp: 82.9 
    },
    { 
      id: "75K001E", 
      palTag: "PAL7600102B",
      sublabel: "75C001E",
      flowIndicator: "VI7600101E", 
      currentFlow: 171.2, 
      setpointFlow: 1.48, 
      unit: "mm/s", 
      status: "STOP", 
      mode: "REMOTE", 
      temp: 171.2 
    },
    { 
      id: "75K001F", 
      palTag: "PAL7600103B",
      sublabel: "75C001F",
      flowIndicator: "VI7600101F", 
      currentFlow: 170.5, 
      setpointFlow: 1.50, 
      unit: "mm/s", 
      status: "RUNNING", 
      mode: "REMOTE", 
      temp: 170.5 
    },
  ],

  // --- Water Treatment / Chemical Dosing ---
  chemicalDosing: {
    pH: { tag: "FIC7600101", current: 184.8, setpoint: 183.1, unit: "G/h", valveStatus: "AUTO", controlValve: 95.2 },
    nonOxidizingBiocide: { tag: "LIC7600101", current: 85.0, setpoint: 95.2, unit: "%", valveStatus: "AUTO", controlValve: 95.2 },
    sLiOvRd: { tag: "LIT7600102", current: 92.0, setpoint: 93.5, unit: "%" },
    LL: { tag: "LIT7600103", current: 92.0, setpoint: 93.5, unit: "%" },
  },

  // --- Cooling Circuit & Blowdown ---
  blowdown: {
    circulatingFlow: { tag: "FIC7600202", current: 450.0, setpoint: 449.0, unit: "ton/h" },
    waterSupplyFlow: { tag: "FIC7600204", current: 25.0, setpoint: 25.99, unit: "ton/h" },
    coolingBlowdown: { tag: "FIC7600203", current: 25.0, setpoint: 25.99, unit: "ton/h", valve: 56.1 },
    pH: { tag: "PI7600204", current: 7.80, setpoint: 7.82, unit: "pH" },
    chlorineResidual: { tag: "Al7600102", current: 0.51, unit: "ppm" },
  },

  // --- Header Pressure/Flows (Bottom Pipe) ---
  mainPipe: {
    headerPressureA: { tag: "PDIT7600201", current: 0.129, unit: "bar", valveStatus: "STOP", cap: 11000, currentFlow: 167.3 },
    headerPressureB: { tag: "PDIT7600202", current: 0.000, unit: "bar", valveStatus: "STOP", cap: 11000, currentFlow: 0.0 },
    headerPressureC: { tag: "PDIT7600203", current: 0.189, unit: "bar", valveStatus: "STOP", cap: 11000, currentFlow: 166.0 },
    headerFlowTotal: { tag: "FIT7600204", current: 59235.7, setpoint: 10268, unit: "ton/h" }, // Note the large current value, likely a totalizer/integrated flow
  }
};

// ============================================
// UI RENDERING FUNCTIONS
// ============================================

// Render Pump Cards
function renderPumps() {
  const container = document.getElementById('pumps-container');
  const detailedContainer = document.getElementById('pumps-detailed');
  
  container.innerHTML = '';
  detailedContainer.innerHTML = '';
  
  coolingTowerData.pumps.forEach(pump => {
    // Compact Card for Overview
    const card = createPumpCard(pump);
    container.appendChild(card);
    
    // Detailed Card for Pumps Tab
    const detailedCard = createDetailedPumpCard(pump);
    detailedContainer.appendChild(detailedCard);
  });
  
  updatePumpCount();
}

function createPumpCard(pump) {
  const div = document.createElement('div');
  const isRunning = pump.status === 'RUNNING';
  
  div.className = 'relative pump-container';
  
  // Determine alarm status
  const hasAlarm = pump.id === '75K001B' || pump.id === '75K001C' || pump.id === '75K001D';
  const palClass = hasAlarm ? 'pal-alarm' : 'pal-normal';
  
  div.innerHTML = `
    <div class="relative">
      <!-- Year Badge -->
      <div class="year-badge">2003</div>
      
      <!-- Connection Arrow -->
      <div class="connection-arrow">▼</div>
      
      <!-- Motor Status Indicators -->
      <div class="flex justify-center gap-3 mb-3">
        <div class="motor-indicator motor-m ${!isRunning ? 'off' : ''}">M</div>
        <div class="motor-indicator ${pump.mode === 'LOCAL' ? 'motor-l' : 'motor-r'}">
          ${pump.mode === 'LOCAL' ? 'L' : 'R'}
        </div>
      </div>
      
      <!-- 3D Pump Visualization -->
      <div class="pump-3d">
        <div class="pump-liquid ${!isRunning ? 'stopped' : ''}">
          <!-- Liquid shine effect -->
        </div>
      </div>
      
      <!-- Pump Labels -->
      <div class="pump-label">${pump.id}</div>
      <div class="pal-tag ${palClass}">${pump.palTag}</div>
      
      <!-- Digital Display -->
      <div class="digital-display">${pump.currentFlow}A</div>
      
      <!-- Pump Sublabel -->
      <div class="pump-sublabel">${pump.sublabel}</div>
      
      <!-- Connection Pipe -->
      <div class="connection-pipe"></div>
    </div>
  `;
  
  return div;
}

function createDetailedPumpCard(pump) {
  const div = document.createElement('div');
  const isRunning = pump.status === 'RUNNING';
  const borderColor = isRunning ? 'border-green-400' : 'border-red-400';
  const hasAlarm = pump.id === '75K001B' || pump.id === '75K001C' || pump.id === '75K001D';
  
  div.className = `bg-gradient-to-r from-slate-700 to-slate-800 p-6 rounded-lg border-l-4 ${borderColor}`;
  
  div.innerHTML = `
    <div class="flex justify-between items-center mb-4">
      <div>
        <h3 class="text-2xl font-bold text-white">${pump.id}</h3>
        <p class="text-sm ${hasAlarm ? 'text-red-400' : 'text-gray-400'}">${pump.palTag}</p>
        <p class="text-xs text-gray-500">${pump.flowIndicator}</p>
      </div>
      <div class="text-right">
        <div class="flex gap-2 mb-2">
          <span class="motor-indicator motor-m ${!isRunning ? 'off' : ''}" style="width: 35px; height: 35px; font-size: 16px;">M</span>
          <span class="motor-indicator ${pump.mode === 'LOCAL' ? 'motor-l' : 'motor-r'}" style="width: 35px; height: 35px; font-size: 16px;">
            ${pump.mode === 'LOCAL' ? 'L' : 'R'}
          </span>
        </div>
        <span class="px-4 py-2 text-sm font-bold rounded-full ${isRunning ? 'bg-green-500 text-green-900' : 'bg-red-500 text-white'}">${pump.status}</span>
      </div>
    </div>
    
    <div class="grid grid-cols-3 gap-4 mb-4">
      <div class="bg-slate-900 p-3 rounded">
        <p class="text-xs text-gray-400 mb-1">Current (Ampere)</p>
        <p class="text-2xl font-bold text-${isRunning ? 'cyan' : 'gray'}-400">${pump.currentFlow}A</p>
        <p class="text-xs text-gray-500">Real-time</p>
      </div>
      <div class="bg-slate-900 p-3 rounded">
        <p class="text-xs text-gray-400 mb-1">Flow Rate</p>
        <p class="text-2xl font-bold text-cyan-400">${pump.setpointFlow}</p>
        <p class="text-xs text-gray-500">${pump.unit}</p>
      </div>
      <div class="bg-slate-900 p-3 rounded">
        <p class="text-xs text-gray-400 mb-1">Temperature</p>
        <p class="text-2xl font-bold text-yellow-400">${pump.temp}°C</p>
        <p class="text-xs text-gray-500">Current</p>
      </div>
    </div>
    
    <div class="grid grid-cols-3 gap-2">
      <button class="py-2 ${isRunning ? 'bg-gray-600' : 'bg-green-600 hover:bg-green-700'} text-white font-bold rounded" 
              onclick="togglePump('${pump.id}', 'START')" ${isRunning ? 'disabled' : ''}>
        ▶ START
      </button>
      <button class="py-2 ${!isRunning ? 'bg-gray-600' : 'bg-red-600 hover:bg-red-700'} text-white font-bold rounded" 
              onclick="togglePump('${pump.id}', 'STOP')" ${!isRunning ? 'disabled' : ''}>
        ■ STOP
      </button>
      <button class="py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded" onclick="showPumpDetails('${pump.id}')">
        ⚙ Details
      </button>
    </div>
  `;
  
  return div;
}

// Render Chemical Dosing
function renderChemicalDosing() {
  const overviewContainer = document.getElementById('chemical-overview');
  const detailedContainer = document.getElementById('chemical-detailed');
  
  overviewContainer.innerHTML = '';
  detailedContainer.innerHTML = '';
  
  // pH Control
  const pHCard = createChemicalCard('pH Control', coolingTowerData.chemicalDosing.pH, '🔬');
  overviewContainer.appendChild(pHCard);
  detailedContainer.appendChild(createDetailedChemicalCard('pH Control', coolingTowerData.chemicalDosing.pH));
  
  // Biocide
  const biocideCard = createChemicalCard('Non-Oxidizing Biocide', coolingTowerData.chemicalDosing.nonOxidizingBiocide, '💧');
  overviewContainer.appendChild(biocideCard);
  detailedContainer.appendChild(createDetailedChemicalCard('Non-Oxidizing Biocide', coolingTowerData.chemicalDosing.nonOxidizingBiocide));
  
  // Chlorine Residual
  const chlorineData = {
    tag: coolingTowerData.blowdown.chlorineResidual.tag,
    current: coolingTowerData.blowdown.chlorineResidual.current,
    setpoint: 0.5,
    unit: coolingTowerData.blowdown.chlorineResidual.unit,
    valveStatus: 'MONITOR'
  };
  const chlorineCard = createChemicalCard('Chlorine Residual', chlorineData, '⚗️');
  overviewContainer.appendChild(chlorineCard);
  detailedContainer.appendChild(createDetailedChemicalCard('Chlorine Residual', chlorineData));
  
  // pH Monitor
  const pHMonitorData = {
    tag: coolingTowerData.blowdown.pH.tag,
    current: coolingTowerData.blowdown.pH.current,
    setpoint: coolingTowerData.blowdown.pH.setpoint,
    unit: coolingTowerData.blowdown.pH.unit,
    valveStatus: 'MONITOR'
  };
  const pHMonitorCard = createChemicalCard('pH Monitor (System)', pHMonitorData, '📊');
  overviewContainer.appendChild(pHMonitorCard);
  detailedContainer.appendChild(createDetailedChemicalCard('pH Monitor (System)', pHMonitorData));
}

function createChemicalCard(name, data, icon) {
  const div = document.createElement('div');
  const isAuto = data.valveStatus === 'AUTO';
  const statusColor = isAuto ? 'text-green-400' : 'text-blue-400';
  
  div.className = 'bg-gradient-to-br from-slate-700 to-slate-800 p-4 rounded-lg border-l-4 border-cyan-400 shadow-lg';
  
  div.innerHTML = `
    <div class="flex justify-between items-start mb-3">
      <div>
        <h4 class="text-lg font-bold text-white">${icon} ${name}</h4>
        <p class="text-xs text-gray-400">${data.tag}</p>
      </div>
      <span class="${statusColor} text-xs font-bold">${data.valveStatus}</span>
    </div>
    
    <div class="space-y-2">
      <div class="flex justify-between items-center">
        <span class="text-gray-300 text-sm">Current:</span>
        <span class="text-cyan-400 font-bold text-xl">${data.current} ${data.unit}</span>
      </div>
      ${data.setpoint !== undefined ? `
      <div class="flex justify-between items-center">
        <span class="text-gray-400 text-xs">Setpoint:</span>
        <span class="text-gray-400 text-sm">${data.setpoint} ${data.unit}</span>
      </div>
      ` : ''}
      ${data.controlValve !== undefined ? `
      <div class="flex justify-between items-center">
        <span class="text-gray-400 text-xs">Valve:</span>
        <span class="text-yellow-400 text-sm font-semibold">${data.controlValve}%</span>
      </div>
      ` : ''}
    </div>
  `;
  
  return div;
}

function createDetailedChemicalCard(name, data) {
  const div = document.createElement('div');
  const isAuto = data.valveStatus === 'AUTO';
  
  div.className = 'bg-gradient-to-r from-slate-700 to-slate-800 p-6 rounded-lg border-t-4 border-cyan-400';
  
  div.innerHTML = `
    <div class="flex justify-between items-center mb-4">
      <h4 class="text-xl font-bold text-white">${name}</h4>
      <span class="px-3 py-1 ${isAuto ? 'bg-green-500' : 'bg-blue-500'} text-white text-xs font-bold rounded-full">${data.valveStatus}</span>
    </div>
    
    <div class="bg-slate-900 p-4 rounded-lg mb-4">
      <p class="text-xs text-gray-400 mb-2">Tag: ${data.tag}</p>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-gray-400">Current Value</p>
          <p class="text-3xl font-bold text-cyan-400">${data.current}</p>
          <p class="text-xs text-gray-500">${data.unit}</p>
        </div>
        ${data.setpoint !== undefined ? `
        <div>
          <p class="text-sm text-gray-400">Setpoint</p>
          <p class="text-3xl font-bold text-gray-300">${data.setpoint}</p>
          <p class="text-xs text-gray-500">${data.unit}</p>
        </div>
        ` : '<div></div>'}
      </div>
    </div>
    
    ${data.controlValve !== undefined ? `
    <div class="mb-4">
      <div class="flex justify-between text-sm mb-2">
        <span class="text-gray-400">Control Valve Position</span>
        <span class="text-yellow-400 font-bold">${data.controlValve}%</span>
      </div>
      <div class="w-full bg-slate-900 rounded-full h-3">
        <div class="bg-gradient-to-r from-green-500 to-yellow-500 h-3 rounded-full" style="width: ${data.controlValve}%"></div>
      </div>
    </div>
    ` : ''}
    
    <div class="grid grid-cols-2 gap-2">
      <button class="py-2 bg-green-600 hover:bg-green-700 text-white font-bold rounded">Set AUTO</button>
      <button class="py-2 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded">Set MANUAL</button>
    </div>
  `;
  
  return div;
}

// Update Dashboard Stats
function updateDashboard() {
  // Update time
  const now = new Date();
  document.getElementById('current-time').textContent = now.toLocaleTimeString('th-TH');
  document.getElementById('last-update').textContent = now.toLocaleTimeString('th-TH');
  
  // Update system status
  document.getElementById('system-status').textContent = coolingTowerData.systemStatus.status;
  document.getElementById('alarm-count').textContent = coolingTowerData.systemStatus.alarmCount;
  
  // Update supply temp
  document.getElementById('supply-temp').textContent = `${coolingTowerData.blowdown.waterSupplyFlow.current}°C`;
  
  updatePumpCount();
}

function updatePumpCount() {
  const runningPumps = coolingTowerData.pumps.filter(p => p.status === 'RUNNING').length;
  const totalPumps = coolingTowerData.pumps.length;
  document.getElementById('pumps-running').textContent = `${runningPumps}/${totalPumps}`;
}

// ============================================
// TAB NAVIGATION
// ============================================

function initTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const tabName = btn.dataset.tab;
      
      // Remove active state from all buttons
      tabButtons.forEach(b => {
        b.classList.remove('active', 'text-white', 'border-b-4', 'border-cyan-500');
        b.classList.add('text-gray-400');
      });
      
      // Add active state to clicked button
      btn.classList.add('active', 'text-white', 'border-b-4', 'border-cyan-500');
      btn.classList.remove('text-gray-400');
      
      // Hide all tab contents
      document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.add('hidden');
      });
      
      // Show selected tab content
      document.getElementById(`tab-${tabName}`).classList.remove('hidden');
    });
  });
}

// ============================================
// PUMP CONTROL FUNCTIONS
// ============================================

function togglePump(pumpId, action) {
  const pump = coolingTowerData.pumps.find(p => p.id === pumpId);
  
  if (!pump) return;
  
  if (action === 'START' && pump.status !== 'RUNNING') {
    pump.status = 'RUNNING';
    console.log(`Starting pump ${pumpId}`);
  } else if (action === 'STOP' && pump.status === 'RUNNING') {
    pump.status = 'STOP';
    console.log(`Stopping pump ${pumpId}`);
  }
  
  // Re-render pumps
  renderPumps();
  updateDashboard();
}

function showPumpDetails(pumpId) {
  const pump = coolingTowerData.pumps.find(p => p.id === pumpId);
  alert(`Detailed information for ${pumpId}:\n\nFlow Indicator: ${pump.flowIndicator}\nCurrent Flow: ${pump.currentFlow} ${pump.unit}\nSetpoint: ${pump.setpointFlow} ${pump.unit}\nTemperature: ${pump.temp}°C\nStatus: ${pump.status}\nMode: ${pump.mode}`);
}

// ============================================
// SIMULATION & AUTO-UPDATE
// ============================================

function simulateDataUpdates() {
  // Simulate minor fluctuations in pump amperage for running pumps only
  coolingTowerData.pumps.forEach(pump => {
    if (pump.status === 'RUNNING') {
      // Small variation for amperage (±2A)
      const variation = (Math.random() - 0.5) * 4;
      const baseValue = pump.id === '75K001A' ? 170.5 : 
                        pump.id === '75K001C' ? 170.5 :
                        pump.id === '75K001D' ? 82.9 :
                        pump.id === '75K001F' ? 170.5 : 170;
      pump.currentFlow = parseFloat((baseValue + variation).toFixed(1));
    } else {
      pump.currentFlow = 0.0;
    }
  });
  
  // Update chemical dosing
  const pHVariation = (Math.random() - 0.5) * 0.5;
  coolingTowerData.chemicalDosing.pH.current = parseFloat((coolingTowerData.chemicalDosing.pH.current + pHVariation).toFixed(1));
  
  // Re-render
  renderPumps();
  renderChemicalDosing();
  updateDashboard();
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize tabs
  initTabs();
  
  // Initial render
  renderPumps();
  renderChemicalDosing();
  updateDashboard();
  
  // Auto-update every 3 seconds
  setInterval(simulateDataUpdates, 3000);
  
  // Update time every second
  setInterval(() => {
    const now = new Date();
    document.getElementById('current-time').textContent = now.toLocaleTimeString('th-TH');
  }, 1000);
  
  console.log('Cooling Tower Management System initialized successfully! 🏭');
});