# Breaking Windows — Slide Outline

Draft for review. Working conventions (sources, prices, MHz thread, photo licensing, clean slides) live in [AGENTS.md](AGENTS.md).

## Chapters

- [Chapter 1 — The Altair & MS Basic (1975)](#chapter-1)
- [Chapter 2 — The IBM PC & MS-DOS (1981)](#chapter-2)
- [Chapter 3 — Detour: the birth of the GUI (1968–1984)](#chapter-3)
- [Chapter 4 — Windows, OS/2 & the divorce (1985–1995)](#chapter-4)
- [Chapter 5 — The NT Skunkworks: meanwhile (1988–1993)](#chapter-5)
- [Chapter 6 — Modern Windows (2001–today)](#chapter-6)

---

## Slide 1 — Title

- **On slide:** White background; waving Windows flag SVG (`images/flag-windows.svg`) centered in the upper half; below it the title **“Breaking Windows”** in large bold type and the subtitle **“The 50 year story from Altair to Azure”** in smaller gray type. No other text.
- **Goal:** Hook: like all great stories, the Windows origin story is long and sordid, of heroes and villains, and begins with the humblest of beginnings.
- **Content:** Title "Breaking Windows", subtitle "The 50 year story from Altair to Azure".
- **Photo:** Classic waving Windows flag (1992–2001 era): [Windows Logo (1992-2001).svg](https://commons.wikimedia.org/wiki/File:Windows_Logo_(1992-2001).svg)

---

<a id="chapter-1"></a>

## Chapter 1 — The Altair & MS Basic (1975)

### Slide 2 — The cover that started it

- **On slide:** Photo slide — the January 1975 Popular Electronics cover (`images/popular-electronics-1975-01.jpg`) centered on white (max 80% slide width). Caption centered directly below the image in small gray type: **“Popular Electronics — January 1975”**. No other text.
- **Goal:** Show how tiny the beginning was: a kit computer on a magazine cover.
- **Facts:**
  - The Altair 8800, built by MITS in Albuquerque, appeared on the cover of the **January 1975 issue of Popular Electronics** — the first commercially successful personal computer. ([source](https://en.wikipedia.org/wiki/Altair_8800), [Internet Archive full-issue scan](https://archive.org/details/197501PopularElectronics), [DigiBarn cover scan](https://digibarn.com/collections/mags/pe-jan-1975/index.html))
  - It was sold as a kit for about **$400** (≈ **€2,300** today; about $600 assembled, ≈ **€3,500** today), based on the **Intel 8080 @ 2 MHz** (8-bit), with 256 bytes of RAM and no screen — just switches and LEDs on the front panel. ([source](https://fr.wikipedia.org/wiki/Altair_8800))
- **Photo:** The **January 1975 Popular Electronics cover** featuring the Altair 8800 — scan via [DigiBarn](https://digibarn.com/collections/mags/pe-jan-1975/index.html) or the [Internet Archive full-issue scan](https://archive.org/details/197501PopularElectronics) ([direct cover image](https://archive.org/services/img/197501PopularElectronics)). ⚠️ © Ziff-Davis 1975, not open license (permitted per convention; no open version exists). Alternate: Ed Roberts (MITS founder) with the Altair 8800: [Computer History Museum](https://www.computerhistory.org/revolution/personal-computers/17/312/1143).

- **Notes:** Ed Roberts biography — the road to the Altair:
  - **Hobbyist and Air Force engineer:** Before MITS, Roberts had built analog computers and digital machines using relay logic. He had been an enlisted airman before the Air Force sent him to **Oklahoma State University**, where he earned an electrical-engineering degree and was commissioned. In **1968** he was assigned to the Effects Branch of the **Air Force Weapons Laboratory at Kirtland Air Force Base, Albuquerque**; one early task was buying the lab's HP 9100 desktop computer, for which he soon wrote a transistor-amplifier program. ([Forrest M. Mims III, “The Altair story; early days at MITS”](https://www.atarimagazines.com/creative/v10n11/17_The_Altair_story_early_d.php), [CHM oral-history catalog](https://www.computerhistory.org/collections/catalog/102740010))
  - **MITS began with model rockets:** In **late 1969**, Roberts, **Forrest Mims, Stan Cagle and Bob Zaller** formed MITS to sell telemetry and other electronics kits to model-rocket hobbyists; early assembly happened in Roberts's garage. Sales were modest, and by **November 1970** Roberts had bought out Mims and Cagle and was steering the company toward calculators. ([Mims](https://www.atarimagazines.com/creative/v10n11/17_The_Altair_story_early_d.php))
  - **Calculators made MITS successful — then nearly sank it:** The **MITS 816 calculator** was the **November 1971 Popular Electronics** cover project and made MITS profitable. As big calculator makers entered the market, MITS was forced out and was deeply in debt by **1974**, prompting Roberts to look for a more powerful product. ([Mims](https://www.atarimagazines.com/creative/v10n11/17_The_Altair_story_early_d.php))
  - **The Altair was a rescue project with an expansion bus:** Roberts and **Bill Yates** developed the Altair around Intel's new **8080** in **1974**. Roberts designed the interface, **256-byte RAM**, **2 MHz clock** and front panel; Yates laid out the circuit boards. Roberts also included an **open bus** for memory and peripheral cards. *Popular Electronics* editors **Art Salsberg and Les Solomon** were already looking for an 8080 computer project for the January 1975 issue; when the prototype was apparently lost or stolen in transit, Yates built a non-functional mock-up for the cover. ([Mims](https://www.atarimagazines.com/creative/v10n11/17_The_Altair_story_early_d.php))
  - **After the Altair:** Roberts sold MITS to **Pertec in 1977**, moved to Georgia, studied medicine and became a small-town doctor. Bill Gates and Paul Allen remembered him as an early mentor who was willing to take a chance on two young computer enthusiasts. ([Mims](https://www.atarimagazines.com/creative/v10n11/17_The_Altair_story_early_d.php), [Microsoft's remembrance](https://blogs.microsoft.com/blog/2010/04/01/remembering-ed-roberts/), [CHM oral-history catalog](https://www.computerhistory.org/collections/catalog/102740010))

### Slide 3 — BASIC for the Altair: software vendors, not yet OS vendors

- **On slide:** Photo slide — Gates and Allen at Lakeside School (`images/gates-allen-lakeside-1970.jpg`) centered on white. No caption, no other text.
- **Goal:** Tell how Gates and Allen made BASIC for the Altair, demoed it, and founded Microsoft — as **software vendors for microcomputers, not yet OS vendors** (that story starts with MS-DOS in chapter 2). Notes simplified to the most interesting beats.
- **Facts:**
  - In Paul Allen's account, they **bluffed** Ed Roberts — no code written yet — then built an **8080 simulator on a PDP-10 mainframe** and wrote the interpreter in about **eight weeks** (Gates, Allen; floating-point by **Monte Davidoff**), without ever touching an Altair. ([source](https://paulallen.com/Futurist/Microsoft.aspx), [source](https://en.wikipedia.org/wiki/Altair_BASIC))
  - The demo worked first try: Allen flew to Albuquerque with the BASIC on **paper tape**; it printed `READY`, and `PRINT 2+2` answered `4`. ([source](https://en.wikipedia.org/wiki/Altair_8800))
  - Gates joined him and they formed **Microsoft** — then spelled **"Micro-Soft"** — in **1975** in Albuquerque. ([source](https://en.wikipedia.org/wiki/Altair_8800), [source](https://en.wikipedia.org/wiki/Microsoft), [Microsoft: History of Microsoft, 1975](https://learn.microsoft.com/en-us/shows/history/history-of-microsoft-1975))
  - **Altair BASIC** became Microsoft's first product and was licensed **per copy** through MITS: Microsoft reportedly received **$35 per copy** sold bundled with an Altair (≈ **€205** today) — that was Microsoft's royalty, not the retail price; the retail versions themselves listed at **$60–$350** in October 1975 (≈ **€350–€2,050** today, depending on version and hardware bundle). It was ported across the growing range of 8/16-bit microcomputers — the software-vendor launch. ([source](https://en.wikipedia.org/wiki/Altair_BASIC), [source](https://en.wikipedia.org/wiki/Microsoft_BASIC), [source](https://fr.wikipedia.org/wiki/Altair_8800))
  - Not yet an OS vendor: the Altair ran MITS's own monitor software and the dominant OS was **CP/M** from **Digital Research**; Microsoft's OS story starts with **86-DOS/MS-DOS** in chapter 2. ([source](https://en.wikipedia.org/wiki/Altair_8800), [source](https://en.wikipedia.org/wiki/CP/M))
- **Photo:** Gates and Allen at Lakeside School, 1970 (kept): [Paul Allen and Bill Gates at Lakeside School in 1970](https://commons.wikimedia.org/wiki/File:Paul_Allen_and_Bill_Gates_at_Lakeside_School_in_1970.jpg). Alternate: the 1977 Albuquerque [Bill Gates mugshot](https://commons.wikimedia.org/wiki/File:Bill_Gates_mugshot.png).
- **Notes:** Best anecdotes if time allows: Allen wrote the missing **bootloader in 8080 machine code on the plane** before landing ([source](https://en.wikipedia.org/wiki/Altair_BASIC)); Gates' **1976 Open Letter to Hobbyists** declared that software must be paid for ([source](https://en.wikipedia.org/wiki/Open_Letter_to_Hobbyists)).

---

<a id="chapter-2"></a>

## Chapter 2 — The IBM PC & MS-DOS (1981)

### Slide 4 — Project Chess: IBM's rushed skunkworks and the accidental open platform

- **On slide:** Photo slide — IBM PC 5150 (`images/ibm-pc-5150.jpg`) centered on white. ⚠️ local file is currently the Commons CC-BY alternate: the Smithsonian (chosen source) blocks automated downloads, so drop the Smithsonian photo into this filename to swap. Caption centered directly below the image: **“IBM PC 5150 — 1981”**. No other text.
- **Goal:** Show how IBM built a PC in about a year — and why that rush made it an open platform others could clone.
- **Facts:**
  - IBM developed its personal computer in a skunkworks codenamed **Project Chess**, with funding and authority to do "whatever was needed" in the given timeframe; the **IBM PC (model 5150)** was announced **August 12, 1981**. ([source](https://en.wikipedia.org/wiki/IBM_Personal_Computer), [CHM This Day in History: August 12](https://www.computerhistory.org/tdih/august/12/))
  - The rush forced shortcuts: **off-the-shelf parts** — **Intel 8088 @ 4.77 MHz** (double the Altair's 2 MHz, still an 8-bit external bus) — an outside operating system, and publicly documented hardware. Only the **BIOS** was proprietary. ([source](https://en.wikipedia.org/wiki/IBM_Personal_Computer), [source](https://sv.wikipedia.org/wiki/IBM_PC), [source](https://en.wikipedia.org/wiki/BIOS))
  - That made it an **accidentally open platform**: once the BIOS could be clean-room reverse-engineered, anyone could build a compatible machine. ([source](https://en.wikipedia.org/wiki/BIOS), [source](https://en.wikipedia.org/wiki/IBM_PC_compatible))
- **Photo:** Smithsonian National Museum of American History object photos of the IBM PC 5150 (chosen): [processor](https://americanhistory.si.edu/collections/object/nmah_1323282), [monitor](https://americanhistory.si.edu/collections/object/nmah_1323278), [keyboard](https://americanhistory.si.edu/collections/object/nmah_1323279). Alternates: [CHM "This Day in History"](https://www.computerhistory.org/tdih/august/12/), [Commons CC-BY shot](https://commons.wikimedia.org/wiki/File:IBM_PC_5150_(1).jpg), previous [green-monitor photo](https://commons.wikimedia.org/wiki/File:IBM_PC_5150.jpg).

### Slide 5 — Gates buys QDOS: the $50,000 deal that made Microsoft an OS vendor

- **On slide:** Photo slide — Tim Paterson with the 8086 board (`images/tim-paterson.jpg`) centered on white. No caption, no other text.
- **Goal:** The famous purchase that turned a language vendor into an OS vendor.
- **Facts:**
  - IBM's first choice was **CP/M-86** from **Digital Research**, but the licensing negotiations **failed** — accounts differ on why (Gary Kildall left them to his wife Dorothy while he flew his plane). IBM turned to Microsoft, who pointed them to **86-DOS**. ([source](https://en.wikipedia.org/wiki/Gary_Kildall), [source](https://en.wikipedia.org/wiki/Dorothy_McEwen_Kildall), [source](https://en.wikipedia.org/wiki/86-DOS), [CHM: Gary Kildall memoirs](https://computerhistory.org/press-releases/kildall-memoirs-release/))
  - 86-DOS began as **QDOS** ("Quick and Dirty Operating System"), written by **Tim Paterson** at Seattle Computer Products in about **4,000 lines of 8086 assembly** (started April 1980; v0.10 in July 1980) to give SCP's 8086 boards an OS. ([source](https://fr.wikipedia.org/wiki/Tim_Paterson), [source](https://de.wikipedia.org/wiki/Tim_Paterson), [source](https://en.wikipedia.org/wiki/86-DOS))
  - Microsoft took a **non-exclusive license for $25,000** in December 1980 (≈ **€95,000** today), hired Paterson in **May 1981** to port the system to the PC's **8088 @ 4.77 MHz** (the 8086's original spec: 5 MHz), then paid **$50,000 for all rights** in **July 1981** (≈ **€172,000** today) and marketed its own version as **MS-DOS**. ⚠️ Fact-check: the draft's precise "renamed MS-DOS on July 27, 1981" is not supported by the sources — en-wiki only dates the buyout to July 1981. ([source](https://en.wikipedia.org/wiki/86-DOS), [source](https://de.wikipedia.org/wiki/Tim_Paterson), [source](https://de.wikipedia.org/wiki/Seattle_Computer_Products), [source](https://en.wikipedia.org/wiki/Tim_Paterson), [CHM: MS-DOS early source code](https://computerhistory.org/blog/microsoft-ms-dos-early-source-code/))
  - IBM shipped it as **PC DOS**, but Microsoft kept the right to sell **MS-DOS** to everyone else. ([source](https://en.wikipedia.org/wiki/MS-DOS))
- **Photo:** [Tim Paterson holding an 8086 circuit board](https://msdos.club/wp-content/uploads/2020/10/tim_paterson.jpg) — source page: [MS-DOS Club, "Seattle Computer Products – QDOS"](https://msdos.club/historia-del-ms-dos-parte-4/) (chosen by reviewer; verified: man at a desk pointing at a chip on a board). ⚠️ © unknown, not open license (permitted per convention; no open portrait exists).

### Slide 6 — The clones: IBM's open platform becomes Microsoft's meteoric success

- **On slide:** Photo slide — Compaq Portable (`images/compaq-portable.jpg`) centered on white. Caption centered directly below the image: **“Compaq Portable — 1983”**. No other text.
- **Goal:** Show how the clone industry turned MS-DOS licensing into a goldmine for Microsoft.
- **Facts:**
  - Compaq's **Portable** (announced November 1982, shipped March 1983) used a **clean-room reverse-engineered BIOS**; **Phoenix BIOS** (May 1984) then let any OEM build compatible clones without reverse-engineering — fueling both the clone industry and **sales of non-IBM versions of DOS**. ([source](https://en.wikipedia.org/wiki/BIOS), [source](https://en.wikipedia.org/wiki/Compaq_Portable))
  - The Compaq Portable cost **$2,995** (≈ **€9,400** today) and sold **53,000 units in year one** for **$111 million** revenue (≈ **€350 million** today) — an American business record, beaten by its own sequels ($329M, then $503.9M). It ran **Compaq-DOS**, an MS-DOS variant. ([source](https://en.wikipedia.org/wiki/Compaq_Portable))
  - Every clone needed an OS, and PC DOS was IBM's alone: clone builders bought **MS-DOS from Microsoft** — IBM's open-hardware mistake became Microsoft's software goldmine. ([source](https://en.wikipedia.org/wiki/BIOS), [source](https://en.wikipedia.org/wiki/MS-DOS))
- **Photo:** [Compaq Portable](https://commons.wikimedia.org/wiki/File:Compaq_portable.jpg) (Commons) — the clone that started the flood.

---

<a id="chapter-3"></a>

## Chapter 3 — Detour: the birth of the GUI (1968–1984)

### Slide 7 — The Mother of All Demos (1968): where the GUI was conceived

- **On slide:** Photo slide — Douglas Engelbart using the keyset at the 1968 demo (`images/engelbart-keyset-1968.jpg`) centered on white. Caption centered directly below the image: **“Douglas Engelbart — December 1968”**. No other text.
- **Goal:** Detour: before Windows could exist, someone had to invent the GUI.
- **Facts:**
  - On **December 9, 1968**, **Douglas Engelbart** (SRI's Augmentation Research Center) gave a 90-minute live demo of NLS in San Francisco: **windows, hypertext, graphics, video conferencing, word processing, collaborative editing** — and **the computer mouse**. ([source](https://en.wikipedia.org/wiki/The_Mother_of_All_Demos), [Doug Engelbart Institute](https://dougengelbart.org/))
  - It spawned the Xerox PARC projects of the 1970s and influenced the operating systems of the **Macintosh** and **Microsoft Windows**. The name "Mother of All Demos" was coined later by journalist **Steven Levy** (in his 1993 book *Insanely Great*). ([source](https://en.wikipedia.org/wiki/The_Mother_of_All_Demos), [source](https://fr.wikipedia.org/wiki/The_Mother_of_All_Demos))
- **Photo:** [Douglas Engelbart using the five-key keyset, frame from the 1968 demo footage](https://static.righto.com/images/engelbart/keyset-video.jpg) via righto.com (chosen by reviewer; local file `images/engelbart-keyset-1968.jpg`; verified: keyset in his left hand, NLS screen showing `COPY TEXT` / `STATEMENT ONE`). ⚠️ © righto.com / SRI footage, not open license (permitted per convention). Open alternate: [Douglas Engelbart, 1968 — SRI International](https://commons.wikimedia.org/wiki/File:SRI_Douglas_Engelbart_1968.jpg), **CC BY-SA 3.0**; also [Engelbart's prototype mouse](https://commons.wikimedia.org/wiki/File:Douglas_Engelbart's_prototype_mouse_-_Computer_History_Museum.jpg).

### Slide 8 — Xerox Alto (1973): the GUI Xerox was slow to commercialize

- **On slide:** Photo slide — the operating Xerox Alto workstation (`images/xerox-alto-parc-1975.jpg`) centered on white. Caption centered directly below the image: **“Xerox Alto — c. 1975”**. No other text.
- **Goal:** Show that the GUI was already working at PARC years before Xerox turned it into a product — and how expensive, late commercialization let others take the market.
- **Facts:**
  - The **Xerox Alto** was developed at **Xerox PARC**; the first prototype was operational in **1972**, and the first machines were introduced on **March 1, 1973**. It combined a **bit-mapped display**, **mouse**, **graphical windows and icons**, **Ethernet**, and **WYSIWYG editing** — the graphical workstation paradigm that later shaped personal computing. ([source](https://en.wikipedia.org/wiki/Xerox_Alto), [source](https://en.wikipedia.org/wiki/Xerox_Star), [CHM: Xerox Alto](https://www.computerhistory.org/revolution/input-output/14/347))
  - The Alto was a **research system, not a commercial product**: about **2,000** were built, many used at Xerox and universities, and many were given away rather than sold. During **1979 visits to PARC**, **Steve Jobs** saw the Alto and its GUI; Apple used those ideas in **Lisa and Macintosh**. ([source](https://en.wikipedia.org/wiki/Xerox_Alto), [CHM: Xerox Alto](https://www.computerhistory.org/revolution/input-output/14/347), [Mac-history: Apple and Xerox PARC](https://mac-history.net/apple-and-xerox-parc/))
  - Xerox's commercial follow-up was the **Xerox 8010 Star**, introduced **April 27, 1981**. A workstation cost **$16,595** (≈ **€57,000** today), while a basic office system with workstation, server and laser printer cost about **$75,000** (≈ **€257,000** today). Only ~**15–25,000** Stars sold — a commercial failure. ([source](https://en.wikipedia.org/wiki/Xerox_Star), [source](https://fr.wikipedia.org/wiki/Xerox_Star), [source](https://pl.wikipedia.org/wiki/Xerox_Star), [Smithsonian: Xerox 8010 Star](https://americanhistory.si.edu/collections/object/nmah_1064205), [Star price history](https://www.geschichte-der-informatik.de/articles/fun_fact_xerox_star_price/))
  - Xerox was **slow to commercialize PARC's research**; the Star's high price and closed, proprietary approach limited adoption and third-party development. The GUI was sitting there for others to take. ([source](https://en.wikipedia.org/wiki/Xerox_Alto), [source](https://en.wikipedia.org/wiki/Xerox_Daybreak), [source](https://fr.wikipedia.org/wiki/Xerox_Star))
- **Photo:** [Operating Alto workstation](https://www.computerhistory.org/revolution/input-output/14/347/1858) — CHM object **500004660**, dated **c. 1975**, credit line **Courtesy of PARC (Palo Alto Research Center, Incorporated)**; copyright owner **© PARC**. Local file `images/xerox-alto-parc-1975.jpg` (reviewer-selected; verified: powered-on graphical display and complete workstation, no watermark). ⚠️ © PARC, not an open license; reuse terms still need checking before public publishing.

### Slide 9 — The Macintosh (1984): the first popular GUI

- **On slide:** Photo slide — Steve Jobs with the original Macintosh (Gotfryd, 1984) (`images/steve-jobs-macintosh-1984.jpg`) centered on white. Caption centered directly below the image: **“Macintosh — 1984”**. No other text.
- **Goal:** Apple puts the GUI in millions of homes — and makes DOS look antiquated.
- **Facts:**
  - Introduced **January 24, 1984** at **$2,495** (≈ **€7,600** today), launched with Ridley Scott's **"1984"** Super Bowl ad; **70,000 units** sold by May 3, 1984. ([source](https://en.wikipedia.org/wiki/Macintosh_128K))
  - Hardware: **Motorola 68000 @ 7.8336 MHz**, **128 KB RAM**, built-in 9-inch screen and single-button mouse — the first successful mass-market GUI computer. ([source](https://en.wikipedia.org/wiki/Compact_Macintosh), [source](https://en.wikipedia.org/wiki/Macintosh_128K), [Folklore.org: the original Macintosh project](https://www.folklore.org/ProjectView.py?project=Macintosh))
  - Jobs was inspired by a **1979 visit to Xerox PARC** — where he saw the **Alto**, not the Star — leading to Lisa and then Mac. Against the Mac's GUI, **MS-DOS looked antiquated**; Microsoft's answer would be Windows. ([source](https://en.wikipedia.org/wiki/Xerox_Alto), [Mac-history: Apple and Xerox PARC](https://mac-history.net/apple-and-xerox-parc/))
- **Photo:** **[Steve Jobs and Macintosh computer, January 1984, by Bernard Gotfryd](https://commons.wikimedia.org/wiki/File:Steve_Jobs_and_Macintosh_computer,_January_1984,_by_Bernard_Gotfryd_-_edited_2.jpg)** — Library of Congress, **no known copyright restrictions**; the Mac is running, GUI on screen. Alternate: [Macintosh 128k hardware](https://commons.wikimedia.org/wiki/File:Macintosh_128k.jpg) (CC-BY-SA).

---

<a id="chapter-4"></a>

## Chapter 4 — Windows, OS/2 & the divorce (1985–1995)

### Slide 10 — Windows 1.0: a shell, not an OS

- **On slide:** Photo slide — the Windows 1.0 screenshot (`images/windows-1.0.png`) centered on white (max 90% width). Caption centered directly below the image: **“Windows 1.0 — 1985”**. No other text.
- **Goal:** Microsoft's own GUI answer to the Mac arrives as a shell *on top of* DOS—not a new OS—and initially gains little traction.
- **Facts:**
  - **Windows 1.0** shipped on **November 20, 1985** for **$99** (≈ **€290** today). It was not a complete operating system but an **"operating environment"** extending MS-DOS. ([source](https://en.wikipedia.org/wiki/Windows_1.0), [source](https://en.wikipedia.org/wiki/Windows_9x), [source](https://www.computerhope.com/history/windows.htm))
  - It was initially named **"Interface Manager"**; marketing head **Rowland Hanson** argued "Windows" would sell better. ([source](https://en.wikipedia.org/wiki/Windows_9x), [source](https://en.wikipedia.org/wiki/Rowland_Hanson), [source](https://en.wikipedia.org/wiki/Windows_1.0))
  - It achieved little popularity. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - Minimum hardware: an **8088 @ 4.77 MHz** PC with just **256 KB RAM** and MS-DOS 2.0 — a graphical shell on hardware built for text. ([source](https://es.wikipedia.org/wiki/Windows_1.0), [source](https://sv.wikipedia.org/wiki/IBM_PC))
- **Photo:** [Windows 1.0 screenshot — MS-DOS Executive with tiled windows](https://upload.wikimedia.org/wikipedia/vi/4/4e/Windows1.0.png) (verified: Clock, Reversi, Write). File page: [vi.wikipedia](https://vi.wikipedia.org/wiki/Tập_tin:Windows1.0.png). ⚠️ check license (local wiki upload). Local file: `images/windows-1.0.png`.

### Slide 11 — The partnership: OS/2

- **On slide:** Photo slide — the OS/2 1.1 Presentation Manager File System desktop with overlapping windows (`images/os2-1.1-filesystem.png`) centered on white. Caption centered directly below the image: **“OS/2 — 1988”**. No other text.
- **Goal:** Set up the fork: IBM and Microsoft chose OS/2 as their joint post-DOS future, while Microsoft kept Windows alive as its own separate bet.
- **Facts:**
  - In **August 1985** IBM and Microsoft signed a Joint Development Agreement for **OS/2**, code-named **CP/DOS**, as the successor to MS-DOS, with protected memory and real multitasking. ([source](https://www.geschichte-der-informatik.de/articles/dead_end_os2/), [source](https://arstechnica.com/information-technology/2019/11/half-an-operating-system-the-triumph-and-tragedy-of-os2/3/), [source](https://www.britannica.com/technology/IBM-OS-2))
  - IBM announced **OS/2** alongside its **PS/2** line in **April 1987**; OS/2 1.0 shipped in **December 1987** without a graphical interface, which arrived with Presentation Manager in **OS/2 1.1 in October 1988**. ([source](https://www.geschichte-der-informatik.de/articles/dead_end_os2/), [OS/2 Museum](https://www.os2museum.com/wp/os2-history/os2-1-1/))
  - Microsoft nevertheless kept developing Windows. Mark Shavlik, who worked on Microsoft's OS/2 team from **1986 to 1990**, recalled that his team saw OS/2 as **"clearly the way forward"** and did not take Windows seriously—even while Gates kept Windows alive as a second bet. ([Mark Shavlik's recollection, OS/2 Museum](https://www.os2museum.com/wp/os2-history/))
- **Photo:** [OS/2 1.1 File System desktop](https://wiki.os2world.com/index.php?title=File:Os211filesystem.png) — verified full 640×480 screen with overlapping File System windows, DOS icon at lower left and Task Manager icon at lower right; no watermark. Uploaded by Martini; OS2World content is [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) unless otherwise noted. Local file: `images/os2-1.1-filesystem.png`. OS/2 © IBM/Microsoft.
- **Notes:** Key setup: **OS/2 was the anointed future; Windows was the hedge.** The joint agreement came three months before Windows 1.0 shipped, and Microsoft kept both tracks alive.

### Slide 12 — Windows 3.0: the breakthrough

- **On slide:** Photo slide — the Windows 3.0 workspace with Program Manager (`images/windows-3.0-workspace.png`) centered on white. Caption centered directly below the image: **“Windows 3.0 — 1990”**. No other text.
- **Goal:** The turning point: Windows 3.0 wins on existing PCs and DOS programs, so Microsoft backs its own platform, splits with IBM and turns NT OS/2 into Windows NT.
- **Facts:**
  - **Windows 3.0** was released on **May 22, 1990** and sold **millions of copies in its first year**, adding **virtual memory** and better multitasking of old DOS software. ([source](https://www.computerhope.com/history/windows.htm), [source](https://www.geschichte-der-informatik.de/articles/dead_end_os2/), [source](https://en.wikipedia.org/wiki/Windows_9x))
  - It was technically weaker than OS/2—without real process protection—but it ran on the **PCs customers already owned** and gave their **existing DOS programs** a graphical interface; OS/2 needed more memory and had few applications. ([source](https://www.geschichte-der-informatik.de/articles/dead_end_os2/), [OS/2 Museum](https://www.os2museum.com/wp/os2-history/os2-1-2-and-1-3/))
  - That success was the **"final blow"** to the partnership: in **1990** Microsoft focused on **Windows 3.0 and NT** while IBM continued OS/2; Microsoft recast its unreleased **OS/2 3.0**, internally known as **"NT OS/2"**, as **Windows NT**. ([OS/2 Museum](https://www.os2museum.com/wp/os2-history/os2-1-2-and-1-3/), [source](https://en.wikipedia.org/wiki/Microsoft_Windows_version_history))
  - Windows 3.1 followed on **April 6, 1992**, dropping real-mode support; IBM's **OS/2 2.0** shipped the same spring with its **Workplace Shell**, making the split visible in rival releases. ([source](https://en.wikipedia.org/wiki/Windows_9x), [OS/2 Museum](https://www.os2museum.com/wp/os2-history/os2-2-0/))
  - Each mode mapped to a CPU class: real mode on 8088, standard mode on the **80286** (IBM PC/AT, **6 MHz**, 1984), and full **386 enhanced mode with virtual memory** only on the 32-bit **80386** — first shipped in Compaq's **Deskpro 386 @ 16 MHz** (1986). ([source](https://en.wikipedia.org/wiki/Windows_3.0), [source](https://pl.wikipedia.org/wiki/IBM_PC/AT), [source](https://en.wikipedia.org/wiki/Compaq_Deskpro_386))
- **Photo:** [Windows 3.0 workspace — Program Manager with File Manager, Clock and Reversi](https://en.wikipedia.org/wiki/File:Windows_3.0_workspace.png) — verified 640×480 screenshot of the Windows 3.0 workspace. Microsoft product screenshot used with permission; non-free/no derivatives. The file page requires unaltered use (resizing only) and the attribution **"Used with permission from Microsoft."** ⚠️ include that attribution when publishing. Local file: `images/windows-3.0-workspace.png`.
- **Notes:** Tell the divorce here: customers validate **Windows**, not OS/2. Microsoft didn't just keep Windows—it kept the secret project that was supposed to be OS/2's future.

### Slide 13 — Windows 95: the phenomenon

- **On slide:** Photo slide — the Windows 95 desktop with Control Panel, Dial-Up Networking and the Start menu open (`images/windows-95-guidebook.png`) centered on white. Caption centered directly below the image: **“Windows 95 — 1995”**. No other text.
- **Goal:** The consumer triumph is still DOS-based, with compatibility and stability limitations—while NT is brewing as the clean-slate alternative.
- **Facts:**
  - **Windows 95** reached retail on **August 24, 1995** and sold **over one million copies within four days** (en-wiki says "shipped"). ([source](https://en.wikipedia.org/wiki/Windows_95), [source](https://www.computerhope.com/history/windows.htm), [Nostalgia Nerd: Windows 95's big deal](https://www.nostalgianerd.com/windows-95-big-deal/), [TechSpot: Windows 95 at 30](https://www.techspot.com/news/109200-windows-95-30-how-one-os-changed-pc.html))
  - It introduced the **Start menu, taskbar, Windows Explorer**, long filenames and **Plug and Play**, merging MS-DOS and Windows while adding preemptive multitasking for protected-mode **32-bit applications**. ([source](https://en.wikipedia.org/wiki/Windows_95))
  - Compatibility came with limits: **16-bit processes remained cooperatively multitasked**, much interface code remained 16-bit, and shared memory plus DOS compatibility could still let a crash affect other programs or the system. ([source](https://en.wikipedia.org/wiki/Windows_95))
  - The startup sound was composed by **Brian Eno**; the launch campaign used the Rolling Stones' **"Start Me Up"**. ([source](https://fr.wikipedia.org/wiki/Windows_95), [source](https://en.wikipedia.org/wiki/Windows_95))
  - Official minimum: **386DX** with **4 MB RAM** and 50 MB disk; Microsoft recommended a **486 with 8 MB** for acceptable performance. ⚠️ Fact-check: dropped the draft's "as slow as 12–16 MHz" clock range — not supported by the source. ([source](https://en.wikipedia.org/wiki/Windows_95))
- **Photo:** [Windows 95 desktop with applications](https://guidebookgallery.org/pics/gui/desktop/full/win95.png), from [GUIdebook’s Windows 95 screenshot gallery](https://guidebookgallery.org/screenshots/win95/#full) — verified 640×480 screenshot with Control Panel, Dial-Up Networking, an open Start menu and taskbar; the source image includes a vertical “Windows95” watermark. Local file: `images/windows-95-guidebook.png`. GUIdebook states **© 2002–2006 Marcin Wichary, unless stated otherwise**; no explicit reuse license was found. ⚠️ license remains unconfirmed; Windows 95 © Microsoft.
- **Notes:** The contrast is the point: **Windows 95 was still DOS-based, with the limitations that followed, but meanwhile NT was brewing.** Rewind to **1988** for chapter 5: Cutler's NT team was building the clean-slate replacement in parallel.

---

<a id="chapter-5"></a>

## Chapter 5 — The NT Skunkworks: meanwhile (1988–1993)

### Slide 14 — Dave Cutler leaves DEC

- **On slide:** Photo slide — the public-domain White House portrait of Dave Cutler (`images/dave-cutler-2008.jpg`) centered on white. Caption centered directly below the image: **“Dave Cutler — 2008”** (the photo's own date). No other text.
- **Goal:** Introduce the legend who built the kernel everything runs on today.
- **Facts:**
  - **Dave Cutler**, architect of DEC's **RSX-11M** and **VMS**, left Digital Equipment Corporation for Microsoft in **October 1988** and led the development of Windows NT. ([source](https://en.wikipedia.org/wiki/Dave_Cutler))
  - DEC had just cancelled **PRISM** and Cutler's next-generation OS **MICA** in **1988** — MICA was the operating system for DEC's PRISM architecture and a migration path for VAX/VMS customers, not simply "the intended successor to VMS". ([source](https://en.wikipedia.org/wiki/DEC_MICA), [source](https://www.basicinputoutput.com/2014/10/the-inside-story-of-windows-nt.html))
- **Photo:** **[George W. Bush presents the National Medal of Technology and Innovation to Dave Cutler](https://upload.wikimedia.org/wikipedia/commons/c/c3/George_W._Bush_presents_the_National_Medal_of_Technology_and_Innovation_to_Dave_Cutler.jpg)** (2008) — [Commons file page](https://commons.wikimedia.org/wiki/File:George_W._Bush_presents_the_National_Medal_of_Technology_and_Innovation_to_Dave_Cutler.jpg), **public domain** as a US federal government work. Photo by Ryan K. Morris; saved at 1280×850 as `images/dave-cutler-2008.jpg`. Alternates: [Cutler at a Windows Azure event](https://commons.wikimedia.org/wiki/File:DavidCutler_WindowsAzure.JPG), the machine behind VMS: [DEC VAX-11/750](https://commons.wikimedia.org/wiki/File:VAX-11-750.jpg).
- **Notes:** Character anecdotes from G. Pascal Zachary's [*Showstopper!*](https://archive.org/details/showstopperbreak00zach)—pick two or three if time is tight:
  - **The outsider:** Cutler listed **"Supreme Commander"** on his business card, called Microsoft **"Microslop"** and thought Gates overrated: the DEC legend did not arrive overawed by his new employer. ([Seattle Times review quoting *Showstopper!*](https://archive.seattletimes.com/archive/19941107/1940412/its-a-showstopper))
  - **The pounding match:** During one heated NT meeting, Cutler pounded the table. Steve Ballmer smacked a door and yelled, **"Don't pound... I can pound, too, and just as loud."** The clash captures both Cutler's combative intensity and his collision with Microsoft culture. ([Seattle Times review quoting *Showstopper!*](https://archive.seattletimes.com/archive/19941107/1940412/its-a-showstopper))
  - **Gates's awe:** Gates called Cutler **"the ultimate professional"** and admitted, **"Before you go to see Dave, you think, 'Jeez, am I going to say something stupid?'"** Cutler could be abrasive, but even Gates treated his technical judgment as formidable. ([Seattle Times review quoting *Showstopper!*](https://archive.seattletimes.com/archive/19941107/1940412/its-a-showstopper))
  - **Criticism as a badge of honor:** During the final crunch, Cutler was in the office from **6 a.m. to late at night nearly seven days a week**. Engineer Kyle Shannon said, **"He only yells at people he likes"**; even shrill criticism stung but felt rewarding because it meant Cutler had noticed your work. ([Stanford's *NT Story*, quoting *Showstopper!*](https://cs.stanford.edu/people/eroberts/cs181/projects/crunchmode/nt-story.html))
  - **Unix as Moriarty:** A colleague who had worked with Cutler for nearly two decades called Unix his **"lifelong foe"** and **"Moriarty"**; Cutler regarded it as a **"junk operating system designed by a committee of Ph.D.s."** NT's portability and reliability were therefore a personal crusade, not just market requirements. ([Coding Horror's *Showstopper!* excerpts](https://blog.codinghorror.com/showstopper/))
  - **Already looking past NT:** Cutler said, **"My motivation is I like to do this stuff... I like to get [my code] done and see it work,"** and predicted that ten years later people would be designing another system while bemoaning compatibility with NT—the restless craftsman was already thinking about what would replace his own achievement. ([Coding Horror's *Showstopper!* excerpts](https://blog.codinghorror.com/showstopper/))

### Slide 15 — Windows NT: the secret project

- **On slide:** White background; heading **“Windows NT”** above five centered bullets presenting the key design goals: **“Portability — across CPU architectures”**, **“Reliability — isolate apps, kernel and memory”**, **“Personality — run Windows, MS-DOS and OS/2 apps”**, **“Security — user accounts and permissions”**, and **“Multiprocessing — support multi-CPU systems”**. No image or other text.
- **Goal:** Tell the skunkworks story through NT’s key design goals: portability, reliability, personality, security and multiprocessing.
- **Facts:**
  - Microsoft **decided in October 1988** to create a portable OS; development started in **1989** (November, according to en-wiki), with many engineers arriving from DEC alongside Cutler. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - It was designed to be **portable across CPU architectures** via a **Hardware Abstraction Layer (HAL)** — x86, MIPS, DEC Alpha. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - The **x86 port happened as a skunkworks within the skunkworks**: engineers did it on **weekends and evenings** because Cutler had "less than zero interest" in x86. ([source](https://neilrieck.net/docs/Windows-NT_is_VMS_re-implemented.html))
  - The project was first called **"NT OS"** / **"NT OS/2"** — a trace survives in today's kernel filename **ntoskrnl.exe**. ([source](https://it.wikipedia.org/wiki/Windows_NT_3.1), [source](https://en.wikipedia.org/wiki/Windows_NT))
  - The target chips set the agenda: initial development targeted the **Intel i860 XR @ 25/33/40 MHz** (codenamed **N10** — original NT developers Mark Lucovsky and Dave Plummer say **'NT' comes from 'N-ten'**; Microsoft's own 1991 video said "New Technology"), switched to the **MIPS R3000 @ 20/25/33 MHz** in **late 1989**, then to the **Intel i386** in **1990**. NT 3.1 also shipped on the 64-bit **DEC Alpha 21064 @ 150 MHz (1992) / 200 MHz (1993)**. ([source](https://en.wikipedia.org/wiki/Windows_NT), [source](https://en.wikipedia.org/wiki/Intel_i860), [source](https://en.wikipedia.org/wiki/R3000), [source](https://en.wikipedia.org/wiki/Alpha_21064))
  - Cutler’s three main goals were **portability**, **reliability** and **“personality”** — running applications written for different operating systems. Reliability meant isolating applications from the kernel and from one another’s memory, with user accounts and permissions; personality covered Windows, MS-DOS and OS/2 applications. ([source](https://en.wikipedia.org/wiki/Windows_NT_3.1#Operating_system_goals))
  - The implementation added **full preemptive multitasking**, **multiprocessor support**, **per-object access control**, **NTFS** and **Unicode** — the technical base that let NT outlive its original hardware and product line. ([source](https://en.wikipedia.org/wiki/Windows_NT), [source](https://en.wikipedia.org/wiki/Windows_NT_3.1), [Microsoft’s Cutler history](https://news.microsoft.com/features/the-engineers-engineer-computer-industry-luminaries-salute-dave-cutlers-five-decade-long-quest-for-quality/))
- **Photo:** None — reviewer requested a text-only slide; the NT logo is removed.

### Slide 16 — Windows NT 3.1 ships

- **On slide:** Photo slide — the Windows NT 3.1 desktop with Program Manager open on the Accessories group (`images/windows-nt-3.1-desktop-640.png`, 640×480) scaled up to fill the available space (max 90% width / 68vh height). Caption centered directly below the image: **“Windows NT 3.1 — 1993”**. No other text.
- **Goal:** The new foundation arrives — wearing a familiar face.
- **Facts:**
  - **Windows NT 3.1** was released on **July 27, 1993**, using the **Windows 3.1 interface** over an entirely new kernel. ([source](https://en.wikipedia.org/wiki/Windows_NT_3.1), [source](https://en.wikipedia.org/wiki/Windows_9x))
  - The new kernel brought **preemptive multitasking**, the **NTFS** file system, and **native Unicode**. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - NT's reported **development cost: $150 million** (≈ **€325 million** today) — 250 programmers wrote 5.6 million lines of code. ([source](https://en.wikipedia.org/wiki/Windows_NT_3.1))
  - Steep hardware gate: x86 minimum **386 @ 25 MHz** with **12 MB RAM** — the lowest RAM minimum for any NT 3.1 configuration — plus 75 MB disk and VGA (recommended **486, 16 MB**); the high requirements limited sales at launch. ([source](https://en.wikipedia.org/wiki/Windows_NT_3.1))
  - The definitive account of the project is **G. Pascal Zachary's *Showstopper!*** (1994). ([source](https://en.wikipedia.org/wiki/Showstopper!), [Internet Archive: Showstopper!](https://archive.org/details/showstopperbreak00zach))
- **Photo:** [Windows NT 3.1 Program Manager desktop via WinWorld](https://winworldpc.com/screenshot/c3ade284-a216-6424-6b11-c3a4e284a2ef/ea046321-eaeb-11e7-a562-fa163e9022f0) — 640×480 screenshot of the NT 3.1 desktop (Program Manager with the Accessories group on the teal desktop), replacing the previous 400×300 Wikipedia image which rendered too small (Wikipedia deliberately limits this non-free screenshot to 400×300). No watermark. Microsoft product screenshot used under Microsoft’s educational screenshot permission (resizing allowed, no other alteration); saved unmodified as `images/windows-nt-3.1-desktop-640.png`. Include the attribution **"Used with permission from Microsoft."**

---

<a id="chapter-6"></a>

## Chapter 6 — Modern Windows (2001–today)

### Slide 17 — Windows family timeline: DOS ends, NT continues

- **On slide:** White background; heading **“Windows family timeline”** above an SVG **swimlane timeline** in the same visual language as the Xbox slide. A gray year axis (ticks **1985–2025**, light vertical gridlines) runs across the top. Three lanes, each a blue trunk with nodes positioned by year and two-line labels (release name over years), staggered above/below the trunk to avoid collisions. **DOS-based Windows:** trunk runs 1985 → **Me (2000)** and stops at a terminus bar marked **“END”** — nodes **“1.x / 2.x (1985–1987)”**, **“3.x (1990–1992)”**, **“95 (1995)”**, **“98 (1998)”**, **“Me (2000)”**. **NT desktop:** trunk arrow runs 1993 → today — nodes **“NT 3.x (1993–1995)”**, **“NT 4.0 (1996)”**, **“2000 Professional (2000)”**, **“XP (2001)”**, **“Vista (2007)”**, **“7 (2009)”**, **“8 / 8.1 (2012 / 2013)”**, **“10 (2015)”**, **“11 (2021)”**. **NT server:** trunk arrow runs 1993 → today — nodes **“NT 3.x Server (1993–1995)”**, **“NT 4.0 Server (1996)”**, **“2000 Server (2000)”**, **“Server 2003 (2003)”**, **“2008 / R2 (2008 / 2009)”**, **“2012 / R2 (2012 / 2013)”**, **“2016 / 2019 / 2022 (2016 / 2018 / 2021)”**, **“2025 (2024)”**. A **dotted arrow** runs directly from the **Me (2000)** dot to the **XP (2001)** dot (small arrowhead at XP), showing that XP replaces the DOS-based line; the **“END”** label sits right of the terminus bar, and the **2000 Professional** and **XP** labels sit below the trunk, fanned left/right to clear the connector. No caption below the diagram and no photograph; Azure and Xbox remain outside the diagram. On narrow screens the SVG is replaced by the simplified stacked-lane fallback (three text lanes) with a convergence note **“Me (2000) → XP (2001) — XP replaces the DOS-based line”** below the lanes.
- **Goal:** Show the DOS-based line ending at Me, XP unifying consumer Windows with NT, and the dated NT desktop and server lanes continuing afterward.
- **Facts:**
  - The **DOS-based Windows** lane ran from **1.x / 2.x (1985–1987)** through **3.x (1990–1992)**, **95 (1995)**, **98 (1998)** and **Me (2000)**. These releases depended on MS-DOS; Me was the last consumer release in that line. ([source](https://en.wikipedia.org/wiki/List_of_Microsoft_Windows_versions), [source](https://en.wikipedia.org/wiki/Windows_9x))
  - The **NT lanes** began with **NT 3.1 Workstation and Advanced Server (1993)**, continued through **NT 3.5 / 3.51 (1994–1995)** and **NT 4.0 (1996)**, then reached **Windows 2000 Professional and Server (2000)**. ([source](https://en.wikipedia.org/wiki/Windows_NT), [source](https://en.wikipedia.org/wiki/Windows_Server), [source](https://en.wikipedia.org/wiki/List_of_Microsoft_Windows_versions))
  - **Windows XP (October 25, 2001)** succeeded both **Me and Windows 2000**, reuniting the consumer and professional lines on the **NT kernel**—the convergence shown by the arrow. ([source](https://en.wikipedia.org/wiki/List_of_Microsoft_Windows_versions), [source](https://en.wikipedia.org/wiki/Windows_XP))
  - The NT desktop lane continues with **Vista (2007)**, **7 (2009)**, **8 / 8.1 (2012 / 2013)**, **10 (2015)** and **11 (2021)**. ([source](https://en.wikipedia.org/wiki/List_of_Microsoft_Windows_versions))
  - The server lane includes **Server 2003 (2003)**, **2008 / R2 (2008 / 2009)** and **2012 / R2 (2012 / 2013)**. ([source](https://en.wikipedia.org/wiki/Windows_Server))
  - Microsoft’s release dates place **Server 2016, 2019 and 2022** in **2016, 2018 and 2021**, and **Server 2025** in **2024**. ([Microsoft Learn: Windows Server release information](https://learn.microsoft.com/en-us/windows/release-health/windows-server-release-info))
- **Photo:** None — the slide is an SVG timeline with three lanes, not a photo slide.

### Slide 18 — Xbox

- **On slide:** White background; heading **“Xbox”** above an SVG **swimlane timeline with a branching tree**. A gray year axis (ticks **1995–2025**, light vertical gridlines) runs across the top. **Top lane “Windows NT”:** a blue trunk arrow running 1993 → today with four nodes positioned by year — **“NT 3.1 (1993)”**, **“Windows 2000”**, **“Windows 8 (2012)”**, **“Windows 11 (2021)”**. **Curved branch arrows** drop from **Windows 2000** to **Xbox (2001)** and **Xbox 360 (2005)** on the bottom lane, and from **Windows 8 (2012)** to **Xbox One (2013)** — making the branch points visible rather than stated in text. **Bottom lane “Xbox”:** three nodes on a blue trunk arrow running 2001 → today, labeled **“Xbox / 2001”**, **“Xbox 360 / 2005”**, **“Xbox One / 2013”**. Below the diagram a centered note reads **“Xbox One (2013): Cutler wrote the Hyper-V-derived hypervisor”**. No photograph or other text. On narrow screens the SVG is replaced by the simplified stacked-lane fallback: **“Windows NT — 1993 → today”**, a **“Xbox branches off”** convergence note, and the milestones **“2001 — Xbox (Windows 2000)”**, **“2005 — Xbox 360 (Windows 2000)”**, **“2013 — Xbox One (Windows 8 Core)”**, with the same Cutler note below the stack.
- **Goal:** Show Xbox as one more branch off the Windows NT tree—the original Xbox (2001) and Xbox 360 (2005) already ran modified Windows software—and how Cutler’s Hyper-V-derived hypervisor was crucial to Xbox One’s modern design, isolating games and apps in separate partitions.
- **Facts:**
  - **Why start at Xbox One:** the original **Xbox (2001)** and **Xbox 360 (2005)** already used heavily modified Windows software, but both predated Cutler’s **January 2012** move to Xbox. **Xbox One**, announced in **May 2013** and launched that November, was the first console generation with him on the team—not the first Windows-based console. ([source](https://en.wikipedia.org/wiki/Xbox_system_software), [source](https://en.wikipedia.org/wiki/Xbox), [source](https://en.wikipedia.org/wiki/Dave_Cutler), [source](https://en.wikipedia.org/wiki/Xbox_One))
  - **Which Windows each generation branches from:** the original **Xbox (2001)** ran a heavily modified **Windows 2000**—Microsoft engineer Don Box called the approach **“fork and run”**; the **Xbox 360 (2005)** was again based on a modified **Windows 2000**, expanded beyond the original Xbox OS; **Xbox One (2013)** re-based the OS on **Windows 8 Core**. ([source](https://en.wikipedia.org/wiki/Xbox_system_software))
  - **Xbox One launched on November 22, 2013** in 13 initial markets. ([Xbox Wire launch announcement](https://news.xbox.com/en-us/2013/09/04/xbox-one-to-launch-on-november-22-2013-in-13-markets/))
  - At launch, the OS was based on **Windows 8 Core** as part of Microsoft’s **Windows Everywhere** approach; Xbox system software incorporates **DirectX** features optimized for the consoles. ([source](https://en.wikipedia.org/wiki/Xbox_system_software))
  - The host was a heavily modified **Hyper-V** hypervisor with two partitions: **Exclusive**, a custom VM for games, and **Shared**, a custom VM for multiple apps including the system OS and dashboard. ([source](https://en.wikipedia.org/wiki/Xbox_system_software))
  - Microsoft’s own history states that Cutler **“designed and wrote the hypervisor for Xbox One”** and **“wrote the entire bottom of the stack”**—the isolation layer that let console games and apps coexist and helped bridge Xbox and Windows. ([Microsoft’s Cutler history](https://news.microsoft.com/features/the-engineers-engineer-computer-industry-luminaries-salute-dave-cutlers-five-decade-long-quest-for-quality/))
  - Cutler was born **March 13, 1942**, so he was **71** when Xbox One launched on **November 22, 2013**. ([source](https://en.wikipedia.org/wiki/Dave_Cutler), [Xbox Wire launch announcement](https://news.xbox.com/en-us/2013/09/04/xbox-one-to-launch-on-november-22-2013-in-13-markets/))
  - Console silicon: the Xbox One's **8-core AMD Jaguar @ 1.75 GHz** — the NT-derived host OS on custom console hardware. ([source](https://fr.wikipedia.org/wiki/Jaguar_(microarchitecture)), [source](https://en.wikipedia.org/wiki/Xbox_One), [Digital Foundry: Xbox One CPU speed increased to 1.75 GHz](https://www.digitalfoundry.net/articles/digitalfoundry-xbox-one-cpu-speed-increased-in-production-hardware), [Eurogamer: eight-core AMD processor @ 1.75 GHz](https://www.eurogamer.net/digitalfoundry-xbox-one-cpu-speed-increased-in-production-hardware))
- **Photo:** none on slide — the diagram carries the slide. The Xbox One console photo ([Xbox-One-Console-FL.jpg](https://commons.wikimedia.org/wiki/File:Xbox-One-Console-FL.jpg), photo by **Evan-Amos**, **public domain**, saved as `images/xbox-one-console.jpg`) was dropped from the slide in the branch-diagram redesign; the file remains in `images/` for provenance.
- **Notes:**
  - **Cutler’s age when he joined:** Microsoft confirmed his move to Xbox in **January 2012**, when he was **69** and months before his **70th birthday on March 13, 2012**. ([source](https://en.wikipedia.org/wiki/Dave_Cutler), [Microsoft’s Cutler history](https://news.microsoft.com/features/the-engineers-engineer-computer-industry-luminaries-salute-dave-cutlers-five-decade-long-quest-for-quality/))
  - **Late-career through-line:** **NT kernel → Azure cloud hypervisor → Xbox One hypervisor**. ([Microsoft’s Cutler history](https://news.microsoft.com/features/the-engineers-engineer-computer-industry-luminaries-salute-dave-cutlers-five-decade-long-quest-for-quality/))

### Slide 19 — Project Red Dog: how Azure began

- **On slide:** White background; an SVG timeline titled **“Project Red Dog → Windows Azure”** with three milestones: **“2006 — Cutler and Srivastava begin Red Dog”**, **“2008 — Azure preview at PDC”**, and **“2010 — General availability”**. No photograph or other text.
- **Goal:** Explain how a 2006 internal cloud project became Azure, and why Cutler’s kernel work mattered.
- **Facts:**
  - In **2006**, after Ray Ozzie and **Amitabh Srivastava** discussed the shift to software plus services, Srivastava recruited **Dave Cutler**. Their internal **Project Red Dog** became Azure; Cutler’s specific role was to **develop the hypervisor for the cloud operating system**. ([Microsoft’s Cutler history](https://news.microsoft.com/features/the-engineers-engineer-computer-industry-luminaries-salute-dave-cutlers-five-decade-long-quest-for-quality/))
  - At **PDC on October 27, 2008**, Ozzie announced **Windows Azure**, the cloud-based service foundation under the **Azure Services Platform**. It combined developer capabilities with storage, computation and networking hosted in Microsoft’s data centers; attendees received a limited community technology preview. ([Microsoft press release](https://news.microsoft.com/source/2008/10/27/microsoft-unveils-windows-azure-at-professional-developers-conference/))
  - **Windows Azure and SQL Azure reached general availability on February 1, 2010** in 21 countries, allowing production applications with full service-level agreements. ([Microsoft’s launch announcement](https://blogs.microsoft.com/blog/2010/02/01/windows-azure-general-availability/))
- **Photo:** None — reviewer requested an origin timeline instead of the Dave Cutler portrait.
- **Notes:**
  - **Cutler’s age:** born **March 13, 1942**, he was **66** at the October 2008 announcement and **67** at the February 2010 launch. ([source](https://en.wikipedia.org/wiki/Dave_Cutler), [announcement](https://news.microsoft.com/source/2008/10/27/microsoft-unveils-windows-azure-at-professional-developers-conference/), [launch](https://blogs.microsoft.com/blog/2010/02/01/windows-azure-general-availability/))
  - **Kernel as the demo:** Srivastava’s PDC description captures the handoff from NT to cloud: **“Dave is a kernel guy and what you have there is the kernel of the Microsoft Cloud Platform. Kernels don’t demo well… but a good one allows others to create killer apps.”** ([Microsoft’s Cutler history](https://news.microsoft.com/features/the-engineers-engineer-computer-industry-luminaries-salute-dave-cutlers-five-decade-long-quest-for-quality/))

---

## Slide 20 — Closing

- **On slide:** White background; waving Windows flag SVG (`images/flag-windows.svg`) centered in the upper half (bookend with slide 1); below it **“Thank you”** in large bold type and **“Questions?”** in smaller gray type. No other text.
- **Goal:** Land the through-line.
- **Content:** "From a BASIC interpreter on paper tape for a **2 MHz** 8080 in 1975 to the NT kernel in your **multi-GHz** PC, in Azure's data centers, and inside your Xbox — that's the origin story of Windows." Thank you / questions.
- **Photo:** Reuse the title slide's classic waving Windows flag to bookend the story.

---

## Open questions for review

1. Slide count: 20 slides is ~30–40 min of talking. Trim candidates: the GUI detour (slides 7–9) could compress to two slides.
2. Photo licensing: the Popular Electronics cover, the Paterson portrait (msdos.club), the CHM Alto photo (© PARC; reviewer-selected), the Windows 1.0 screenshot (vi.wikipedia), the Windows 95 screenshot (GUIdebook; © Marcin Wichary unless stated otherwise; no explicit reuse license found), and other Windows screenshots need a per-image license check before publishing. The selected Windows 3.0 and Windows NT 3.1 screenshots require unaltered use (resizing only) and the attribution **"Used with permission from Microsoft."**
3. Cutler photo (slide 14): public-domain White House portrait chosen; confirm it suits the "leaves DEC" beat or pick the Azure-era photo instead.
4. Do we want a timeline slide at the start (1975 → today) as an orientation aid?
5. Caption design: captions sit centered directly below the image and only appear when they describe the photo itself — slides 3 and 5 have no caption. Add more or strip all if you prefer.
6. Slide 4 image: the Smithsonian blocks automated downloads (request verification), so the built slide currently uses the Commons CC-BY alternate in `images/ibm-pc-5150.jpg` — drop the Smithsonian photo into that filename to swap.

---

## Fact-check log (2026-12-21; latest review 2026-12-22)

Every claim was re-checked against the linked sources; external (non-Wikipedia) sources were added after the claims where available, and all new links were URL-checked. Corrections made:

- **Slide 3:** the "$35 per copy" was Microsoft's per-copy **royalty** from MITS, not the retail price; retail Altair BASIC listed at $60–$350 (October 1975). Both are now stated. Allen's "eight weeks" development time is his own recollection; fr-wiki compresses it to thirty days.
- **Slide 5:** removed the unsupported precise claim "renamed MS-DOS on July 27, 1981". Sources support: $25,000 non-exclusive license (December 1980), Paterson hired May 1981, $50,000 buyout of all rights (July 1981), Microsoft's version marketed as MS-DOS.
- **Slide 13:** dropped the unsupported "386DX as slow as 12–16 MHz" range; official minimum is 386DX / 4 MB RAM / 50 MB disk, recommended 486 / 8 MB. Noted that en-wiki says "shipped" (not "sold") one million copies in four days.
- **Slide 14:** MICA described precisely (OS for DEC's PRISM architecture, cancelled 1988, migration path for VAX/VMS customers) instead of "the intended successor to VMS".
- **Slide 15:** development start set to **1989** (November 1989 in en-wiki), following the **October 1988** decision. Chip path corrected to i860 XR → MIPS R3000 (late 1989) → i386 (1990), with the Alpha 21064 as a shipped NT 3.1 platform; the "NT = N-ten" naming is now attributed to Lucovsky/Plummer (Microsoft also said "New Technology").
- **Slide 16:** release date set to **July 27, 1993**; minimum RAM set to **12 MB**, the lowest minimum across configurations (recommended **16 MB**).
- **Slide 19:** the earlier "Azure Datacenter edition" wording was corrected to "Windows Server 2022 Datacenter: Azure Edition"; subsequent reviews removed that detail and refocused the slide on **Project Red Dog (2006)**, the **PDC preview (2008)** and **general availability (2010)**. Cutler’s precisely calculated ages now appear only in the speaker notes, and the extra on-slide Cutler line was removed.
- **Slides 17–19:** the latest review dropped the standalone XP slide, rebuilt the family timeline with **DOS-based, NT desktop and NT server lanes**, years and the **Me → XP** convergence, moved Azure’s ages into notes, and reworked the Xbox slide with fact-checked **Windows 8 Core / DirectX / Hyper-V partition** bullets alongside the console photo, plus Cutler’s age. Xbox One’s launch geography was clarified as **13 initial markets** on **November 22, 2013**, and Cutler was verified as **71** at launch.
- **Slides 15 and 18:** subsequent feedback changed slide 15’s visible title to **“Windows NT”** and reframed its bullets as **design goals**. The Xbox slide now explains that **Xbox One was Cutler’s first console generation**, while the original Xbox and Xbox 360 already used modified Windows software before his January 2012 move.
- **Slide 18:** redesigned from a bullet-list + console photo into an SVG **branch diagram** matching the family-timeline visual language — a **Windows NT trunk lane** with a curved **“Xbox branches off”** arrow dropping into an **Xbox lane** (2001 → 2005 → 2013), and a **“Cutler wrote the hypervisor”** callout at Xbox One. The console photo was dropped from the slide; all technical facts (Windows 8 Core, DirectX, Hyper-V partitions, Cutler’s age) remain in the Facts/Notes above as speaker material.
- **Slide 18:** simplified per feedback — heading shortened to just **“Xbox”**, the NT trunk lane reduced to **“1993 → today”** (the full release list lives on slide 17), and the hypervisor sub-line trimmed to **“Hyper-V-derived”**. The branch arrow, three Xbox milestones and **“Cutler wrote the hypervisor”** callout are unchanged.
- **Slide 18:** restored the branch-point detail after feedback that mobile was too simple — each Xbox milestone now names the Windows version it branches from: **Xbox (2001)** and **Xbox 360 (2005)** both from modified **Windows 2000**, **Xbox One (2013)** from **Windows 8 Core**. Shown as small sub-labels under each node on desktop and as inline parentheses on mobile. Fact-checked against [Xbox system software](https://en.wikipedia.org/wiki/Xbox_system_software) (which states the Xbox 360 was “again based on a modified version of Windows 2000”, not Windows XP).
- **Slides 18–19:** swapped order per feedback — **Xbox is now slide 18** and **Azure slide 19**, so Azure sits right before the closing slide (matching the “Altair to Azure” subtitle). Slide ids (`#xbox-one`, `#azure`) moved with their content, so existing hash bookmarks still work. Older log entries above were renumbered to match: entries that referred to Azure as slide 18 now say slide 19, and entries that referred to Xbox as slide 19 now say slide 18.
- **Slide 18:** rebuilt the desktop diagram as a true **swimlane timeline with a branching tree** after feedback that the previous version was too text-like — gray year axis with ticks and gridlines, nodes positioned by year on the **Windows NT** and **Xbox** lanes, curved **branch arrows from Windows 2000 → Xbox (2001) and Xbox 360 (2005)** and from **Windows 8 (2012) → Xbox One (2013)**, and a bordered **“Cutler wrote the hypervisor / Hyper-V-derived”** callout box attached to Xbox One. New CSS classes: `timeline__axis`, `timeline__grid`, `timeline__tick-label`, `timeline__node-year`, `timeline__branch`, `timeline__callout` (cache bumped to `?v=8`). The simplified mobile fallback is unchanged, per feedback.
- **Slides 17–18:** moved explanatory notes out of the diagrams into a single centered note below each timeline (new `.slide .timeline-note` style, cache `?v=9`). **Xbox (18):** the “Cutler wrote the hypervisor / Hyper-V-derived” callout box and its connector were removed from the SVG; the Xbox trunk now continues with an arrow to today, mirroring the NT trunk. Note below: **“Xbox One (2013): Cutler wrote the Hyper-V-derived hypervisor”**. **Family timeline (17):** the convergence label was removed from between the lanes — the convergence arrow stays as the visual cue. Note below: **“Me (2000) → XP (2001) — XP replaces the DOS-based line”**. Duplicate notes inside the mobile fallbacks were removed, so each note appears once, below the timeline, on desktop and mobile alike. Now-unused SVG classes (`timeline__callout`, `timeline__convergence`, `timeline__text--small`) were removed from the CSS.
- **Slide 17:** rebuilt the family timeline as a true **swimlane timeline** matching the Xbox slide’s visual language (clarifying that “do the same” meant the diagram style, not only the note placement) — gray year axis 1985–2025 with gridlines, three lanes with nodes positioned by year and staggered two-line labels (name over years), a terminus bar + **“END”** where the DOS line stops at **Me (2000)**, trunk arrows continuing to today on the NT lanes, and a curved **convergence arrow from Me (2000) to XP (2001)**. The note below the diagram is unchanged. New CSS classes `timeline__node-name` (20px) and `timeline__node-years` (16px); cache `?v=10`. Rendered and collision-checked via svglib/reportlab/PyMuPDF, including zoomed crops of the dense regions. Mobile fallback unchanged.
- **Slide 17:** replaced the convergence arrow + caption with a **dotted arrow directly from the Me (2000) dot to the XP (2001) dot** and removed the caption below the diagram (feedback: the old marker-scaled arrowhead floating in the inter-lane gap looked wrong). The connector uses a small custom arrowhead at the XP dot (new classes `timeline__dotted`, `timeline__arrowhead`; cache `?v=11`). To clear the connector’s path, the **END** label moved to the right of the terminus bar and the **2000 Professional** / **XP** labels moved below the trunk, fanned left/right. The convergence note is kept only in the mobile fallback (which has no dots to connect). Rendered and zoom-checked.
- **Slide 16 (latest):** swapped the NT 3.1 screenshot from the 400×300 Wikipedia image (which rendered too small — Wikipedia caps this non-free image at 400×300) to a clean **640×480** Program Manager desktop via [WinWorld](https://winworldpc.com/product/windows-nt-3x/31), saved as `images/windows-nt-3.1-desktop-640.png`. Also set `.slide__image--nt` to `width:100%` so the image scales up to fill the slide (max 90% width / 68vh height) instead of rendering at its tiny natural size. Alt text, outline and README credits updated; the old 400×300 file is now unused.

Unresolved / wiki-only sourcing: slide 6 (Compaq sales figures) rests on Wikipedia only — no suitable external source found. The computerhope and Britannica links return 403 to automated requests but work in a browser.

**Built slides 1–9:** the fact-check corrections themselves did not change visible on-slide content; slide 8's later Alto replacement is an explicit editorial change.

**Built slides 10–13:** chapter 4 is implemented in `index.html` with local images. The OS/2 slide uses the reviewer-specified OS2World File System desktop; Microsoft attribution and the OS2World CC BY-SA credit are recorded in `README.md`.

**Built slides 14–20:** all remaining slides are implemented in `index.html` with responsive text, inline SVG timelines and a stacked Xbox layout. BetaWiki returned 403 for the selected NT 3.1 RTM image, so slide 16 uses the accessible Wikipedia NT 3.1 desktop with Microsoft permission; image credits and attribution are recorded in `README.md`.
