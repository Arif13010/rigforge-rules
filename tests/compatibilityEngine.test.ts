import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { validateBuildCompatibility } from '../src/index.ts';
import type {
  CaseProduct,
  CoolerProduct,
  CpuProduct,
  GpuProduct,
  MotherboardProduct,
  PsuProduct,
  RamProduct,
  StorageProduct,
} from '../src/index.ts';

const am5Cpu: CpuProduct = {
  id: 'cpu-am5',
  category: 'cpu',
  name: 'Ryzen 7 7800X3D',
  brand: 'AMD',
  price: 369,
  socket: 'AM5',
  tdpWatts: 120,
  integratedGraphics: true,
};

const noIgpuCpu: CpuProduct = {
  id: 'cpu-f',
  category: 'cpu',
  name: 'Core i5-14600KF',
  brand: 'Intel',
  price: 260,
  socket: 'LGA1700',
  tdpWatts: 181,
  integratedGraphics: false,
};

const am5Mobo: MotherboardProduct = {
  id: 'mobo-am5',
  category: 'motherboard',
  name: 'B650 ATX WiFi',
  brand: 'MSI',
  price: 189,
  socket: 'AM5',
  formFactor: 'ATX',
  ramType: 'DDR5',
  maxRamSlots: 4,
  maxRamGb: 192,
  pcieVersion: '4.0',
  m2Slots: 3,
};

const lga1700ItxMobo: MotherboardProduct = {
  id: 'mobo-lga-itx',
  category: 'motherboard',
  name: 'B760I Mini-ITX',
  brand: 'ASUS',
  price: 199,
  socket: 'LGA1700',
  formFactor: 'ITX',
  ramType: 'DDR4',
  maxRamSlots: 2,
  maxRamGb: 64,
  pcieVersion: '4.0',
  m2Slots: 0,
};

const ddr5Ram: RamProduct = {
  id: 'ram-ddr5',
  category: 'ram',
  name: '32GB DDR5-6000',
  brand: 'Corsair',
  price: 99,
  ramType: 'DDR5',
  capacityGb: 32,
  moduleCount: 2,
};

const oversizedDdr4Kit: RamProduct = {
  id: 'ram-ddr4-4x32',
  category: 'ram',
  name: '128GB DDR4-3600 (4x32GB)',
  brand: 'G.Skill',
  price: 249,
  ramType: 'DDR4',
  capacityGb: 128,
  moduleCount: 4,
};

const rtx4090: GpuProduct = {
  id: 'gpu-4090',
  category: 'gpu',
  name: 'RTX 4090',
  brand: 'NVIDIA',
  price: 1599,
  lengthMm: 358,
  recommendedPsuWattage: 850,
  pcieVersion: '4.0',
  tdpWatts: 450,
};

const pcie5Gpu: GpuProduct = {
  id: 'gpu-5080',
  category: 'gpu',
  name: 'RTX 5080',
  brand: 'NVIDIA',
  price: 999,
  lengthMm: 304,
  recommendedPsuWattage: 850,
  pcieVersion: '5.0',
  tdpWatts: 360,
};

const nvmeSsd: StorageProduct = {
  id: 'ssd-nvme',
  category: 'storage',
  name: '2TB PCIe 4.0 NVMe',
  brand: 'Samsung',
  price: 149,
  storageType: 'NVMe',
};

const atxCase: CaseProduct = {
  id: 'case-atx',
  category: 'case',
  name: 'Airflow Mid-Tower',
  brand: 'Fractal',
  price: 119,
  supportedFormFactors: ['ATX', 'mATX', 'ITX'],
  maxGpuLengthMm: 360,
  maxCpuCoolerHeightMm: 169,
};

const compactItxCase: CaseProduct = {
  id: 'case-itx',
  category: 'case',
  name: 'Mini-ITX Cube',
  brand: 'Cooler Master',
  price: 89,
  supportedFormFactors: ['ITX'],
  maxGpuLengthMm: 310,
  maxCpuCoolerHeightMm: 135,
};

const goodAirCooler: CoolerProduct = {
  id: 'cooler-air',
  category: 'cooler',
  name: 'Dual-Tower 160mm',
  brand: 'Thermalright',
  price: 39,
  coolerType: 'Air',
  heightOrRadiatorMm: 160,
  supportedSockets: ['AM5', 'AM4', 'LGA1700'],
  maxTdpWatts: 220,
};

const smallAirCooler: CoolerProduct = {
  id: 'cooler-small',
  category: 'cooler',
  name: 'Budget 120mm Tower',
  brand: 'Generic',
  price: 20,
  coolerType: 'Air',
  heightOrRadiatorMm: 155,
  supportedSockets: ['LGA1700'],
  maxTdpWatts: 130,
};

const aio360: CoolerProduct = {
  id: 'cooler-360',
  category: 'cooler',
  name: '360mm AIO Liquid',
  brand: 'Arctic',
  price: 109,
  coolerType: 'AIO Liquid 360mm',
  heightOrRadiatorMm: 360,
  supportedSockets: ['AM5', 'LGA1700'],
  maxTdpWatts: 300,
};

const psu850: PsuProduct = {
  id: 'psu-850',
  category: 'psu',
  name: '850W 80+ Gold',
  brand: 'Seasonic',
  price: 129,
  wattage: 850,
};

