---
id: neoplasia-and-carcinogenesis
title: "Clinical Approach: Neoplasia & Molecular Carcinogenesis"
system: Haem, Immuno & Infectious
systemSlug: haem-immuno-id
category: Approach
acuity: Chronic / Subacute
tier: 3
oneLiner: Neoplasia is excessive, unregulated proliferation; malignancy is defined by invasion and metastasis, driven by multistep somatic mutations across oncogenes, tumour suppressors, and DNA repair genes.
snapshotClassic: Fixed/tethered painless mass, ulceration, obstruction, bleeding, unexplained weight loss, or paraneoplastic/metastatic symptoms (liver, lung, bone)
snapshotFirstLine: Targeted imaging (USS / CT / MRI / FDG-PET exploiting the Warburg effect) + FBE, UEC, LFTs, Ca²⁺
snapshotGoldStandard: Histopathology (Biopsy — confirms invasion, histological Grade/differentiation) + Molecular/Genomic Profiling + TNM Staging
snapshotManagement: "Multidisciplinary: Curative surgery / radiotherapy (localised) vs. systemic chemotherapy, targeted inhibitors (EGFR/BRAF), and immune checkpoint inhibitors (metastatic)"
symptoms:
  - Fixed, tethered, irregular mass (vs. mobile, smooth, well-circumscribed benign swelling)
  - "Local invasion effects: pain, luminal obstruction, ulceration, haemorrhage, or perforation"
  - Confined-space mass compression (even in benign tumours, e.g., intracranial meningioma)
  - "Systemic / metastatic features: unexplained weight loss, fatigue, bone pain, jaundice, dyspnoea"
  - Endocrine hyperfunction (well-differentiated tumours) or remote paraneoplastic syndromes
redFlags:
  - Fixed, hard, non-tender mass or non-healing ulceration/bleeding → urgent biopsy to exclude invasive malignancy!
  - Benign or malignant intracranial mass with headache, vomiting, focal deficits, or papilloedema → raised ICP / herniation emergency!
  - Hollow-viscus tumour causing bowel/airway obstruction or perforation → urgent surgical/interventional management!
  - New neurological deficit + back pain in any cancer patient → haematogenous vertebral metastasis causing spinal cord compression!
  - Strong early-onset family history of breast/ovarian/prostate/colorectal cancer → screen for germline predisposition (BRCA1/2, Lynch syndrome)!
tags:
  - haem-immuno-id
  - oncology
  - neoplasia
  - carcinogenesis
  - hallmarks-of-cancer
  - tnm-staging
  - approach
sources:
  - Year 1 Sem 1 — HB/MS Week 15: IDR7 Neoplasia I & II (2026)
  - Year 1 Sem 1 — HB/MS Week 16: Molecular Carcinogenesis I & II (2026)
year: Year 1
---

## Overview & Core Principles

**Neoplasia** ("new growth") is **abnormal tissue proliferation that is both excessive and unregulated** relative to surrounding normal tissue. **Cancer** refers specifically to **malignant neoplasia**, defined by two core biological capabilities: **invasion** and **metastasis**. Although cancer is fundamentally a **genetic disease**, **most cancers are ACQUIRED (somatic mutations)** from aging, carcinogens, and replication errors rather than inherited (**germline mutations**).

```flowchart
STEP: 1. Suspicious Mass / Clinical Presentation — Distinguish Hyperplasia (regulated) vs. Benign Neoplasia (localised, non-invasive) vs. Malignant Neoplasia (invasive/metastatic)
STEP: 2. Tissue Biopsy (Histopathology) — Confirm Malignancy (Invasion across basement membrane, desmoplasia) + Determine Histological GRADE (Differentiation)
STEP: 3. Anatomical & Molecular Workup — TNM STAGING (CT / MRI / FDG-PET + Sentinel/Regional Nodes) + Genomic Profiling (EGFR, RAS, BRAF, PD-L1, BRCA)
BRANCH: Benign Tumour → Observe or Excise if Mass Compression / Hormone Excess | Localised Malignancy (M0) → Curative Surgery ± Radiotherapy / Adjuvant Therapy | Metastatic Malignancy (M1 — Systemic Disease) → Systemic Chemotherapy + Mutation-Targeted Therapy + Immune Checkpoint Inhibitors
ALERT: Confined-Space Compression (Intracranial Mass), Hollow-Viscus Perforation/Obstruction, or Spinal Cord Compression → Urgent Intervention!
```

