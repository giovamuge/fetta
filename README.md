<p align="center">
	<img src="docs/hero.png" alt="Fetta: allocation result with per-recipient delta" width="800">
</p>

# Fetta

Split indivisible packages among several recipients in proportion, with the smallest possible deviation from each target weight.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/giovamuge/fetta)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-support-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/giovamuge)

## Preview

<table>
	<tr>
		<td width="283"><img src="docs/preview-form.png" alt="Input: package sizes and proportions" width="283"></td>
		<td width="369"><img src="docs/preview-result.png" alt="Result: target, assigned weight and delta per recipient" width="369"></td>
		<td width="218"><img src="docs/preview-history.png" alt="Calculation history" width="218"></td>
	</tr>
	<tr>
		<td align="center">Input</td>
		<td align="center">Result</td>
		<td align="center">History</td>
	</tr>
</table>

## What it does

You have packages of fixed sizes and want to split the total weight among several people as fairly as possible. Enter the package sizes, the proportions, and Fetta finds the allocation.

- **Proportional allocation**: exact DFS solver, with a greedy-with-swaps fallback
- **Multiple package sizes**: weight (kg) × quantity per size
- **Import**: load packages and proportions from a file
- **History**: last 20 calculations, stored in `localStorage`
- **Export**: results as CSV or TXT
- **Italian and English**, dark / light / system theme

Everything runs in the browser: no backend, no environment variables.

## Getting started

Requires Node.js ≥ 20 and npm ≥ 10.

```bash
git clone https://github.com/giovamuge/fetta.git
cd fetta
npm install
npm run dev     # http://localhost:3000
```

Production build:

```bash
npm run build   # type check + static output
npm start
```

## Usage

1. **Packages**: one row per size, with weight in kg and available units.
2. **Proportions**: one row per recipient, with a name and a relative weight (e.g. `2 / 3 / 5`).
3. **Calculate distribution**: Fetta shows total weight, packages used, total error and strategy, plus target, assigned weight and delta for each recipient.
4. Export with **CSV** or **TXT**. Reopen past inputs from **History**.

## Deploy

Fork the repository, import it on [Vercel](https://vercel.com) (**Add New → Project**) and deploy. Next.js is detected automatically, no configuration needed. Or use the one-click button above.

## Tech stack

| Layer     | Library                                                                     |
| --------- | --------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org): App Router, TypeScript, static generation |
| UI        | [shadcn/ui](https://ui.shadcn.com) on `@base-ui/react`                      |
| Styling   | [Tailwind CSS v4](https://tailwindcss.com)                                  |
| Forms     | [react-hook-form](https://react-hook-form.com) + [Zod](https://zod.dev)     |
| Theme     | [next-themes](https://github.com/pacocoursey/next-themes)                   |

## Contributing

Pull requests are welcome. For larger changes, open an issue first. Before opening a PR:

- [ ] `npx prettier --check .` passes
- [ ] `npm run build` passes

## Support the project

If Fetta is useful to you, you can [buy me a coffee](https://buymeacoffee.com/giovamuge). Contributions go into the time spent maintaining it: bug fixes, new features and keeping dependencies up to date.

## License

[MIT](LICENSE) © giovamuge