const psu500: PsuProduct = {
  id: 'psu-500',
  category: 'psu',
  name: '500W 80+ Bronze',
  brand: 'EVGA',
  price: 49,
  wattage: 500,
};

const psu700: PsuProduct = {
  id: 'psu-700',
  category: 'psu',
  name: '700W 80+ Gold',
  brand: 'Corsair',
  price: 89,
  wattage: 700,
};

describe('validateBuildCompatibility', () => {
  it('passes a fully compatible 8-part AM5 build', () => {
    const report = validateBuildCompatibility({
      cpu: am5Cpu,
      motherboard: am5Mobo,
      ram: ddr5Ram,
      gpu: rtx4090,
      storage: nvmeSsd,
      case: atxCase,
      cooler: goodAirCooler,
      psu: psu850,
    });
    assert.equal(report.isCompatible, true);
    assert.equal(report.hasWarnings, false);
    assert.equal(report.issues.length, 0);
    assert.equal(report.metrics.totalTdpWatts, 570);
    assert.equal(report.metrics.estimatedSystemWattage, 645);
    assert.equal(report.metrics.recommendedPsuWattage, 850);
    assert.equal(report.metrics.totalPrice, 2692);
  });

  it('catches CPU/motherboard socket and DDR generation mismatches', () => {
    const report = validateBuildCompatibility({
      cpu: am5Cpu,
      motherboard: lga1700ItxMobo,
      ram: ddr5Ram,
    });
    assert.equal(report.isCompatible, false);
    assert.ok(report.issues.some((i) => i.id === 'cpu-mobo-socket' && i.severity === 'blocker'));
    assert.ok(report.issues.some((i) => i.id === 'ram-mobo-type' && i.severity === 'blocker'));
  });

  it('catches RAM capacity, DIMM slot count, and missing M.2 slots', () => {
    const report = validateBuildCompatibility({
      motherboard: lga1700ItxMobo,
      ram: oversizedDdr4Kit,
      storage: nvmeSsd,
    });
    assert.equal(report.isCompatible, false);
    assert.ok(report.issues.some((i) => i.id === 'ram-mobo-capacity'));
    assert.ok(report.issues.some((i) => i.id === 'ram-mobo-slots'));
    assert.ok(report.issues.some((i) => i.id === 'storage-m2-slots'));
  });

  it('catches ATX motherboard and oversized GPU inside compact ITX case', () => {
    const report = validateBuildCompatibility({
      motherboard: am5Mobo,
      gpu: rtx4090,
      case: compactItxCase,
    });
    assert.equal(report.isCompatible, false);
    assert.ok(report.issues.some((i) => i.id === 'mobo-case-formfactor'));
    assert.ok(report.issues.some((i) => i.id === 'gpu-case-clearance'));
  });

  it('catches cooler socket mismatch, insufficient TDP, and tall air cooler height', () => {
    const report = validateBuildCompatibility({
      cpu: noIgpuCpu,
      cooler: smallAirCooler,
      case: compactItxCase,
    });
    assert.equal(report.isCompatible, false);
    assert.ok(report.issues.some((i) => i.id === 'cooler-tdp-insufficient'));
    assert.ok(report.issues.some((i) => i.id === 'cooler-case-height'));
    assert.ok(report.issues.some((i) => i.id === 'cpu-no-igpu-display' && i.severity === 'warning'));

    const socketMismatch = validateBuildCompatibility({
      cpu: am5Cpu,
      cooler: smallAirCooler,
    });
    assert.ok(socketMismatch.issues.some((i) => i.id === 'cooler-cpu-socket'));
  });

  it('warns about 360mm AIO radiators in non-ATX compact cases', () => {
    const report = validateBuildCompatibility({
      cooler: aio360,
      case: compactItxCase,
    });
    assert.equal(report.isCompatible, true);
    assert.equal(report.hasWarnings, true);
    assert.ok(report.issues.some((i) => i.id === 'cooler-case-radiator'));
  });

  it('flags underpowered PSUs as blockers and tight headroom as warnings', () => {
    const underpowered = validateBuildCompatibility({
      cpu: am5Cpu,
      gpu: rtx4090,
      psu: psu500,
    });
    assert.equal(underpowered.isCompatible, false);
    assert.ok(underpowered.issues.some((i) => i.id === 'psu-wattage-underpowered'));

    const tightHeadroom = validateBuildCompatibility({
      cpu: am5Cpu,
      gpu: rtx4090,
      psu: psu700,
    });
    assert.equal(tightHeadroom.isCompatible, true);
    assert.equal(tightHeadroom.hasWarnings, true);
    assert.ok(tightHeadroom.issues.some((i) => i.id === 'psu-wattage-headroom-warning'));
  });

  it('emits advisory when pairing a PCIe 5.0 GPU with a PCIe 4.0 motherboard', () => {
    const report = validateBuildCompatibility({
      motherboard: am5Mobo,
      gpu: pcie5Gpu,
    });
    assert.equal(report.isCompatible, true);
    assert.ok(report.issues.some((i) => i.id === 'gpu-mobo-pcie-gen' && i.severity === 'warning'));
  });

  it('overrides selected part prices from optional live catalog lookup', () => {
    const report = validateBuildCompatibility(
      { cpu: am5Cpu, ram: ddr5Ram },
      [{ ...am5Cpu, price: 329 }, { ...ddr5Ram, price: 89 }]
    );
    assert.equal(report.metrics.totalPrice, 418);
  });
});
