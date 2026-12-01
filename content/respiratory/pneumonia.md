---
id: pneumonia
title: Pneumonia (CAP, HAP, Aspiration & Complications)
system: Respiratory
systemSlug: respiratory
category: Diagnosis
acuity: Acute / Urgent
tier: 1
oneLiner: Acute infection and inflammation of the lung parenchyma replacing alveolar air spaces with exudate (consolidation); organism and treatment depend on setting (CAP vs. HAP vs. aspiration vs. immunocompromised).
snapshotClassic: Fever, cough, purulent sputum, dyspnoea, pleuritic chest pain, focal crackles & signs of consolidation
snapshotFirstLine: Vitals + SpO₂, CXR (white consolidation), FBE, UEC, CRP, Sputum MCS, Viral PCR, Blood Cultures (if severe)
snapshotGoldStandard: Chest X-Ray consolidation + targeted microbiology (Sputum MCS, Blood cultures, Viral PCR, Atypical serology)
snapshotManagement: Severity-stratified empirical Abx (eTG) + O₂ + IV fluids; drain empyema/abscess if present
symptoms:
  - Productive cough / purulent sputum
  - Fever & chills / rigors
  - Dyspnoea & tachypnoea
  - Pleuritic chest pain
  - Haemoptysis
redFlags:
  - RR > 30/min, Systolic BP < 90 mmHg, SpO₂ < 92%, HR > 100/min, Acute Confusion, or Multilobar CXR involvement (SEVERE CAP — urgent hospital/ICU!)
  - Sepsis / septic shock or hypoxic/hypercapnic respiratory failure
  - Parapneumonic effusion progressing to Empyema (pus in pleural space → needs drainage!)
  - Lung abscess (cavitating necrotic pus → Abx ± drainage/surgery)
  - Immunocompromised host (PCP, CMV, Aspergillus, Gram-negatives)
tags:
  - respiratory
  - pneumonia
  - cap
  - hap
  - consolidation
  - curb65
  - sepsis
sources:
  - Year 1 Sem 1 — HB/MS Week 10: IDR 2.8 Spectrum of Pneumonia
  - Year 1 Sem 2 — CR Week 8: Microbiology of the Respiratory Tract
year: Year 1
---

## Overview & Setting-Based Organism Map

**Pneumonia** = lung parenchymal inflammation where air-filled alveoli are replaced by inflammatory fluid, pus, cells, and fibrin (**consolidation**). **Who the patient is and where they acquired it** predicts the pathogen:

```flowchart
STEP: 1. Suspected Pneumonia — Check Severity Red Flags (RR >30, SBP <90, SpO₂ <92%, Confusion, Multilobar CXR / CURB-65) + CXR + Bloods + Micro
BRANCH: Community-Acquired (CAP) → Strep pneumoniae (#1 typical), Mycoplasma (young/walking), H. influenzae (COPD), Legionella (water/AC), Klebsiella (alcohol), Viruses | Hospital-Acquired (>48h in hospital / VAP) → Resistant Gram-negatives (Pseudomonas, Klebsiella, E. coli) + MRSA | Aspiration (↓GCS / Stroke / Seizure / Alcohol) → Chemical acid injury + Oral Anaerobes + Aerobes | Immunocompromised → Pneumocystis jirovecii, CMV, Aspergillus, Candida
ALERT: Failure to Improve or Persistent Fever → Look for Complications: Parapneumonic Effusion / Empyema (drain!), Lung Abscess, Sepsis, or Underlying Obstructing Lung Cancer!
```

---

## Investigations & Labs

![Chest X-Ray & Bedside Exam Pattern Recognition: Lobar Pneumonia vs Pleural Effusion vs Tension Pneumothorax vs Pulmonary Oedema](images/cxr-respiratory-patterns.svg)