---

## Chief Symptoms & Presentation

- **Benign vs. Malignant Clinical Features:**

| Feature | Benign Neoplasia | Malignant Neoplasia (Cancer) |
| :--- | :--- | :--- |
| **Invasion** | **No** (confined, often encapsulated) | **Yes** (breaches tissue boundaries; triggers fibrotic **desmoplasia**) |
| **Metastasis** | **Never** | **Yes** (becomes a **systemic disease**) |
| **Borders & Mobility** | Well-circumscribed, smooth, **mobile** | Irregular, **fixed / tethered** |
| **Differentiation & Function** | Well-differentiated; **often retains function** (e.g., hormone secretion) | Variable to poorly differentiated (dedifferentiated) |
| **Local Complications** | Physical **mass compression** (can still be lethal in skull!) | Pain, obstruction, **ulceration, haemorrhage, perforation** |

- **Functional Consequences:**
  - **Hyperfunction:** Endocrine (hormone excess) or exocrine secretory excess — more common in **better-differentiated** (often benign) tumours.
  - **Loss of normal function:** Tumour effaces/replaces normal organ parenchyma.
  - **Paraneoplastic syndromes:** Remote systemic effects *unrelated* to direct tumour invasion or metastasis (e.g., ectopic hormone or cytokine production).

---

## Pathophysiology: Molecular Carcinogenesis

### 1. Cell Cycle Dysregulation & Checkpoints
Normal non-dividing cells sit in **G0 (quiescence)**. Dividing cells progress through **G1 → S (DNA synthesis — highest mutation risk) → G2 → M (mitosis)**, policed by three checkpoints (**G1/S**, **G2/M**, and **Spindle checkpoint**). Cancer is fundamentally **loss of cell-cycle control** driven by three gene classes:
- **Oncogenes ("Accelerator Stuck Down"):** Gain-of-function mutations in proto-oncogenes (or chromosomal translocations, e.g., **Burkitt lymphoma**). Examples: **Cyclins/CDKs** (Cyclin D–CDK4/6, Cyclin E–CDK2), **EGFR** (lung cancer), **RAS** (permanently ON growth switch), **MYC**.
- **Tumour Suppressor Genes ("Brake Failure"):** Loss-of-function mutations disabling checkpoints/apoptosis:
  - **p53 ("Guardian of the Genome"):** Senses DNA damage → triggers cell-cycle arrest (via **p21/p27** CDK inhibitors), DNA repair, or **apoptosis**. Mutated in huge numbers of cancers.
  - **RB (Retinoblastoma protein):** Blocks **G1 → S** transition; inactivation causes uncontrolled S-phase entry.
  - **ATM** (detects DNA double-strand breaks → activates p53), **p16**, **WEE1** (blocks mitosis with incomplete DNA replication), **APC** (chromosome segregation).
- **DNA Repair Genes ("Bad Mechanic"):** E.g., **BRCA1 / BRCA2** (breast, ovarian, [[Prostate Cancer]]). Failure causes **genomic instability** ("instability begets instability"), accelerating multistep mutation accumulation (typically 10–20 major changes).

### 2. The Hallmarks of Cancer
1. **Sustaining proliferative signalling:** Autonomous growth (EGFR, RAS mutations).
2. **Evading growth suppressors:** Disabling tumour suppressors (p53, RB, p16).
3. **Resisting cell death:** Evading **apoptosis** (p53 loss, ↑ anti-apoptotic proteins) — cancer is not just growing too much, it is *damaged cells refusing to die*.
4. **Replicative immortality:** Activating **telomerase** to rebuild telomeres and bypass senescence.
5. **Inducing angiogenesis:** Diffusion only supports tumours up to **~1–2 cm³**; hypoxia triggers **VEGF** release → new blood vessels (disorganised, fragile, leaky → bleeding/oedema).
6. **Activating invasion & metastasis (most lethal hallmark):** Steps: *Local invasion → Intravasation → Survival in circulation (most die) → Extravasation → Colonisation (hardest step)*.
   - **Three routes of metastasis:** **Transcoelomic** (across body cavities: peritoneum, pleura, pericardium), **Lymphatic** (regional nodes), and **Haematogenous** (venous/portal blood → **liver, lung, bone**).
