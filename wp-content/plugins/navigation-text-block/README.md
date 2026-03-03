# Navigation Text Block

Ein WordPress Gutenberg-Plugin mit zwei Custom Blocks:

- **Navigation Text** – Der Container-Block mit fixierter Navigationsspalte
- **Navigation Text Item** – Der Kind-Block für jeden Abschnitt

## Aufbau

```
[Navigation Text Block]
├── Linke Spalte (sticky/fixed)
│   ├── Zähler (01, 02 … oder A, B, C …)
│   └── Navigationstitel aller Items
└── Rechte Spalte (scrollbar)
    ├── [Navigation Text Item]  ← Navigations-Titel: "Einleitung"
    │   └── Beliebige Blöcke (Absätze, Bilder, etc.)
    ├── [Navigation Text Item]  ← Navigations-Titel: "Hauptteil"
    │   └── ...
    └── ...
```

## Installation & Build

### Voraussetzungen
- Node.js ≥ 18
- npm

### Schritte

```bash
# 1. In das Plugin-Verzeichnis wechseln
cd wp-content/plugins/navigation-text-block

# 2. Abhängigkeiten installieren
npm install

# 3. Für Produktion bauen
npm run build

# 4. Für Entwicklung (watch mode)
npm run start
```

Nach dem Build entstehen die fertigen Dateien im `build/`-Ordner.

### Plugin aktivieren
1. Plugin-Ordner nach `wp-content/plugins/navigation-text-block` kopieren
2. Build-Schritt ausführen (s. o.)
3. Plugin im WordPress-Backend aktivieren

## Verwendung

1. Im Gutenberg-Editor einen neuen Block hinzufügen → **Navigation Text**
2. In den **Block-Einstellungen** (rechte Sidebar) die Zählvariante wählen: Zahlen oder Buchstaben
3. Per „Block hinzufügen"-Button **Navigation Text Items** anlegen
4. Jeden Item in der Sidebar mit einem **Navigations-Titel** versehen
5. Innerhalb jedes Items beliebige Blöcke einfügen

## Frontend-Verhalten

- Die linke Navigationsspalte ist **sticky** (bleibt beim Scrollen stehen)
- Beim Scrollen wird der **aktuelle Abschnitt** in der Navigation hervorgehoben
- Klick auf einen Navigationslink scrollt **sanft** zum entsprechenden Abschnitt
- Auf mobilen Geräten (<768 px) wird die Navigation **horizontal** angezeigt

## Dateien

```
navigation-text-block/
├── navigation-text-block.php   ← Plugin-Einstiegspunkt
├── package.json
├── assets/
│   └── frontend.js             ← Frontend-Logik (Sticky Nav, Highlighting)
├── src/
│   ├── navigation-text/
│   │   ├── block.json
│   │   ├── index.js            ← Editor-Komponente
│   │   ├── index.css           ← Editor-Styles
│   │   └── style-index.css     ← Frontend-Styles
│   └── navigation-text-item/
│       ├── block.json
│       ├── index.js
│       ├── index.css
│       └── style-index.css
└── build/                      ← Wird durch `npm run build` erzeugt
```
