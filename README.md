PROJECT IS IN ACTIVE DEVELOPMENT AND IS COMPLETELY VIBE CODED. iT WORKS BUT STILL A MESSY UI

# Ocarina Studio Pro

An interactive 6-hole pendant ocarina tablature creator, sheet music editor, and synthesizer application built with modern web technologies.

---

## Description

**Ocarina Studio Pro** is a dedicated web application designed to help musicians, learners, and teachers compose, edit, audition, and print standard 6-hole pendant ocarina tablatures. 

Rather than relying on generic notation software, this tool provides authentic 6-hole pendant tablature diagrams (4 front finger holes arranged in a 2x2 grid and 2 thumb holes alongside the bottom mouthpiece) covering the full chromatic range from C5 to E6, including split half-hole fingerings.

With integrated polyphonic sound synthesis, composers can hear their melodies played back note-by-note in real time, adjust playback tempos, transpose keys, annotate lyrics, import standard MIDI files, and export clean, print-ready PDF sheet music for home practice.

---

## Key Features

- **Standard 6-Hole Tablature Diagrams**: Clear vector diagrams showing exact fingerings with 4 front holes, 2 bottom thumb holes, and split half-hole graphics for accidentals.
- **Full Chromatic Range (C5 to E6)**: Complete pitch coverage across 17 distinct notes (C5, C#5, D5, D#5, E5, F5, F#5, G5, G#5, A5, A#5, B5, C6, C#6, D6, D#6, E6).
- **Per-Note Duration Control**: Choose note lengths individually (Whole, Half, Quarter, and Eighth notes) to format rhythms accurately.
- **Real-Time Sound Synthesizer**: Built-in flute-style polyphonic synthesizer powered by Tone.js for immediate audio feedback when composing or hovering over notes.
- **Interactive Sequence Playback**: Play back your entire composition with synchronized visual note highlighting and a live BPM tempo slider.
- **Global Key Transposition**: Shift entire melodies up or down by semitones with a single click while preserving rhythm and lyrics.
- **Lyric Annotation Mode**: Toggle an aligned lyrics track underneath each note to write lyrics or syllable guides.
- **Local Song Library**: Save multiple songs directly into your browser's persistent local storage, complete with metadata (title, composer, year, note count, and timestamps).
- **MIDI File Import**: Drag and drop standard `.mid` or `.midi` files to automatically parse and map notes into the 6-hole ocarina pitch range.
- **JSON Score Backup**: Export and import raw project JSON files to share or back up scores.
- **Clean PDF & Print Export**: Dedicated print styles hide all toolbar UI and render high-contrast sheet music formatted for standard printer paper.
- **Interactive Fingering Reference Chart**: Modal reference chart allowing users to browse and audition every single fingering and pitch.
- **Customizable Layouts**: Choose between 6, 8, or 10 columns per line with adjustable icon scaling for comfortable viewing.
- **Dark & Light Mode**: Seamless theme switching with high contrast for daytime and low-light practice sessions.

---

## Complete Step-by-Step Installation & Setup Guide

This guide assumes no prior programming experience and walks you through downloading the project, setting up the required environment, and running the application on your computer.

### Step 1: Install Node.js on Your Computer

To run the application locally, you need **Node.js** (which includes `npm`, the package manager).

1. Visit the official Node.js website: [https://nodejs.org](https://nodejs.org)
2. Download the **LTS (Long Term Support)** version recommended for most users.
3. Run the downloaded installer and follow the standard on-screen installation steps.
4. Verify that Node.js is installed by opening your **Terminal** (macOS/Linux) or **Command Prompt / PowerShell** (Windows) and running:
   ```bash
   node -v
   npm -v
   ```
   Both commands should output version numbers (e.g., `v20.x.x` and `10.x.x`).

---

### Step 2: Download the Source Code

You can obtain the project files in one of two ways:

#### Option A: Download as a ZIP File (Easiest)
1. On the GitHub repository page, click the green **Code** button near the top right.
2. Select **Download ZIP**.
3. Locate the downloaded `.zip` file in your Downloads folder and extract (unzip) it.
4. Open your Terminal or Command Prompt and change directory (`cd`) into the extracted folder:
   ```bash
   cd path/to/extracted/ocarina-studio-pro
   ```
   *(Tip: On Windows or Mac, you can type `cd ` and drag the folder directly into the terminal window).*

#### Option B: Clone with Git
If you have Git installed, run:
```bash
git clone https://github.com/your-username/ocarina-studio-pro.git
cd ocarina-studio-pro
```

---

### Step 3: Install Project Dependencies

Inside the project folder, run the following command to download and install all required libraries (React, Vite, Tone.js, Tailwind CSS, Lucide icons, etc.):

```bash
npm install
```

*Note: This process typically takes between 15 to 45 seconds depending on your internet connection. Once completed, a `node_modules` folder will be created.*

---

### Step 4: Start the Application

Start the local development server by running:

```bash
npm run dev
```

You will see terminal output similar to this:

```text
  VITE v6.x.x  ready in 250 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

---

### Step 5: Open the App in Your Browser

1. Open your preferred web browser (Google Chrome, Firefox, Safari, or Microsoft Edge).
2. Type `http://localhost:3000` into the address bar and press **Enter**.
3. You can now compose, save, listen to, and print your ocarina tablatures!

To stop the server at any time, return to your terminal window and press `Ctrl + C` (or `Cmd + C` on macOS).

---

## Quick User Guide

1. **Adding Notes to the Sheet**:
   - Click any note name (e.g., `C5`, `D5`, `E5`, `F#5`) in the left toolbar to append that fingering to the end of the sheet.
   - Click the **+ Add Note** tile at the end of the score grid to insert notes directly.
2. **Editing Existing Notes**:
   - Hover your mouse over any note on the sheet to reveal note controls.
   - Use the **-** and **+** buttons to step pitch up or down by semitones.
   - Use the duration dropdown to switch between Whole, Half, Quarter, and Eighth notes.
   - Use the copy button to duplicate a note or the `x` button to delete it.
3. **Playing Your Melody**:
   - Click **PLAY SEQUENCE** to listen to the song.
   - Drag the **BPM** slider to speed up or slow down playback.
4. **Saving and Loading**:
   - Click **Save Song** in the sidebar to store your current piece in the local browser library.
   - Click **My Library** to view all saved songs, load a previous draft, or delete old pieces.
   - Click **Start New Blank Score** whenever you want a fresh canvas.
5. **Printing Sheet Music**:
   - Click **Print PDF** or press `Ctrl + P` / `Cmd + P` to open your browser's print dialog. The print view automatically removes sidebars and menus, formatting only the clean score for physical paper or PDF export.

---

## Technical Stack

- **User Interface**: React 19, TypeScript
- **Styling**: Tailwind CSS v4, Crimson Pro (music typography), Plus Jakarta Sans
- **Audio Engine**: Tone.js (Polyphonic synthesized flute voice with acoustic envelopes)
- **MIDI Integration**: `@tonejs/midi`
- **Iconography**: Lucide React
- **Bundler & Dev Server**: Vite

---

## License & Usage Terms

This project is licensed for **Personal, Non-Commercial Educational and Home Use Only**.

- You are free to run, modify, study, and use this software on your personal devices for home enjoyment, hobby composing, personal practice, and non-profit educational instruction.
- Commercial redistribution, reselling, sublicensing, or incorporating this software into commercial products or paid services is strictly prohibited without prior written consent from the author.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.
