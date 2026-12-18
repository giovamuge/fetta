# Design

Fetta risponde a una domanda: **come divido questi pacchi tra più persone, in proporzione, sprecando il meno possibile?**
Tutto il resto serve a quella risposta. I token stanno in `app/globals.css`.

## Principi

- **Prima i dati inseriti, poi il risultato.** Pacchi e proporzioni affiancati, un solo pulsante, poi la tabella.
- **Il giallo è l'etichetta del peso.** Si usa per l'azione principale ("Calcola distribuzione") e per lo scostamento più grande nella tabella. Nient'altro.
- **Lo scostamento non è né buono né cattivo.** Il delta resta neutro, con il segno: ricevere di più o di meno è comunque uno scarto.
- **Un solo carattere.** JetBrains Mono ovunque, cifre tabulari nelle tabelle e nei riepiloghi.

## Firma

Lo scostamento più grande della tabella, su fondo giallo, come lo scarto su uno scontrino della bilancia.

## Regole

- Pesi 400 e 500, gerarchia con dimensione e colore. Niente maiuscolo spaziato.
- Angoli a 0 (`--radius: 0`), bordi sottili, nessuna ombra.
- Icone solo da `lucide-react`, nel colore del testo.
- Le righe di pacchi e proporzioni hanno la stessa griglia: un'intestazione per colonna, input con `aria-label`.
- Testi brevi, senza punto esclamativo, sempre tradotti in `lib/i18n.ts`.

## Da fare

- [ ] Export CSV e TXT: le intestazioni in `lib/exporter.ts` sono solo in italiano
- [ ] Verificare il tema scuro dopo ogni modifica alla tabella dei risultati
