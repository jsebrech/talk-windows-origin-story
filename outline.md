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

- **Goal:** Tell how Gates and Allen created BASIC for the Altair and became **software vendors for microcomputers** — and stress that they were **not yet an OS vendor**; that story only begins with MS-DOS in chapter 2.
- **Facts:**
  - They read the January 1975 Popular Electronics and concluded that **software** for cheap microcomputers would be the business. ([source](https://en.wikipedia.org/wiki/Altair_BASIC))
  - In Paul Allen's account, they **bluffed** MITS founder Ed Roberts: though they had written no code yet, they said they had a BASIC running on the Altair and arranged a demo. ([source](https://paulallen.com/Futurist/Microsoft.aspx))
  - They then built an **8080 simulator on a PDP-10 mainframe** and wrote the interpreter in about **eight weeks** — Gates on the interpreter, Allen on the simulator, **Monte Davidoff** on the floating-point routines — without ever touching an Altair. ([source](https://en.wikipedia.org/wiki/Altair_BASIC), [source](https://paulallen.com/Futurist/Microsoft.aspx), [source](https://en.wikipedia.org/wiki/Altair_8800))
  - The result, **Altair BASIC**, became **Microsoft's first product**, licensed to MITS **per copy** (reported **$35 per copy**, ≈ **€205** today) — the per-copy software license as a business model. ([source](https://en.wikipedia.org/wiki/Altair_BASIC), [source](https://fr.wikipedia.org/wiki/Altair_8800))
  - It launched them as **software vendors for microcomputers**: Microsoft BASIC was ported and licensed across the growing range of 8- and 16-bit machines. ([source](https://en.wikipedia.org/wiki/Microsoft_BASIC), [source](https://fr.wikipedia.org/wiki/Altair_8800))
  - At this point they were **not an OS vendor**: the Altair ran MITS's own monitor software, and the era's dominant microcomputer OS was **CP/M** from **Digital Research**. Microsoft's operating-system story begins later — with **86-DOS/MS-DOS** in chapter 2. ([source](https://en.wikipedia.org/wiki/Altair_8800), [source](https://en.wikipedia.org/wiki/CP/M))
- **Photo:** Gates and Allen at Lakeside School, 1970: [Paul Allen and Bill Gates at Lakeside School in 1970](https://commons.wikimedia.org/wiki/File:Paul_Allen_and_Bill_Gates_at_Lakeside_School_in_1970.jpg)

### Slide 4 — "PRINT 2+2" and the founding of Microsoft

- **Goal:** The demo that worked first try, and the company that came out of it.
- **Facts:**
  - Paul Allen flew to Albuquerque with the BASIC on **paper tape**; the first time it ran it printed `READY`, and `PRINT 2+2` correctly answered `4`. ([source](https://en.wikipedia.org/wiki/Altair_8800))
  - Gates joined him and they formed **Microsoft** — then spelled **"Micro-Soft"** — in **1975** in Albuquerque. ([source](https://en.wikipedia.org/wiki/Altair_8800), [source](https://en.wikipedia.org/wiki/Microsoft))
- **Photo:** The famous 1977 Albuquerque mugshot of Bill Gates (a real traffic-stop photo — good talk material): [Bill Gates mugshot](https://commons.wikimedia.org/wiki/File:Bill_Gates_mugshot.png)
- **Notes:** Optional beat: Gates' **1976 Open Letter to Hobbyists**, arguing software must be paid for — the moment Microsoft's business model was declared. ([source](https://en.wikipedia.org/wiki/Open_Letter_to_Hobbyists))

---

## Chapter 2 — The IBM PC & MS-DOS (1981)

### Slide 5 — Project Chess: IBM builds a PC in secret

- **Goal:** Show how IBM, the giant, made the decision that handed Microsoft the future.
- **Facts:**
  - IBM developed its personal computer in a skunkworks project codenamed **Project Chess** and announced the **IBM PC (model 5150) on August 12, 1981**. ([source](https://en.wikipedia.org/wiki/IBM_Personal_Computer), [source](https://lunduke.substack.com/p/quick-and-dirty-the-story-of-86-dos))
  - Unusually for IBM, it used **off-the-shelf parts** — including the Intel 8088 CPU and an outside operating system — which later enabled the clone industry. ([source](https://en.wikipedia.org/wiki/IBM_Personal_Computer))
  - The hardware: **Intel 8088 @ 4.77 MHz** — about double the Altair's 2 MHz, but still an 8-bit external bus. ([source](https://sv.wikipedia.org/wiki/IBM_PC), [source](https://en.wikipedia.org/wiki/IBM_Personal_Computer))
- **Photo:** [IBM PC 5150 with green monochrome monitor](https://commons.wikimedia.org/wiki/File:IBM_PC_5150.jpg) (CC-BY-SA), or the [1981 motherboard](https://commons.wikimedia.org/wiki/File:IBM_PC_Motherboard_(1981).jpg)

### Slide 6 — The operating system gap

- **Goal:** IBM needed an OS fast; the famous one wasn't ready.
- **Facts:**
  - IBM's first choice, **CP/M** from Digital Research, wasn't ready in time for the PC's launch. ([source](https://lunduke.substack.com/p/quick-and-dirty-the-story-of-86-dos))
  - In discussions with IBM, Bill Gates mentioned **86-DOS**, a quickly written CP/M-like system for the Intel 8086. IBM told him to get a license for it. ([source](https://en.wikipedia.org/wiki/86-DOS))
- **Notes:** Keep the story tight here — no unverified anecdotes about the Gates–IBM meetings.

### Slide 7 — QDOS becomes MS-DOS: the deal that made Microsoft

- **Goal:** The purchase and the licensing trick that made Microsoft rich.
- **Facts:**
  - 86-DOS started as **QDOS** ("Quick and Dirty Operating System"), written by **Tim Paterson** at **Seattle Computer Products**. ([source](https://en.wikipedia.org/wiki/86-DOS))
  - Microsoft took a **non-exclusive license for $25,000 in December 1980** (≈ **€95,000** today), then **hired Paterson in May 1981** to port the system to the IBM PC's slower, cheaper **Intel 8088**. ([source](https://en.wikipedia.org/wiki/86-DOS))
  - On **July 27, 1981** Microsoft acquired full rights and renamed it **MS-DOS**. ([source](https://en.wikipedia.org/wiki/Tim_Paterson))
  - Hardware shaped the port: 86-DOS was written for **8086** systems (SCP shipped 8086 S-100 boards from November 1979; the 8086's original spec topped out at **5 MHz**, later 10 MHz). The PC's **8088 @ 4.77 MHz** ran the same instruction set, but over an **8-bit external bus**. ([source](https://en.wikipedia.org/wiki/Intel_8086), [source](https://sv.wikipedia.org/wiki/Intel_8086))
  - IBM shipped it as **PC DOS** with its PCs, but Microsoft kept the right to sell **MS-DOS** to everyone else — the clause that let Microsoft outgrow IBM. ([source](https://en.wikipedia.org/wiki/MS-DOS))
- **Photo:** Tim Paterson's work preserved at the Computer History Museum (MS-DOS source code release) — link the [86-DOS article](https://en.wikipedia.org/wiki/86-DOS) for references; or reuse the 5150 photo.

---

## Chapter 3 — DOS-based Windows (1985–2000)

### Slide 8 — Windows 1.0: a shell, not an OS

- **Goal:** Establish the key technical fact: early Windows ran *on top of* DOS.
- **Facts:**
  - **Windows 1.0** shipped on **November 20, 1985** for **$99** (≈ **€290** today). It was not a complete operating system but an **"operating environment"** extending MS-DOS. ([source](https://en.wikipedia.org/wiki/Windows_9x), [source](https://www.computerhope.com/history/windows.htm))
  - It was initially named **"Interface Manager"**; marketing head **Rowland Hanson** argued "Windows" would sell better. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - It achieved little popularity. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - Minimum hardware: an **8088 @ 4.77 MHz** PC with just **256 KB RAM** and MS-DOS 2.0 — a graphical shell on hardware built for text. ([source](https://es.wikipedia.org/wiki/Windows_1.0), [source](https://sv.wikipedia.org/wiki/IBM_PC))
- **Photo:** Browse [Windows 1.x/2.x screenshots on Commons](https://commons.wikimedia.org/wiki/Category:Windows_screenshots)

### Slide 9 — Windows 3.0: the breakthrough

- **Goal:** The moment Windows became a real product — and the moment that later poisoned the IBM relationship.
- **Facts:**
  - **Windows 3.0** was released on **May 22, 1990** and scored a significant success, adding **virtual memory** and better multitasking of old DOS software. ([source](https://www.computerhope.com/history/windows.htm), [source](https://en.wikipedia.org/wiki/Windows_9x))
  - Windows 3.1 followed on **April 6, 1992**, dropping real-mode support. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - Each mode mapped to a CPU class: real mode on 8088, standard mode on the **80286** (IBM PC/AT, **6 MHz**, 1984), and full **386 enhanced mode with virtual memory** only on the 32-bit **80386** — first shipped in Compaq's **Deskpro 386 @ 16 MHz** (1986). ([source](https://en.wikipedia.org/wiki/Windows_3.0), [source](https://pl.wikipedia.org/wiki/IBM_PC/AT), [source](https://en.wikipedia.org/wiki/Compaq_Deskpro_386))
- **Photo:** [Windows 3.1 screenshots category](https://commons.wikimedia.org/wiki/Category:Windows_3.1_screenshots)

### Slide 10 — Windows 95: the phenomenon

- **Goal:** The biggest consumer launch in the story; still DOS underneath.
- **Facts:**
  - **Windows 95** reached retail on **August 24, 1995** and sold **over one million copies within four days**. ([source](https://en.wikipedia.org/wiki/Windows_95), [source](https://www.computerhope.com/history/windows.htm))
  - It introduced the **Start menu, taskbar, Windows Explorer**, long filenames and **Plug and Play**, and moved to a **32-bit preemptive** architecture — while still booting from MS-DOS. ([source](https://en.wikipedia.org/wiki/Windows_95), [source](https://fr.wikipedia.org/wiki/Windows_95))
  - The startup sound was composed by **Brian Eno**; the launch campaign used the Rolling Stones' **"Start Me Up"**. ([source](https://fr.wikipedia.org/wiki/Windows_95), [source](https://en.wikipedia.org/wiki/Windows_95))
  - Official minimum: **386DX** (as slow as **12–16 MHz**) with **4 MB RAM**; Microsoft recommended a **486 with 8 MB** for acceptable performance. ([source](https://en.wikipedia.org/wiki/Windows_95))
- **Photo:** [Windows 95 screenshots category](https://commons.wikimedia.org/wiki/Category:Windows_95_screenshots)

### Slide 11 — The end of the DOS line

- **Goal:** Set up the problem: the 9x kernel was a dead end.
- **Facts:**
  - **Windows 98** (1998) and **Windows Me** (2000) followed; Me was the **third and last** of the Windows 9x line, all built on the Windows 95 kernel with MS-DOS underneath. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - In 1998 Windows held about **82% of operating system market share** — dominance built on a fragile foundation. ([source](https://en.wikipedia.org/wiki/Windows_9x))
- **Notes:** Transition line: "Meanwhile, in a building at Microsoft, a small team was building the replacement. In secret."

---

## Chapter 4 — The Divorce (1985–1992)

### Slide 12 — The partnership: OS/2

- **Goal:** Microsoft and IBM were supposed to build the future *together*.
- **Facts:**
  - In **August 1985** IBM and Microsoft agreed to build **OS/2** together as the successor to MS-DOS, with protected memory and real multitasking. ([source](https://www.geschichte-der-informatik.de/articles/dead_end_os2/))
- **Photo:** [OS/2 Warp 3 running in 86Box](https://commons.wikimedia.org/wiki/File:86Box_with_OS2_Warp_3_installed_and_running_3270_Telnet.png) or the [OS/2 logo](https://commons.wikimedia.org/wiki/File:Os2logo.svg)

### Slide 13 — The split

- **Goal:** Windows' success destroyed the partnership; Microsoft walked away with both prized assets.
- **Facts:**
  - Microsoft concluded users wanted **Windows**, and the partnership came apart over how to position OS/2 against it. ([source](https://www.geschichte-der-informatik.de/articles/dead_end_os2/))
  - The divorce took place around **1990–1992**: IBM took sole responsibility for 32-bit OS/2; Microsoft kept Windows and took over development of **OS/2 3.0**, internally known as **"NT OS/2"**. ([source](https://www.theregister.com/Print/2012/11/27/the_os_wars_os2_25years_old/), [source](https://arstechnica.com/information-technology/2019/11/half-an-operating-system-the-triumph-and-tragedy-of-os2/3/), [source](https://archive.seattletimes.com/archive/19920629/1499582/computers----microsoft-ibm-set-battle-lines----divorce-is-deeper-than-first-thought))
  - IBM's OS/2 2.0 (April 1992) introduced the **Workplace Shell**, pioneering drag-into-folders and right-click context menus. ([source](https://www.britannica.com/technology/IBM-OS-2))
- **Notes:** Key story beat: "Microsoft didn't just keep Windows. It kept the secret project that was supposed to be OS/2's future."

---

## Chapter 5 — The NT Skunkworks (1988–1993)

### Slide 14 — Dave Cutler leaves DEC

- **Goal:** Introduce the legend who built the kernel everything runs on today.
- **Facts:**
  - **Dave Cutler**, architect of DEC's **RSX-11M** and **VMS**, left Digital Equipment Corporation for Microsoft in **October 1988** and led the development of Windows NT. ([source](https://en.wikipedia.org/wiki/Dave_Cutler))
  - DEC had just cancelled his next-generation OS project, **MICA**, the intended successor to VMS. ([source](https://www.basicinputoutput.com/2014/10/the-inside-story-of-windows-nt.html))
- **Photo:** The machine behind VMS: [DEC VAX-11/750](https://commons.wikimedia.org/wiki/File:VAX-11-750.jpg)

### Slide 15 — The secret project

- **Goal:** The skunkworks itself: a clean-sheet 32-bit kernel, built in parallel with the OS/2 work.
- **Facts:**
  - Development of Windows NT began in **late 1988**, with many engineers arriving from DEC alongside Cutler. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - It was designed to be **portable across CPU architectures** via a **Hardware Abstraction Layer (HAL)** — x86, MIPS, DEC Alpha. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - The **x86 port happened as a skunkworks within the skunkworks**: engineers did it on **weekends and evenings** because Cutler had "less than zero interest" in x86. ([source](https://neilrieck.net/docs/Windows-NT_is_VMS_re-implemented.html))
  - The project was first called **"NT OS"** / **"NT OS/2"** — a trace survives in today's kernel filename **ntoskrnl.exe**. ([source](https://it.wikipedia.org/wiki/Windows_NT_3.1))
  - The target chips set the agenda: the **i860 XR @ 25–40 MHz** (codenamed **N10** — Microsoft engineers coined **'NT' from 'N-ten'**), then **MIPS R3000 @ 20–33 MHz**, and later the 64-bit **DEC Alpha 21064 @ 150–200 MHz** (1992–93). ([source](https://en.wikipedia.org/wiki/Intel_i860), [source](https://en.wikipedia.org/wiki/R3000), [source](https://es.wikipedia.org/wiki/Alpha_21064))
- **Photo:** [Windows NT logo](https://commons.wikimedia.org/wiki/File:Windows_NT_logo.svg)

### Slide 16 — The DEC lawsuit

- **Goal:** The one scandal of the project — and its silent resolution.
- **Facts:**
  - DEC accused Cutler of bringing **MICA's source code** to Microsoft and sued. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - Rather than going to court, Microsoft settled with DEC: reported figures vary — **$65–100 million** (≈ **€150–220 million** today) — plus commitments to market VMS, train DEC personnel, and keep supporting DEC's **Alpha** processor in Windows NT. ([source](https://en.wikipedia.org/wiki/Windows_NT))
- **Notes:** Figure caveat: the often-repeated **$150 million** is NT's *development cost*, not the settlement ([source](https://en.wikipedia.org/wiki/Windows_NT_3.1)); one contemporary account put the total settlement package at ~$105 million including support commitments ([source](https://www.techmonitor.ai/technology/dec_forced_microsoft_into_alliance_with_legal_threat)). Primary long-form source: G. Pascal Zachary's *Showstopper!* (1994). ([source](https://en.wikipedia.org/wiki/Showstopper!))

### Slide 17 — Windows NT 3.1 ships

- **Goal:** The new foundation arrives — wearing a familiar face.
- **Facts:**
  - **Windows NT 3.1** was released on **July 27, 1993**, using the **Windows 3.1 interface** over an entirely new kernel. ([source](https://en.wikipedia.org/wiki/Windows_9x))
  - The new kernel brought **preemptive multitasking**, the **NTFS** file system, and **native Unicode**. ([source](https://en.wikipedia.org/wiki/Windows_NT))
  - NT's reported **development cost: $150 million** (≈ **€325 million** today) — 250 programmers wrote 5.6 million lines of code. ([source](https://en.wikipedia.org/wiki/Windows_NT_3.1))
  - Steep hardware gate: x86 minimum **386DX @ 25 MHz** with **16 MB RAM** (recommended **486DX @ 33 MHz**, 32 MB) — high requirements limited sales at launch. ([source](https://pl.wikipedia.org/wiki/Windows_NT_3.1), [source](https://en.wikipedia.org/wiki/Windows_NT_3.1))
  - The definitive account of the project is **G. Pascal Zachary's *Showstopper!*** (1994). ([source](https://en.wikipedia.org/wiki/Showstopper!))
- **Photo:** NT 3.1 screenshots — see the "Screenshots of Windows NT 3.1" subcategory in [Windows screenshots on Commons](https://commons.wikimedia.org/wiki/Category:Windows_screenshots)

---

## Chapter 6 — Modern Windows (2001–today)

### Slide 18 — Windows XP: one kernel to rule them all

- **Goal:** The two lines finally merge; the NT kernel goes consumer.
- **Facts:**
  - **Windows XP** shipped on **October 25, 2001**, the **first consumer Windows not based on the Windows 95 kernel or MS-DOS**. ([source](https://en.wikipedia.org/wiki/Windows_XP))
  - It was the result of project **"Whistler"**, which unified the consumer and business Windows lines on the **NT kernel**. ([source](https://en.wikipedia.org/wiki/Windows_XP))
  - By 2001 the minimum was a **233 MHz** CPU with **64 MB RAM** (recommended **300 MHz**, 128 MB) — over 100× the Altair's clock speed. ([source](https://en.wikipedia.org/wiki/Windows_XP))
  - Its default wallpaper, **Bliss**, was photographed by **Charles O'Rear** in **January 1996** near the Napa–Sonoma county line; Microsoft bought full rights in 2000, and it has been called possibly **the most-viewed photograph in history**. ([source](https://en.wikipedia.org/wiki/Bliss_(photograph)))
- **Photo:** *Bliss* itself is copyrighted (Microsoft/Corbis) — either license it or use a freely licensed photo of the Sonoma hill today; background and options in the [Bliss article](https://en.wikipedia.org/wiki/Bliss_(photograph)).

### Slide 19 — One kernel, many editions: Home & Pro

- **Goal:** Same foundation, different packaging.
- **Facts:**
  - **Windows 10** (July 2015) was delivered "as a service" with continuous feature updates; **Windows 11** (October 2021) centered the taskbar and raised the hardware floor to **1 GHz dual-core 64-bit**, 4 GB RAM, **TPM 2.0 and Secure Boot** — software now gating on hardware security features, not just speed. ([source](https://en.wikipedia.org/wiki/Windows_10), [source](https://en.wikipedia.org/wiki/Windows_11), [source](https://sv.wikipedia.org/wiki/Windows_11))
  - **Home vs Pro**: Pro adds business and power-user features such as **BitLocker** encryption, domain join, Remote Desktop hosting and **Hyper-V** virtualization — all on the same NT kernel as Home. ([source](https://en.wikipedia.org/wiki/Windows_11), [source](https://en.wikipedia.org/wiki/BitLocker))
  - Every version since XP — 10 and 11 included — runs on the **Windows NT kernel**. ([source](https://en.wikipedia.org/wiki/Windows_kernel))
- **Photo:** [Windows 11 screenshots category](https://commons.wikimedia.org/wiki/Category:Windows_11_screenshots)

### Slide 20 — Windows in the cloud: Azure

- **Goal:** The NT kernel leaves the desk and runs the data center.
- **Facts:**
  - Microsoft announced the **Azure Services Platform at PDC 2008**; **Dave Cutler** was a lead developer on it. ([source](https://en.wikipedia.org/wiki/Dave_Cutler))
  - **Windows Server** is the foundation of Azure's Windows offerings — e.g. **Windows Server 2022** has an **Azure Datacenter** edition designed for the Azure platform. ([source](https://en.wikipedia.org/wiki/Windows_Server_2022))
- **Photo:** Dave Cutler at a Windows Azure event: [DavidCutler WindowsAzure.JPG](https://commons.wikimedia.org/wiki/File:DavidCutler_WindowsAzure.JPG)

### Slide 21 — Windows on Xbox

- **Goal:** And it runs your games console, too.
- **Facts:**
  - The **Xbox One** (2013) based its OS on **Windows 8 Core**, part of Microsoft's "Windows Everywhere" approach. ([source](https://en.wikipedia.org/wiki/Xbox_system_software))
  - Its host OS was an optimized version of Microsoft's **Hyper-V** virtualization host; **Cutler joined the Xbox team in 2012** and worked on it. ([source](https://en.wikipedia.org/wiki/Dave_Cutler), [source](https://www.zdnet.com/article/microsofts-xbox-one-whats-windows-got-to-do-with-it/))
  - Console silicon: the Xbox One's **8-core AMD Jaguar @ 1.75 GHz** — the NT-derived host OS on custom console hardware. ([source](https://fr.wikipedia.org/wiki/Jaguar_(microarchitecture)), [source](https://en.wikipedia.org/wiki/Xbox_One))
- **Photo:** [Xbox One console](https://commons.wikimedia.org/wiki/File:Xbox-One-Console-FL.jpg)

---

## Slide 22 — Closing

- **Goal:** Land the through-line.
- **Content:** "From a BASIC interpreter on paper tape for a **2 MHz** 8080 in 1975 to the NT kernel in your **multi-GHz** PC, in Azure's data centers, and inside your Xbox — that's the origin story of Windows." Thank you / questions.
- **Photo:** Reuse the title slide's classic waving Windows flag to bookend the story.

---

## Open questions for review

1. Chapter order: the divorce (Ch. 4) currently sits between DOS-Windows and NT. Alternative: tell NT first, then the divorce as "why NT mattered".
2. Slide count: 22 slides is ~30–40 min of talking. Trim candidates: slide 6 (OS gap), slide 16 (lawsuit), slide 19 (editions).
3. Photo licensing: Windows screenshots and *Bliss* need a per-image license check before publishing.
4. Do we want a timeline slide at the start (1975 → today) as an orientation aid?
