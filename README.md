# rigforge-rules

Zero-dependency TypeScript extraction of the deterministic PC compatibility rule engine from [RigForge AI](https://github.com/Arif13010/RigForge-AI).

Runs physical and electrical checks ahead of any LLM recommendation so invalid CPU sockets, mismatched DDR kits, undersized PSUs, and clearance conflicts are caught deterministically.

## Quick Start

Requires Node.js `>=22.6` (uses built-in `node:test` and native TypeScript type-stripping — zero npm install required to run tests).

```bash
npm test
```

## Example

```ts
import { validateBuildCompatibility } from './src/index.ts';

const report = validateBuildCompatibility({
  cpu: {
    id: 'cpu-am5',
    category: 'cpu',
    name: 'Ryzen 7 7800X3D',
    brand: 'AMD',
    price: 369,
    socket: 'AM5',
    tdpWatts: 120,
    integratedGraphics: true,
  },
  motherboard: {
    id: 'mobo-lga',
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
    m2Slots: 2,
  },
});

console.log(report.isCompatible); // false
console.log(report.issues[0].id); // 'cpu-mobo-socket'
```

## Rules Covered

| Rule | Severity | Check |
| :--- | :--- | :--- |
| CPU ↔ Motherboard socket | Blocker | Case-insensitive socket match |
| RAM generation, capacity, slots | Blocker | DDR4/DDR5 key-notch, `maxRamGb`, `maxRamSlots` |
| Motherboard ↔ Case form factor | Blocker | ATX / mATX / ITX standoff support |
| GPU length ↔ Case clearance | Blocker | `gpu.lengthMm <= case.maxGpuLengthMm` |
| Cooler socket & height | Blocker | Mounting bracket match & air cooler clearance |
| Cooler TDP capacity | Blocker / Warning | Severe throttling (`> +25W`) or warm headroom warning |
| AIO radiator fit | Warning | `>240mm` radiator inside non-ATX compact chassis |
| PSU wattage & transient headroom | Blocker / Warning | Baseline draw (`cpu + gpu + 75W`) & recommended buffer |
| NVMe M.2 slots | Blocker | Verifies `motherboard.m2Slots >= 1` for NVMe drives |
| Integrated graphics display check | Warning | Flags CPU without iGPU when no discrete GPU is selected |
| PCIe 5.0 GPU on PCIe 4.0 board | Warning | Backward-compatibility advisory |

## License

MIT — Syed Aafaq Arif
