> English machine translation for review · Co-author OpenAI Codex · [German source](../../../bmd/bruecke/README.md)

# BuErf bridge: transfer point next to the BMD server

Status 5.12.2026 · Draft · Candidate for a reusable project

## Do we need that?

Not for pure import. BMD NTCS reads BuErf files with references and places the PDFs in the client archive (see [buerf-specifizierierung.md](../buerf-spezifikation.md)). The bridge solves the problems **around** import:

| Problem today | Solution through the bridge |
|---|---|
| Packages come by mail, usb stick or download, without proof of what has arrived | a secure receipt point with signed receipt |
| Errors (wrong columns, point instead of comma, missing PDFs, unknown accounts) only occur when imported | Checking the client's import profile immediately upon acceptance |
| Double deliveries of the same supporting documents | Number register per client, duplicates rejected |
| The sender does not know if and when was imported | Status per package: accepted → checked → provided → imported / rejected |
| Each sender (shop, pleo, domonda, cash registers) delivers different | an import profile per client and source, a interface for tax consultancy |

The bridge is thus also useful for other clients of tax consultancy. This is why it is **own repository `PPCBuErf`** geführt (angelegt 6.12.2026, O-26).

## Structure

```
Absender (PPCShop, andere Programme)
   │  HTTPS, X25519MLKEM768, HMAC         oder SFTP / Netzwerkfreigabe
   ▼
BuErf-Brücke (Dienst auf oder neben dem BMD-Server)
   ├─ Annahme: Paket speichern, Hash, Empfangsquittung signieren
   ├─ Prüfung: Signatur, Hashes, Importprofil, Konten, Summen, PDFs, Duplikate
   ├─ Bereitstellung: \\bmd\import\<Mandant>\<JJJJ-MM>_<Quelle>_v<n>\  (CSV + PDFs flach)
   ├─ Oberfläche für die Steuerberatung: offene Pakete, Prüfbericht, „importiert“ bestätigen
   └─ Rückmeldung an den Absender: Webhook oder Abruf
BMD NTCS: FIBU → Buchen → Import Buchungen (Importmodell je Mandant)
```

| Component | Transposition |
|---|---|
| Programme | Rust, a binary; runs as Windows service (BMD server) or Linux (systemd) |
| Memory | SQLite for status and document number registers; packages unchanged in a storage folder, files read-only |
| Protocol | Hash-linked receipt book, daily signature (same procedure as the PPCShop Journal) |
| Security | TLS 1.3 with X25519MLKEM768 and Let's Encrypt certificate; each request signed with HMAC per sender (private secret, no own PKI), IP-allowlist, no access to the BMD database |
| Account matching | Tax consultancy regularly exports client accounts and personal accounts as CSV; the bridge checks accounts against it |
| Surface | server-rendered pages (askama), login with Windows account or passkey |

## Import profile (example)

```toml
[mandant.ppc]
name = "PPC (PPCShop)"
bmd_mandant = "12345"
importordner = '\\bmd\import\12345'

[mandant.ppc.quelle.ppcshop]
format = "buerf"
kodierung = "windows-1252"
trennzeichen = ";"
dezimal = ","
datum = "%d.%m.%Y"
pflichtspalten = ["satzart","konto","gkonto","belegnr","belegdatum","buchsymbol","steuercode","betrag","steuer","text","dokument"]
belegspalte = "dokument"
buchsymbole = ["AR","GU","ER","ST"]
steuercodes = ["1","2","7"]
max_text = 40
signatur_pflicht = true
schluessel = ["ppcshop.ed25519.pub","ppcshop.mldsa65.pub"]
```

## Acceptance tests

1. Signatures over `manifest.json` valid (both procedures), all hashes are correct.
2. Encoding and format according to profile; each line parsebar; mandatory columns filled.
3. The tax authorities have to pay the tax on the basis of the tax on the goods and services. `personenkonten.csv` The
4. Matching Sums and Counts `kontrollliste.csv`.
5. Each referenced PDF file exists, no overcountable file names valid, PDF readable; optionally PDF/A check.
6. No receipt number that has already been accepted for this client.

A package with errors is not provided. The sender receives the test report machine-readable and as PDF.

## Open questions to BMD and tax consultancy

| Question | Meaning |
|---|---|
| Can BMD NTCS trigger an import timed or by command line? | Then the bridge could also start the import itself. Otherwise, the import remains a click from the tax consultation. |
| How do you recognize by machine that an import has taken place? | automatic feedback instead of manual confirmation |
| Can the bridge run on the BMD server or just next to it? | Operation and liability |
| What code and column names does the import model use in tax consulting? | Profile |

## Scope for the first version

- Acceptance via HTTPS
- Test 1 to 6
- Deployment in folder
- Interface with manual confirmation "imported"
- Retrieve feedback
- a client (PPC)

Effort: about one module week, based on the model of the implementation plan.