7. **Avoiding immune destruction:** Evading **NK cells** and **CD8⁺ cytotoxic T cells** by downregulating antigen presentation or expressing **PD-L1**.
8. **Deregulating cellular metabolism (Warburg Effect):** Cancer switches to **aerobic glycolysis** even when oxygen is abundant — trades ATP efficiency for rapid **biosynthetic building blocks** (nucleotides, amino acids, lipids). **Clinical link:** Massive glucose uptake makes tumours light up on **FDG-PET scans**!
9. **Enabling & Emerging Hallmarks:** **Genomic instability**, **phenotypic plasticity** (dedifferentiation/transdifferentiation), and **tumour-promoting inflammation** (cytokines + oxidative stress actively drive malignancy — e.g., **hepatitis → liver cancer**, ***H. pylori* → gastric cancer**, **ulcerative colitis → colorectal cancer**).

### 3. Clonal Evolution & Cancer Stem Cells
- Cancer starts from **ONE mutated cell**, then evolves into **heterogeneous subclones** (different resistance/metastatic traits).
- **Cancer stem cells** self-renew and can enter **quiescence (G0)** — escaping chemotherapy (which targets dividing cells) and later reactivating to cause **tumour recurrence**.

---

## Differentials

- **Physiological / Pathological Hyperplasia:** Regulated increase in cell number in response to a stimulus (e.g., [[BPH, LUTS & Urinary Tract Obstruction]] from DHT) — **hyperplasia ≠ neoplasia**!
- **Chronic Infection / Granulomatous Mass:** Tuberculosis, fungal masses, or abscess mimicking malignancy on imaging.
- **Benign Tumours:** Lipoma, fibroadenoma, meningioma, pituitary adenoma (can still require intervention for compression or hormone excess).
- **Haematological Malignancies:** [[Bone Marrow Failure, Leukaemia, Lymphoma & Multiple Myeloma]] (often staged differently from solid-tumour TNM).

---

## Investigations & Labs

- **Imaging:** Ultrasound, CT, MRI (local invasion & anatomical staging), and **FDG-PET** (uses radioactive glucose analogue to detect metabolically active primary/metastatic tumour via the **Warburg effect**).
- **Gold Standard — Biopsy & Histopathology:** Confirms malignancy (invasion), assesses **Grade** (how poorly differentiated/anaplastic the cells appear), and evaluates margins.
- **TNM Staging (Anatomical Burden):**
  - **T** = Primary **T**umour size & invasion depth.
  - **N** = Regional lymph **N**ode involvement (e.g., sentinel node biopsy).
  - **M** = Distant **M**etastases (M1 = systemic disease).
- **Molecular / Genomic Profiling:** Whole-genome or targeted mutation sequencing (e.g., EGFR, BRAF, BRCA1/2, PD-L1 expression) to guide precision oncology.

---

## Management & Treatment

- **Localised Disease (Curative Intent):** Complete **surgical excision** (with clear margins ± sentinel node biopsy) and/or **targeted radiotherapy**.
- **Systemic / Metastatic Disease:**
  - **Cytotoxic chemotherapy:** Targets rapidly dividing cells (may miss quiescent cancer stem cells; combination regimens help overcome clonal heterogeneity).
  - **Mutation-targeted therapy:** Directly inhibits driver oncoproteins (e.g., **EGFR inhibitors** in NSCLC; single-codon targeted inhibitors in metastatic melanoma).
  - **Immunotherapy (Checkpoint inhibitors):** Blocks PD-1/PD-L1 "stealth" so **cytotoxic T cells** can recognise and destroy tumour cells.

---

## Exam Traps & Ward Pearls

