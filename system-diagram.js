const coolingTowerSystem = {
  // Cooling Towers
  coolingTowers: [
    {
      id: 'CT1',
      fan: { status: 'running', speed: 1200 },
      motor: { status: 'on', power: 15.5 },
      sensors: {
        temperature: 28.5,
        activity: 95,
        power: 15.5
      },
      waterLevel: 75
    },
    {
      id: 'CT2',
      fan: { status: 'running', speed: 1180 },
      motor: { status: 'on', power: 15.2 },
      sensors: {
        temperature: 28.8,
        activity: 93,
        power: 15.2
      },
      waterLevel: 72
    },
    {
      id: 'CT3',
      fan: { status: 'running', speed: 1210 },
      motor: { status: 'on', power: 15.8 },
      sensors: {
        temperature: 28.2,
        activity: 97,
        power: 15.8
      },
      waterLevel: 78
    }
  ],

  // Warm Water System
  warmWater: {
    tank: {
      temperature: 35.5,
      level: 60,
      capacity: 50000
    },
    pumps: [
      { id: 'WWP1', status: 'running', speed: 850, power: 22.3, activity: 98 },
      { id: 'WWP2', status: 'running', speed: 840, power: 22.1, activity: 97 },
      { id: 'WWP3', status: 'running', speed: 855, power: 22.5, activity: 99 }
    ]
  },

  // Cold Water System
  coldWater: {
    tank: {
      temperature: 20.5,
      level: 70,
      capacity: 45000,
      conductivity: 450
    },
    pumps: [
      { id: 'CWP1', status: 'running', speed: 920, power: 18.5, activity: 95, flow: 125, pressure: 3.2 },
      { id: 'CWP2', status: 'running', speed: 910, power: 18.3, activity: 94, flow: 123, pressure: 3.1 },
      { id: 'CWP3', status: 'running', speed: 925, power: 18.7, activity: 96, flow: 127, pressure: 3.3 }
    ]
  },

  // Heat Exchangers
  heatExchangers: [
    { id: 'HE1', tempIn: 45.2, tempOut: 35.8, efficiency: 92 },
    { id: 'HE2', tempIn: 45.5, tempOut: 36.1, efficiency: 91 },
    { id: 'HE3', tempIn: 45.0, tempOut: 35.5, efficiency: 93 },
    { id: 'HE4', tempIn: 45.3, tempOut: 35.9, efficiency: 92 }
  ],

  // Environmental
  environmental: {
    temperature: 32.0,
    humidity: 65,
    activity: 88
  }
};

// Render System Diagram
function renderSystemDiagram() {
  updateCoolingTowers();
  updateTanks();
  updatePumps();
  updateHeatExchangers();
  updateEnvironmental();
}

function updateCoolingTowers() {
  coolingTowerSystem.coolingTowers.forEach((ct, index) => {
    const ctElement = document.getElementById(`ct-${index + 1}`);
    if (ctElement) {
      ctElement.querySelector('.temp-value').textContent = ct.sensors.temperature.toFixed(1);
      ctElement.querySelector('.activity-value').textContent = ct.sensors.activity;
      ctElement.querySelector('.power-value').textContent = ct.sensors.power.toFixed(1);
      ctElement.querySelector('.water-level').style.height = `${ct.waterLevel}%`;
    }
  });
}

function updateTanks() {
  // Warm water tank
  document.getElementById('warm-tank-temp').textContent = coolingTowerSystem.warmWater.tank.temperature.toFixed(1);
  document.getElementById('warm-tank-level').style.height = `${coolingTowerSystem.warmWater.tank.level}%`;
  
  // Cold water tank
  document.getElementById('cold-tank-temp').textContent = coolingTowerSystem.coldWater.tank.temperature.toFixed(1);
  document.getElementById('cold-tank-level').style.height = `${coolingTowerSystem.coldWater.tank.level}%`;
  document.getElementById('cold-tank-conductivity').textContent = coolingTowerSystem.coldWater.tank.conductivity;
}

function updatePumps() {
  // Warm water pumps
  coolingTowerSystem.warmWater.pumps.forEach((pump, index) => {
    const pumpEl = document.getElementById(`wwp-${index + 1}`);
    if (pumpEl) {
      pumpEl.querySelector('.pump-speed').textContent = pump.speed;
      pumpEl.querySelector('.pump-power').textContent = pump.power.toFixed(1);
      pumpEl.querySelector('.pump-activity').textContent = pump.activity;
    }
  });

  // Cold water pumps
  coolingTowerSystem.coldWater.pumps.forEach((pump, index) => {
    const pumpEl = document.getElementById(`cwp-${index + 1}`);
    if (pumpEl) {
      pumpEl.querySelector('.pump-speed').textContent = pump.speed;
      pumpEl.querySelector('.pump-power').textContent = pump.power.toFixed(1);
      pumpEl.querySelector('.pump-activity').textContent = pump.activity;
      pumpEl.querySelector('.pump-flow').textContent = pump.flow;
      pumpEl.querySelector('.pump-pressure').textContent = pump.pressure.toFixed(1);
    }
  });
}

function updateHeatExchangers() {
  coolingTowerSystem.heatExchangers.forEach((he, index) => {
    const heEl = document.getElementById(`he-${index + 1}`);
    if (heEl) {
      heEl.querySelector('.he-temp-in').textContent = he.tempIn.toFixed(1);
      heEl.querySelector('.he-temp-out').textContent = he.tempOut.toFixed(1);
      heEl.querySelector('.he-efficiency').textContent = he.efficiency;
    }
  });
}

function updateEnvironmental() {
  document.getElementById('env-temp').textContent = coolingTowerSystem.environmental.temperature.toFixed(1);
  document.getElementById('env-humidity').textContent = coolingTowerSystem.environmental.humidity;
  document.getElementById('env-activity').textContent = coolingTowerSystem.environmental.activity;
}

// Simulation
function simulateSystemData() {
  // Simulate cooling towers
  coolingTowerSystem.coolingTowers.forEach(ct => {
    ct.sensors.temperature += (Math.random() - 0.5) * 0.5;
    ct.sensors.activity += Math.floor((Math.random() - 0.5) * 3);
    ct.sensors.activity = Math.max(85, Math.min(100, ct.sensors.activity));
  });

  // Simulate tanks
  coolingTowerSystem.warmWater.tank.temperature += (Math.random() - 0.5) * 0.3;
  coolingTowerSystem.coldWater.tank.temperature += (Math.random() - 0.5) * 0.2;

  // Simulate environmental
  coolingTowerSystem.environmental.temperature += (Math.random() - 0.5) * 0.2;
  coolingTowerSystem.environmental.humidity += Math.floor((Math.random() - 0.5) * 2);

  renderSystemDiagram();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderSystemDiagram();
  setInterval(simulateSystemData, 3000);
});
