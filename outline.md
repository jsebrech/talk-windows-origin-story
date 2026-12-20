# Breaking Windows — Slide Outline

> Running thread: **clock speeds (MHz)** are noted at each step — together they trace how hardware determined software, from the 8080's 2 MHz to multi-GHz multi-core.

Draft for review. Conventions used below:

- **Goal** — the narrative job of the slide.
- **Facts** — bullet points; every fact carries a source link. Re-verify before the talk.
- **Photo** — suggested image. Most link to Wikimedia Commons. **Prefer open licenses**, but if only an image without a clear license is available, use it anyway. **Never use watermarked images.** Check the license on each file page before publishing.
- **Notes** — speaker cues and open questions.
- **Clean slides** — the deck itself stays minimal: title slides carry little text, and photo slides are just the photo, with little or no text on them. All talking points, facts, and speaker notes live in this file, not on the slides.
- **Prices** — every price carries a current-euro equivalent: historical USD adjusted for US CPI inflation to 2026, converted at ≈1.07 USD/EUR (December 2026), rounded. Calculators: [officialdata.org](https://www.officialdata.org), [in2013dollars.com](https://www.in2013dollars.com).

---

## Slide 1 — Title

- **Goal:** Hook: like all great stories, the Windows origin story is long and sordid, of heroes and villains, and begins with the humblest of beginnings.
- **Content:** Title "Breaking Windows", subtitle "The 50 year story from Altair to Azure".
- **Photo:** Classic waving Windows flag (1992–2001 era): [Windows Logo (1992-2001).svg](https://commons.wikimedia.org/wiki/File:Windows_Logo_(1992-2001).svg)

---

## Chapter 1 — The Altair & MS Basic (1975)

### Slide 2 — The cover that started it

- **Goal:** Show how tiny the beginning was: a kit computer on a magazine cover.
- **Facts:**
  - The Altair 8800, built by MITS in Albuquerque, appeared on the cover of the **January 1975 issue of Popular Electronics** — the first commercially successful personal computer. ([source](https://en.wikipedia.org/wiki/Altair_8800))
  - It was sold as a kit for about **$400** (≈ **€2,300** today; about $600 assembled, ≈ **€3,500** today), based on the **Intel 8080 @ 2 MHz** (8-bit), with 256 bytes of RAM and no screen — just switches and LEDs on the front panel. ([source](https://fr.wikipedia.org/wiki/Altair_8800))
- **Photo:** The **January 1975 Popular Electronics cover** featuring the Altair 8800 — scan via [DigiBarn](https://digibarn.com/collections/mags/pe-jan-1975/index.html) or the [Internet Archive full-issue scan](https://archive.org/details/197501PopularElectronics) ([direct cover image](https://archive.org/services/img/197501PopularElectronics)). ⚠️ © Ziff-Davis 1975, not open license (permitted per convention; no open version exists). Alternate: Ed Roberts (MITS founder) with the Altair 8800: [Computer History Museum](https://www.computerhistory.org/revolution/personal-computers/17/312/1143).

### Slide 3 — BASIC for the Altair: software vendors, not yet OS vendors

- **Goal:** Tell how Gates and Allen made BASIC for the Altair, demoed it, and founded Microsoft — as **software vendors for microcomputers, not yet OS vendors** (that story starts with MS-DOS in chapter 2). Notes simplified to the most interesting beats.
- **Facts:**
  - In Paul Allen's account, they **bluffed** Ed Roberts — no code written yet — then built an **8080 simulator on a PDP-10 mainframe** and wrote the interpreter in about **eight weeks** (Gates, Allen; floating-point by **Monte Davidoff**), without ever touching an Altair. ([source](https://paulallen.com/Futurist/Microsoft.aspx), [source](https://en.wikipedia.org/wiki/Altair_BASIC))
  - The demo worked first try: Allen flew to Albuquerque with the BASIC on **paper tape**; it printed `READY`, and `PRINT 2+2` answered `4`. ([source](https://en.wikipedia.org/wiki/Altair_8800))
  - Gates joined him and they formed **Microsoft** — then spelled **"Micro-Soft"** — in **1975** in Albuquerque. ([source](https://en.wikipedia.org/wiki/Altair_8800), [source](https://en.wikipedia.org/wiki/Microsoft))
  - **Altair BASIC** became Microsoft's first product, licensed **per copy** (reported **$35**, ≈ **€205** today) and ported across the growing range of 8/16-bit microcomputers — the software-vendor launch. ([source](https://en.wikipedia.org/wiki/Altair_BASIC), [source](https://en.wikipedia.org/wiki/Microsoft_BASIC), [source](https://fr.wikipedia.org/wiki/Altair_8800))
  - Not yet an OS vendor: the Altair ran MITS's own monitor software and the dominant OS was **CP/M** from **Digital Research**; Microsoft's OS story starts with **86-DOS/MS-DOS** in chapter 2. ([source](https://en.wikipedia.org/wiki/Altair_8800), [source](https://en.wikipedia.org/wiki/CP/M))
- **Photo:** Gates and Allen at Lakeside School, 1970 (kept): [Paul Allen and Bill Gates at Lakeside School in 1970](https://commons.wikimedia.org/wiki/File:Paul_Allen_and_Bill_Gates_at_Lakeside_School_in_1970.jpg). Alternate: the 1977 Albuquerque [Bill Gates mugshot](https://commons.wikimedia.org/wiki/File:Bill_Gates_mugshot.png).
- **Notes:** Best anecdotes if time allows: Allen wrote the missing **bootloader in 8080 machine code on the plane** before landing ([source](https://en.wikipedia.org/wiki/Altair_BASIC)); Gates' **1976 Open Letter to Hobbyists** declared that software must be paid for ([source](https://en.wikipedia.org/wiki/Open_Letter_to_Hobbyists)).

---

## Chapter 2 — The IBM PC & MS-DOS (1981)

### Slide 4 — Project Chess: IBM's rushed skunkworks and the accidental open platform

- **Goal:** Show how IBM built a PC in about a year — and why that rush made it an open platform others could clone.
- **Facts:**
  - IBM developed its personal computer in a skunkworks codenamed **Project Chess**, with funding and authority to do "whatever was needed" in the given timeframe; the **IBM PC (model 5150)** was announced **August 12, 1981**. ([source](https://en.wikipedia.org/wiki/IBM_Personal_Computer))
  - The rush forced shortcuts: **off-the-shelf parts** — **Intel 8088 @ 4.77 MHz** (double the Altair's 2 MHz, still an 8-bit external bus) — an outside operating system, and publicly documented hardware. Only the **BIOS** was proprietary. ([source](https://en.wikipedia.org/wiki/IBM_Personal_Computer), [source](https://sv.wikipedia.org/wiki/IBM_PC), [source](https://en.wikipedia.org/wiki/BIOS))
  - That made it an **accidentally open platform**: once the BIOS could be clean-room reverse-engineered, anyone could build a compatible machine. ([source](https://en.wikipedia.org/wiki/BIOS), [source](https://en.wikipedia.org/wiki/IBM_PC_compatible))
- **Photo:** Better IBM PC photo wanted (current Wikimedia shots disliked). Options: [Smithsonian IBM PC 5150 object photos](https://americanhistory.si.edu/collections/object/nmah_1323282), [CHM "This Day in History"](https://www.computerhistory.org/tdih/august/12/), or [Commons CC-BY alternative](https://commons.wikimedia.org/wiki/File:IBM_PC_5150_(1).jpg). Current: [IBM PC 5150 with green monitor](https://commons.wikimedia.org/wiki/File:IBM_PC_5150.jpg).

### Slide 5 — Gates buys QDOS: the $50,000 deal that made Microsoft an OS vendor

- **Goal:** The famous purchase that turned a language vendor into an OS vendor.
- **Facts:**
  - IBM needed an OS fast: **CP/M** wasn't ready, and in discussions Gates mentioned **86-DOS**; IBM told him to get a license. ([source](https://en.wikipedia.org/wiki/86-DOS), [source](https://lunduke.substack.com/p/quick-and-dirty-the-story-of-86-dos))
  - 86-DOS began as **QDOS** ("Quick and Dirty Operating System"), written by **Tim Paterson** at Seattle Computer Products in about **4,000 lines of 8086 assembly** (started April 1980; v0.10 in July 1980) to give SCP's 8086 boards an OS. ([source](https://fr.wikipedia.org/wiki/Tim_Paterson), [source](https://de.wikipedia.org/wiki/Tim_Paterson), [source](https://en.wikipedia.org/wiki/86-DOS))
  - Microsoft took a **non-exclusive license for $25,000** in December 1980 (≈ **€95,000** today), then paid **$50,000 flat for the exclusive rights** in 1981 (≈ **€172,000** today); on **July 27, 1981** it was renamed **MS-DOS**, and Paterson was hired to port it to the PC's **8088 @ 4.77 MHz** (the 8086's original spec: 5 MHz). ([source](https://en.wikipedia.org/wiki/86-DOS), [source](https://de.wikipedia.org/wiki/Tim_Paterson), [source](https://de.wikipedia.org/wiki/Seattle_Computer_Products), [source](https://en.wikipedia.org/wiki/Tim_Paterson))
  - IBM shipped it as **PC DOS**, but Microsoft kept the right to sell **MS-DOS** to everyone else. ([source](https://en.wikipedia.org/wiki/MS-DOS))
- **Photo:** Tim Paterson portrait — ⚠️ **no open-license portrait exists** (none on Wikipedia/Commons; his old company domain is parked). Options: a press/interview photo supplied by you (©, permitted per convention), or substitute the hardware he built (SCP 8086 board / 86-DOS listings). See open questions.

### Slide 6 — The clones: IBM's open platform becomes Microsoft's meteoric success

- **Goal:** Show how the clone industry turned MS-DOS licensing into a goldmine for Microsoft.
- **Facts:**
  - Compaq's **Portable** (announced November 1982, shipped March 1983) used a **clean-room reverse-engineered BIOS**; **Phoenix BIOS** (May 1984) then let any OEM build compatible clones without reverse-engineering — fueling both the clone industry and **sales of non-IBM versions of DOS**. ([source](https://en.wikipedia.org/wiki/BIOS), [source](https://en.wikipedia.org/wiki/Compaq_Portable))
  - The Compaq Portable cost **$2,995** (≈ **€9,400** today) and sold **53,000 units in year one** for **$111 million** revenue (≈ **€350 million** today) — an American business record, beaten by its own sequels ($329M, then $503.9M). It ran **Compaq-DOS**, an MS-DOS variant. ([source](https://en.wikipedia.org/wiki/Compaq_Portable))
  - Every clone needed an OS, and PC DOS was IBM's alone: clone builders bought **MS-DOS from Microsoft** — IBM's open-hardware mistake became Microsoft's software goldmine. ([source](https://en.wikipedia.org/wiki/BIOS), [source](https://en.wikipedia.org/wiki/MS-DOS))
- **Photo:** [Compaq Portable](https://commons.wikimedia.org/wiki/File:Compaq_portable.jpg) (Commons) — the clone that started the flood.

---

## Chapter 3 — Detour: the birth of the GUI (1968–1984)

### Slide 7 — The Mother of All Demos (1968): where the GUI was conceived

- **Goal:** Detour: before Windows could exist, someone had to invent the GUI.
- **Facts:**
  - On **December 9, 1968**, **Douglas Engelbart** (SRI's Augmentation Research Center) gave a 90-minute live demo of NLS in San Francisco: **windows, hypertext, graphics, video conferencing, word processing, collaborative editing** — and **the computer mouse**. ([source](https://en.wikipedia.org/wiki/The_Mother_of_All_Demos))
  - It spawned the Xerox PARC projects of the 1970s and influenced the operating systems of the **Macintosh** and **Microsoft Windows**. The name "Mother of All Demos" was coined later by journalist **Steven Levy**. ([source](https://en.wikipedia.org/wiki/The_Mother_of_All_Demos))
- **Photo:** [Engelbart's prototype mouse](https://commons.wikimedia.org/wiki/File:Douglas_Engelbart's_prototype_mouse_-_Computer_History_Museum.jpg) (Commons/CHM, open) — or photos from the demo itself via the [article](https://en.wikipedia.org/wiki/The_Mother_of_All_Demos).

### Slide 8 — Xerox Star (1981): the GUI Xerox didn't know what to do with

- **Goal:** The first commercial GUI — and a company that failed to capitalize on it.
- **Facts:**
  - The **Xerox 8010 Star** (1981) was the **first commercial computer with a GUI**: desktop, icons, windows, menus, mouse, WYSIWYG printing and Ethernet — built by Xerox SDD from PARC research. ([source](https://de.wikipedia.org/wiki/Xerox_Star), [source](https://pl.wikipedia.org/wiki/Xerox_Star))
  - Price: about **$75,000** for a basic system (workstation + server + laser printer) and **$16,595 per additional workstation** (≈ **€57,000** today). Only ~**15–25,000** machines sold — a commercial failure. ([source](https://en.wikipedia.org/wiki/Xerox_Star), [source](https://fr.wikipedia.org/wiki/Xerox_Star), [source](https://pl.wikipedia.org/wiki/Xerox_Star))
  - Xerox, a copier company, **never commercialized its computing research**; its closed, proprietary approach stifled third-party development. The GUI was sitting there for others to take. ([source](https://fr.wikipedia.org/wiki/Xerox_Star), [source](https://en.wikipedia.org/wiki/Xerox_Daybreak))
- **Photo:** [Xerox Star 8010 hardware](https://commons.wikimedia.org/wiki/File:Xerox_Star_8010.jpg) (CC-BY) and [GUI screenshot](https://commons.wikimedia.org/wiki/File:Xerox_Star_ViewPoint.png) — check the screenshot's license before use.

### Slide 9 — The Macintosh (1984): the first popular GUI

- **Goal:** Apple puts the GUI in millions of homes — and makes DOS look antiquated.
- **Facts:**
  - Introduced **January 24, 1984** at **$2,495** (≈ **€7,600** today), launched with Ridley Scott's **"1984"** Super Bowl ad; **70,000 units** sold by May 3, 1984. ([source](https://en.wikipedia.org/wiki/Macintosh_128K))
  - Hardware: **Motorola 68000 @ 7.8336 MHz**, **128 KB RAM**, built-in 9-inch screen and single-button mouse — the first successful mass-market GUI computer. ([source](https://en.wikipedia.org/wiki/Compact_Macintosh), [source](https://en.wikipedia.org/wiki/Macintosh_128K))
  - Jobs was inspired by a **1979 visit to Xerox PARC** — where he saw the **Alto**, not the Star — leading to Lisa and then Mac. Against the Mac's GUI, **MS-DOS looked antiquated**; Microsoft's answer would be Windows. ([source](https://de.wikipedia.org/wiki/Xerox_Star), [source](https://pl.wikipedia.org/wiki/Xerox_Star))
- **Photo:** **[Steve Jobs and Macintosh computer, January 1984, by Bernard Gotfryd](https://commons.wikimedia.org/wiki/File:Steve_Jobs_and_Macintosh_computer,_January_1984,_by_Bernard_Gotfryd_-_edited_2.jpg)** — Library of Congress, **no known copyright restrictions**; the Mac is running, GUI on screen. Alternate: [Macintosh 128k hardware](https://commons.wikimedia.org/wiki/File:Macintosh_128k.jpg) (CC-BY-SA).

---

## Chapter 4 — DOS-based Windows (1985–2000)

### Slide 10 — Windows 1.0: a shell, not an OS

- **Goal:** Windows arrives as Microsoft's answer to the Mac's GUI — but as a shell *on top of* DOS, not a new OS.
- **Facts:**
  - **Windows 1.0** shipped on **November 20, 1985** for **$99** (≈ **€290** today). It was not a complete operating system but an **"operating environment"** extending MS-DOS. ([source](https://en.wikipedia.org/wiki/Windows_9x), [source](https://www.computerhope.com/history/windows.htm))
  - It was initially named **"Interface Manager"**; marketing head **Rowland Hanson** argued "Windows" would sell better. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - It achieved little popularity. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - Minimum hardware: an **8088 @ 4.77 MHz** PC with just **256 KB RAM** and MS-DOS 2.0 — a graphical shell on hardware built for text. ([source](https://es.wikipedia.org/wiki/Windows_1.0), [source](https://sv.wikipedia.org/wiki/IBM_PC))
- **Photo:** Browse [Windows 1.x/2.x screenshots on Commons](https://commons.wikimedia.org/wiki/Category:Windows_screenshots)

### Slide 11 — Windows 3.0: the breakthrough

- **Goal:** The moment Windows became a real product — and the moment that later poisoned the IBM relationship.
- **Facts:**
  - **Windows 3.0** was released on **May 22, 1990** and scored a significant success, adding **virtual memory** and better multitasking of old DOS software. ([source](https://www.computerhope.com/history/windows.htm), [source](https://en.wikipedia.org/wiki/Windows_9x))
  - Windows 3.1 followed on **April 6, 1992**, dropping real-mode support. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - Each mode mapped to a CPU class: real mode on 8088, standard mode on the **80286** (IBM PC/AT, **6 MHz**, 1984), and full **386 enhanced mode with virtual memory** only on the 32-bit **80386** — first shipped in Compaq's **Deskpro 386 @ 16 MHz** (1986). ([source](https://en.wikipedia.org/wiki/Windows_3.0), [source](https://pl.wikipedia.org/wiki/IBM_PC/AT), [source](https://en.wikipedia.org/wiki/Compaq_Deskpro_386))
- **Photo:** [Windows 3.1 screenshots category](https://commons.wikimedia.org/wiki/Category:Windows_3.1_screenshots)

### Slide 12 — Windows 95: the phenomenon

- **Goal:** The biggest consumer launch in the story; still DOS underneath.
- **Facts:**
  - **Windows 95** reached retail on **August 24, 1995** and sold **over one million copies within four days**. ([source](https://en.wikipedia.org/wiki/Windows_95), [source](https://www.computerhope.com/history/windows.htm))
  - It introduced the **Start menu, taskbar, Windows Explorer**, long filenames and **Plug and Play**, and moved to a **32-bit preemptive** architecture — while still booting from MS-DOS. ([source](https://en.wikipedia.org/wiki/Windows_95), [source](https://fr.wikipedia.org/wiki/Windows_95))
  - The startup sound was composed by **Brian Eno**; the launch campaign used the Rolling Stones' **"Start Me Up"**. ([source](https://fr.wikipedia.org/wiki/Windows_95), [source](https://en.wikipedia.org/wiki/Windows_95))
  - Official minimum: **386DX** (as slow as **12–16 MHz**) with **4 MB RAM**; Microsoft recommended a **486 with 8 MB** for acceptable performance. ([source](https://en.wikipedia.org/wiki/Windows_95))
- **Photo:** [Windows 95 screenshots category](https://commons.wikimedia.org/wiki/Category:Windows_95_screenshots)

### Slide 13 — The end of the DOS line

- **Goal:** Set up the problem: the 9x kernel was a dead end.
- **Facts:**
  - **Windows 98** (1998) and **Windows Me** (2000) followed; Me was the **third and last** of the Windows 9x line, all built on the Windows 95 kernel with MS-DOS underneath. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - In 1998 Windows held about **82% of operating system market share** — dominance built on a fragile foundation. ([source](https://en.wikipedia.org/wiki/Windows_9x))
- **Notes:** Transition line: "Meanwhile, in a building at Microsoft, a small team was building the replacement. In secret."

---

## Chapter 5 — The Divorce (1985–1992)

### Slide 14 — The partnership: OS/2

- **Goal:** Microsoft and IBM were supposed to build the future *together*.
- **Facts:**
  - In **August 1985** IBM and Microsoft agreed to build **OS/2** together as the successor to MS-DOS, with protected memory and real multitasking. ([source](https://www.geschichte-der-informatik.de/articles/dead_end_os2/))
- **Photo:** [OS/2 Warp 3 running in 86Box](https://commons.wikimedia.org/wiki/File:86Box_with_OS2_Warp_3_installed_and_running_3270_Telnet.png) or the [OS/2 logo](https://commons.wikimedia.org/wiki/File:Os2logo.svg)

### Slide 15 — The split

- **Goal:** Windows' success destroyed the partnership; Microsoft walked away with both prized assets.
- **Facts:**
  - Microsoft concluded users wanted **Windows**, and the partnership came apart over how to position OS/2 against it. ([source](https://www.geschichte-der-informatik.de/articles/dead_end_os2/))
  - The divorce took place around **1990–1992**: IBM took sole responsibility for 32-bit OS/2; Microsoft kept Windows and took over development of **OS/2 3.0**, internally known as **"NT OS/2"**. ([source](https://www.theregister.com/Print/2012/11/27/the_os_wars_os2_25years_old/), [source](https://arstechnica.com/information-technology/2019/11/half-an-operating-system-the-triumph-and-tragedy-of-os2/3/), [source](https://archive.seattletimes.com/archive/19920629/1499582/computers----microsoft-ibm-set-battle-lines----divorce-is-deeper-than-first-thought))
  - IBM's OS/2 2.0 (April 1992) introduced the **Workplace Shell**, pioneering drag-into-folders and right-click context menus. ([source](https://www.britannica.com/technology/IBM-OS-2))
- **Notes:** Key story beat: "Microsoft didn't just keep Windows. It kept the secret project that was supposed to be OS/2's future."

---

## Chapter 6 — The NT Skunkworks (1988–1993)

### Slide 16 — Dave Cutler leaves DEC

- **Goal:** Introduce the legend who built the kernel everything runs on today.
- **Facts:**
  - **Dave Cutler**, architect of DEC's **RSX-11M** and **VMS**, left Digital Equipment Corporation for Microsoft in **October 1988** and led the development of Windows NT. ([source](https://en.wikipedia.org/wiki/Dave_Cutler))
  - DEC had just cancelled his next-generation OS project, **MICA**, the intended successor to VMS. ([source](https://www.basicinputoutput.com/2014/10/the-inside-story-of-windows-nt.html))
- **Photo:** The machine behind VMS: [DEC VAX-11/750](https://commons.wikimedia.org/wiki/File:VAX-11-750.jpg)

### Slide 17 — The secret project

- **Goal:** The skunkworks itself: a clean-sheet 32-bit kernel, built in parallel with the OS/2 work.
- **Facts:**
  - Development of Windows NT began in **late 1988**, with many engineers arriving from DEC alongside Cutler. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - It was designed to be **portable across CPU architectures** via a **Hardware Abstraction Layer (HAL)** — x86, MIPS, DEC Alpha. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - The **x86 port happened as a skunkworks within the skunkworks**: engineers did it on **weekends and evenings** because Cutler had "less than zero interest" in x86. ([source](https://neilrieck.net/docs/Windows-NT_is_VMS_re-implemented.html))
  - The project was first called **"NT OS"** / **"NT OS/2"** — a trace survives in today's kernel filename **ntoskrnl.exe**. ([source](https://it.wikipedia.org/wiki/Windows_NT_3.1))
  - The target chips set the agenda: the **i860 XR @ 25–40 MHz** (codenamed **N10** — Microsoft engineers coined **'NT' from 'N-ten'**), then **MIPS R3000 @ 20–33 MHz**, and later the 64-bit **DEC Alpha 21064 @ 150–200 MHz** (1992–93). ([source](https://en.wikipedia.org/wiki/Intel_i860), [source](https://en.wikipedia.org/wiki/R3000), [source](https://es.wikipedia.org/wiki/Alpha_21064))
- **Photo:** [Windows NT logo](https://commons.wikimedia.org/wiki/File:Windows_NT_logo.svg)

### Slide 18 — The DEC lawsuit

- **Goal:** The one scandal of the project — and its silent resolution.
- **Facts:**
  - DEC accused Cutler of bringing **MICA's source code** to Microsoft and sued. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - Rather than going to court, Microsoft settled with DEC: reported figures vary — **$65–100 million** (≈ **€150–220 million** today) — plus commitments to market VMS, train DEC personnel, and keep supporting DEC's **Alpha** processor in Windows NT. ([source](https://en.wikipedia.org/wiki/Windows_NT))
- **Notes:** Figure caveat: the often-repeated **$150 million** is NT's *development cost*, not the settlement ([source](https://en.wikipedia.org/wiki/Windows_NT_3.1)); one contemporary account put the total settlement package at ~$105 million including support commitments ([source](https://www.techmonitor.ai/technology/dec_forced_microsoft_into_alliance_with_legal_threat)). Primary long-form source: G. Pascal Zachary's *Showstopper!* (1994). ([source](https://en.wikipedia.org/wiki/Showstopper!))

### Slide 19 — Windows NT 3.1 ships

- **Goal:** The new foundation arrives — wearing a familiar face.
- **Facts:**
  - **Windows NT 3.1** was released on **July 27, 1993**, using the **Windows 3.1 interface** over an entirely new kernel. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - The new kernel brought **preemptive multitasking**, the **NTFS** file system, and **native Unicode**. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - NT's reported **development cost: $150 million** (≈ **€325 million** today) — 250 programmers wrote 5.6 million lines of code. ([source](https://en.wikipedia.org/wiki/Windows_NT_3.1))
  - Steep hardware gate: x86 minimum **386DX @ 25 MHz** with **16 MB RAM** (recommended **486DX @ 33 MHz**, 32 MB) — high requirements limited sales at launch. ([source](https://pl.wikipedia.org/wiki/Windows_NT_3.1), [source](https://en.wikipedia.org/wiki/Windows_NT_3.1))
  - The definitive account of the project is **G. Pascal Zachary's *Showstopper!*** (1994). ([source](https://en.wikipedia.org/wiki/Showstopper!))
- **Photo:** NT 3.1 screenshots — see the "Screenshots of Windows NT 3.1" subcategory in [Windows screenshots on Commons](https://commons.wikimedia.org/wiki/Category:Windows_screenshots)

---

## Chapter 7 — Modern Windows (2001–today)

### Slide 20 — Windows XP: one kernel to rule them all

- **Goal:** The two lines finally merge; the NT kernel goes consumer.
- **Facts:**
  - **Windows XP** shipped on **October 25, 2001**, the **first consumer Windows not based on the Windows 95 kernel or MS-DOS**. ([source](https://en.wikipedia.org/wiki/Windows_XP))
  - It was the result of project **"Whistler"**, which unified the consumer and business Windows lines on the **NT kernel**. ([source](https://en.wikipedia.org/wiki/Windows_XP))
  - By 2001 the minimum was a **233 MHz** CPU with **64 MB RAM** (recommended **300 MHz**, 128 MB) — over 100× the Altair's clock speed. ([source](https://en.wikipedia.org/wiki/Windows_XP))
  - Its default wallpaper, **Bliss**, was photographed by **Charles O'Rear** in **January 1996** near the Napa–Sonoma county line; Microsoft bought full rights in 2000, and it has been called possibly **the most-viewed photograph in history**. ([source](https://en.wikipedia.org/wiki/Bliss_(photograph)))
- **Photo:** *Bliss* itself is copyrighted (Microsoft/Corbis) — either license it or use a freely licensed photo of the Sonoma hill today; background and options in the [Bliss article](https://en.wikipedia.org/wiki/Bliss_(photograph)).

### Slide 21 — One kernel, many editions: Home & Pro

- **Goal:** Same foundation, different packaging.
- **Facts:**
  - **Windows 10** (July 2015) was delivered "as a service" with continuous feature updates; **Windows 11** (October 2021) centered the taskbar and raised the hardware floor to **1 GHz dual-core 64-bit**, 4 GB RAM, **TPM 2.0 and Secure Boot** — software now gating on hardware security features, not just speed. ([source](https://en.wikipedia.org/wiki/Windows_10), [source](https://en.wikipedia.org/wiki/Windows_11), [source](https://sv.wikipedia.org/wiki/Windows_11))
  - **Home vs Pro**: Pro adds business and power-user features such as **BitLocker** encryption, domain join, Remote Desktop hosting and **Hyper-V** virtualization — all on the same NT kernel as Home. ([source](https://en.wikipedia.org/wiki/Windows_11), [source](https://en.wikipedia.org/wiki/BitLocker))
  - Every version since XP — 10 and 11 included — runs on the **Windows NT kernel**. ([source](https://en.wikipedia.org/wiki/Windows_kernel))
- **Photo:** [Windows 11 screenshots category](https://commons.wikimedia.org/wiki/Category:Windows_11_screenshots)

### Slide 22 — Windows in the cloud: Azure

- **Goal:** The NT kernel leaves the desk and runs the data center.
- **Facts:**
  - Microsoft announced the **Azure Services Platform at PDC 2008**; **Dave Cutler** was a lead developer on it. ([source](https://en.wikipedia.org/wiki/Dave_Cutler))
  - **Windows Server** is the foundation of Azure's Windows offerings — e.g. **Windows Server 2022** has an **Azure Datacenter** edition designed for the Azure platform. ([source](https://en.wikipedia.org/wiki/Windows_Server_2022))
- **Photo:** Dave Cutler at a Windows Azure event: [DavidCutler WindowsAzure.JPG](https://commons.wikimedia.org/wiki/File:DavidCutler_WindowsAzure.JPG)

### Slide 23 — Windows on Xbox

- **Goal:** And it runs your games console, too.
- **Facts:**
  - The **Xbox One** (2013) based its OS on **Windows 8 Core**, part of Microsoft's "Windows Everywhere" approach. ([source](https://en.wikipedia.org/wiki/Xbox_system_software))
  - Its host OS was an optimized version of Microsoft's **Hyper-V** virtualization host; **Cutler joined the Xbox team in 2012** and worked on it. ([source](https://en.wikipedia.org/wiki/Dave_Cutler), [source](https://www.zdnet.com/article/microsofts-xbox-one-whats-windows-got-to-do-with-it/))
  - Console silicon: the Xbox One's **8-core AMD Jaguar @ 1.75 GHz** — the NT-derived host OS on custom console hardware. ([source](https://fr.wikipedia.org/wiki/Jaguar_(microarchitecture)), [source](https://en.wikipedia.org/wiki/Xbox_One))
- **Photo:** [Xbox One console](https://commons.wikimedia.org/wiki/File:Xbox-One-Console-FL.jpg)

---

## Slide 24 — Closing

- **Goal:** Land the through-line.
- **Content:** "From a BASIC interpreter on paper tape for a **2 MHz** 8080 in 1975 to the NT kernel in your **multi-GHz** PC, in Azure's data centers, and inside your Xbox — that's the origin story of Windows." Thank you / questions.
- **Photo:** Reuse the title slide's classic waving Windows flag to bookend the story.

---

## Open questions for review

1. Chapter order: the divorce (Ch. 5) currently sits between DOS-Windows and NT. Alternative: tell NT first, then the divorce as "why NT mattered".
2. Slide count: 24 slides is ~35–45 min of talking. Trim candidates: slide 18 (DEC lawsuit), slide 21 (editions); the GUI detour (slides 7–9) could compress to two slides.
3. Photo licensing: the Popular Electronics cover, the Xerox Star GUI screenshot, Windows screenshots and *Bliss* need a per-image license check before publishing.
4. **IBM PC photo (slide 4):** current Wikimedia shots disliked — pick from the Smithsonian/CHM/alternate Commons options linked on the slide.
5. **Paterson portrait (slide 5):** no open-license portrait exists — supply one, or approve a hardware substitute.
6. Do we want a timeline slide at the start (1975 → today) as an orientation aid?