1. **Chest X-Ray (Cornerstone):** Air = black; **consolidation = white opacity**. Look for lobar vs. patchy bronchopneumonia vs. interstitial pattern, **multilobar involvement**, or **pleural effusion** (blunted costophrenic angle).
2. **Bloods:** **FBE** (neutrophilia in bacterial), **UEC** (urea for CURB-65, dehydration, sepsis, antibiotic dosing), CRP, **ABG/VBG** if SpO₂ < 92% or severe distress.
3. **Microbiology:** **Sputum MCS + Gram stain**, **Blood cultures** (moderate/severe CAP or HAP), **Nasopharyngeal viral PCR** (Influenza, RSV, COVID-19), atypical serology / urinary antigens (*Legionella*, pneumococcal).
4. **Thoracentesis (if significant pleural effusion):** Protein, LDH (**Light's criteria** → **exudate**), pH, glucose (low in empyema), Gram stain/culture, and **cytology** (rule out malignancy!).

---

## Management & Treatment

- **Supportive Care:** Supplemental **O₂** (maintain SpO₂ ≥ 92%, or 88–92% if COPD), IV/oral hydration, analgesia for pleuritic pain, VTE prophylaxis if admitted.
- **Empirical Antibiotics (per Australian eTG & severity):**
  - Cover typical (*S. pneumoniae*) ± atypical (*Mycoplasma, Legionella*) in CAP; broaden for *Pseudomonas*/MRSA in HAP; include anaerobic cover in aspiration.
  - **De-escalate** once MCS/PCR results return!
- **Complications:** **Empyema** and large non-responding **lung abscesses** require **drainage** (intercostal chest drain / drainage procedure) alongside antibiotics.

---

## Pathological Patterns & 4 Stages of Lobar Pneumonia

| Pattern | Anatomical Site | CXR / Histology | Classic Cause |
| :--- | :--- | :--- | :--- |
| **Lobar Pneumonia** | Diffuse **alveolar** filling of one whole lobe | Homogeneous white lobe | ***Streptococcus pneumoniae*** |
| **Bronchopneumonia** | Starts in **bronchioles** → spreads into adjacent alveoli | Patchy, bilateral, basal opacities | Elderly, hospitalised, *S. aureus*, *H. influenzae* |
| **Atypical / Interstitial** | **Interstitium / alveolar walls** (air spaces relatively open!) | Lymphocytes in thickened septa; minimal consolidation ("walking pneumonia") | ***Mycoplasma***, *Chlamydia*, **Viruses** |

### 4 Classical Stages of Lobar Pneumonia
1. **Congestion (0–24 h):** Vascular engorgement + protein-rich alveolar oedema (heavy, red, boggy).
2. **Red Hepatisation (Days 2–4):** Alveoli packed with **RBCs + neutrophils + fibrin** (firm, red, liver-like).
3. **Grey Hepatisation (Days 5–9):** RBCs break down, dense **fibrin + macrophages** (firm, grey).
4. **Resolution:** **Macrophages** digest exudate → alveoli reopen *(if uncleared → organisation & fibrosis!)*.

---

## Differentials

- **Acute viral bronchiolitis** (infants < 18 months — viral, supportive care!)
- [[Heart Failure (HFrEF, HFpEF & Acute Decompensation)]] — bilateral basal crackles & transudative effusion (afebrile)
- **Pulmonary Embolism** — pleuritic pain, dyspnoea, haemoptysis, tachycardia
- [[Lung Cancer, Mesothelioma & Solitary Pulmonary Nodule]] — non-resolving consolidation (always repeat CXR in smokers > 50!)

---

## Exam Traps & Ward Pearls

- **Clinical features do NOT reliably distinguish viral from bacterial pneumonia in children.**
- **Parapneumonic effusion ≠ Empyema:** Empyema specifically means **infected/purulent pleural fluid** (and **abscesses/empyemas need drainage!**).
- **Recurrent severe infection → Bronchiectasis:** Irreversible bronchial dilation causing mucus pooling → vicious cycle of chronic productive cough & infections.
- **Use the CURB-65 Calculator in the Ward Toolkit** to rapidly risk-stratify CAP!

---

## Clinical Vignettes & Self-Test

:::case Case 1: 72-year-old man with fever, confusion, RR 34 & lobar consolidation
**Vignette:** A 72-year-old man presents with 3 days of fever (39.0°C), rusty sputum, right-sided pleuritic chest pain, and new **confusion**. Observations: **RR 34/min**, **BP 86/54 mmHg**, HR 118 bpm, SpO₂ 88% on room air. Urea is 11.4 mmol/L. CXR shows dense right lower lobe consolidation.

**Questions:**
1. Calculate his **CURB-65** score and identify his pneumonia red flags.
2. What is the single most likely organism and pathological pattern?
3. If he develops a large pleural effusion 4 days later with low pleural glucose and pus on thoracentesis, what is the complication and key intervention?

<details>
<summary>Reveal Answer & Clinical Reasoning</summary>

1. **CURB-65 = 5/5** (**C**onfusion + **U**rea >7 + **R**R ≥30 + **B**P <90/60 + Age ≥**65**) — **Severe CAP** with sepsis/shock requiring urgent ICU/high-dependency admission, IV fluids, O₂, blood cultures, and immediate IV broad-spectrum antibiotics.
2. ***Streptococcus pneumoniae*** causing **lobar pneumonia**.
3. **Empyema** (purulent exudative pleural effusion) — requires **urgent pleural drainage (chest tube)** in addition to IV antibiotics.

</details>
:::