- **Tumour ≠ Cancer:** "Tumour" simply means a swelling/mass (benign or malignant); **cancer** specifically means **malignant neoplasia** (invasive/metastatic).
- **Genetic ≠ Inherited:** Cancer is always a *genetic* disease, but the vast majority of mutations are **acquired (somatic)**, NOT inherited (germline) — reassure patients appropriately!
- **Benign tumours are NOT always clinically benign:** A histologically benign intracranial tumour can kill via **mass compression** in the rigid skull.
- **Grade vs. Stage:** **Grade** = histological appearance/differentiation under the microscope; **Stage (TNM)** = anatomical extent of spread in the patient (Stage is usually the stronger predictor of prognosis).
- **Warburg effect ≠ "more ATP":** Cancer uses aerobic glycolysis *not* for maximum ATP efficiency, but to generate **carbon intermediates** (nucleotides, amino acids, lipids) to build new cells — and it is why **FDG-PET scans** work.

---

## Clinical Vignettes & Self-Test

:::case Case 1: Chemotherapy resistance and FDG-PET avidity in metastatic melanoma
**Vignette:** A 59-year-old man with metastatic melanoma undergoes an **FDG-PET scan**, which shows intensely bright ("avid") liver and lung lesions. He initially has a dramatic response to systemic therapy, but 10 months later a resistant lesion grows rapidly in the liver.

**Questions:**
1. Which metabolic hallmark of cancer explains why his metastases light up brightly on an FDG-PET scan, and why do tumour cells adopt this seemingly "inefficient" pathway?
2. Using the concepts of **clonal evolution** and **cancer stem cells**, explain why his tumour initially shrank but later recurred with treatment resistance.
3. By which metastatic route did his melanoma most likely reach the liver and lungs?

<details>
<summary>Reveal Answer & Clinical Reasoning</summary>

1. The **Warburg effect** (aerobic glycolysis). Cancer cells consume massive amounts of glucose (taken up as radioactive FDG on PET) even in the presence of oxygen because glycolysis rapidly supplies **biosynthetic building blocks** (nucleotides, amino acids, lipids) needed to assemble new daughter cells, rather than prioritising ATP efficiency.
2. **Clonal evolution** produces **tumour heterogeneity** — therapy kills sensitive subclones, while pre-existing drug-resistant subclones survive and expand. Additionally, **cancer stem cells** can remain **quiescent (G0)** during therapy, escaping cytotoxic agents and later reactivating to drive recurrence.
3. **Haematogenous spread** (via the bloodstream — liver, lung, and bone are the three classic sites of haematogenous metastasis).

</details>
:::

:::case Case 2: "Does my cancer mean my children will inherit it?"
**Vignette:** A 64-year-old smoker is newly diagnosed with **T2 N1 M0** non-small cell lung cancer harbouring an activating **EGFR** mutation. He is distressed and asks: *"My doctor said cancer is a genetic disease — does that mean I definitely passed this gene to my children?"*

**Questions:**
1. How do you accurately explain the difference between **somatic** and **germline** mutations to reassure him?
2. Is his **EGFR** mutation acting as an oncogene or a tumour suppressor gene, and what modern therapeutic advantage does identifying this mutation provide?
3. What does **T2 N1 M0** tell you about the anatomical extent of his disease?

<details>
<summary>Reveal Answer & Clinical Reasoning</summary>

1. While cancer is always a **genetic disease** (caused by DNA mutations), most cancers arise from **acquired somatic mutations** restricted to the tumour cells (driven by carcinogens like smoking and aging) and are **NOT inherited** by children — unlike **germline mutations** (e.g., *BRCA1/2*), which are present in every cell and can be passed on.
2. **Oncogene** ("accelerator stuck down" — constitutive proliferative signalling). Identifying an activating EGFR mutation allows treatment with **mutation-targeted therapy (EGFR inhibitors)** that specifically block the abnormal protein.
3. **T2:** Moderately sized/locally invasive primary tumour; **N1:** Spread to regional (ipsilateral hilar/intrapulmonary) lymph nodes; **M0:** **No distant metastases** detected (potentially treatable with curative-intent multimodal therapy rather than palliative metastatic care).

</details>
:::
