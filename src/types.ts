export type CategoryType =
  | 'cpu'
  | 'motherboard'
  | 'ram'
  | 'gpu'
  | 'storage'
  | 'psu'
  | 'case'
  | 'cooler';

export interface BaseProduct {
  id: string;
  name: string;
  brand: string;
  price: number;
}

export interface CpuProduct extends BaseProduct {
  category: 'cpu';
  socket: string;
  tdpWatts: number;
  integratedGraphics: boolean;
}

export interface MotherboardProduct extends BaseProduct {
  category: 'motherboard';
  socket: string;
  formFactor: 'ATX' | 'mATX' | 'ITX';
  ramType: 'DDR4' | 'DDR5';
  maxRamSlots: number;
  maxRamGb: number;
  pcieVersion: '4.0' | '5.0';
  m2Slots: number;
}

export interface RamProduct extends BaseProduct {
  category: 'ram';
  ramType: 'DDR4' | 'DDR5';
  capacityGb: number;
  moduleCount: number;
}

export interface GpuProduct extends BaseProduct {
  category: 'gpu';
  lengthMm: number;
  recommendedPsuWattage: number;
  pcieVersion: '4.0' | '5.0';
  tdpWatts: number;
}

export interface StorageProduct extends BaseProduct {
  category: 'storage';
  storageType: 'NVMe' | 'SATA';
}

export interface PsuProduct extends BaseProduct {
  category: 'psu';
  wattage: number;
}

export interface CaseProduct extends BaseProduct {
  category: 'case';
  supportedFormFactors: ('ATX' | 'mATX' | 'ITX')[];
  maxGpuLengthMm: number;
  maxCpuCoolerHeightMm: number;
}

export interface CoolerProduct extends BaseProduct {
  category: 'cooler';
  coolerType: 'Air' | 'AIO Liquid 240mm' | 'AIO Liquid 360mm';
  heightOrRadiatorMm: number;
  supportedSockets: string[];
  maxTdpWatts: number;
}

export type Product =
  | CpuProduct
  | MotherboardProduct
  | RamProduct
  | GpuProduct
  | StorageProduct
  | PsuProduct
  | CaseProduct
  | CoolerProduct;

export type BuildSelection = {
  [K in CategoryType]?: Product;
};

export interface CompatibilityIssue {
  id: string;
  category: CategoryType | 'general';
  severity: 'blocker' | 'warning';
  title: string;
  description: string;
  affectedCategories: CategoryType[];
  suggestion?: string;
}

export interface CompatibilityReport {
  isCompatible: boolean;
  hasWarnings: boolean;
  issues: CompatibilityIssue[];
  metrics: {
    totalTdpWatts: number;
    estimatedSystemWattage: number;
    recommendedPsuWattage: number;
    totalPrice: number;
  };
}
