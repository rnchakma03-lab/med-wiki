---
id: acute-kidney-injury
title: Acute Kidney Injury (AKI)
system: Renal & Urological
systemSlug: renal
category: Diagnosis
acuity: Acute / Urgent
tier: 1
oneLiner: Abrupt decline in kidney excretory function over hours to days; often reversible if the cause is identified and corrected early.
snapshotClassic: Rising Cr (≥26.5 μmol/L in 48h) or oliguria (<0.5 mL/kg/h for ≥6h)
snapshotFirstLine: UEC (vs baseline!), VBG, 12-lead ECG, Urine dipstick & MSU, Renal US
snapshotGoldStandard: Serial creatinine trend + targeted workup (CK, GN screen, biopsy if intrinsic)
snapshotManagement: Stop nephrotoxins, treat cause, protect heart in ↑K⁺ (Ca gluconate), AEIOU dialysis
symptoms:
  - Oliguria / anuria
  - Peripheral oedema
  - Dyspnoea / pulmonary oedema
  - Fatigue & brain fog
  - Nausea & vomiting
  - Postural dizziness
redFlags:
  - Severe hyperkalaemia (especially with ECG changes — peaked T waves, widened QRS)
  - Refractory pulmonary oedema / severe fluid overload
  - Severe metabolic acidosis
  - Uraemic pericarditis or encephalopathy (urgent dialysis — AEIOU)
  - Fever + obstructed kidney (infected obstruction = urological emergency)
tags:
  - renal
  - aki
  - kdigo
  - hyperkalaemia
  - atn
  - ain
  - wards
sources:
  - Year 1 Sem 2 — RG Week 1: AKI Lecture 2026
  - Year 1 Sem 2 — CP Week 3: Renal Clinical Reasoning Cases
year: Year 1
---

## Overview & Diagnostic Criteria (KDIGO)

**AKI** is diagnosed if **any one** of the following KDIGO criteria is met:
- **Serum creatinine rise** ≥ **26.5 μmol/L** within 48 hours, **OR**
- **Serum creatinine rise** ≥ **1.5× baseline** within the prior 7 days, **OR**
- **Urine output** **< 0.5 mL/kg/h** for ≥ 6 hours.

> **Key Principle:** Always compare with a **previous baseline creatinine** first to distinguish AKI from [[Chronic Kidney Disease (CKD)]] (though **AKI on CKD** is common). Remember that **creatinine lags behind GFR**—early AKI can have a deceptively "normal" creatinine.

```flowchart
STEP: 1. Confirm Acute — Check prior baseline Cr & obtain urgent UEC, VBG, ECG, MSU & Renal US
BRANCH: Pre-renal (Hypoperfusion) → Bland urine, ↓ urine Na⁺; restore perfusion & stop NSAIDs/ACEi | Intrinsic (Renal Damage) → Blood/protein (GN), WBCs (AIN), muddy casts (ATN) | Post-renal (Obstruction) → Hydronephrosis on US; urgent catheter/stent
ALERT: Hyperkalaemia Ladder — 1) PROTECT: IV Ca Gluconate → 2) SHIFT: Insulin+Glucose / Salbutamol → 3) REMOVE: Binders / Dialysis (AEIOU)
```

---

## Chief Symptoms & Presentation

- **Pre-renal clues:** Vomiting, diarrhoea, bleeding, sepsis, poor oral intake, diuretics/NSAIDs/ACEi; dry mucous membranes, low JVP, tachycardia, postural hypotension. *(Note: heart failure and cirrhosis cause **oedema** despite low effective arterial perfusion!)*
- **Intrinsic clues:** New drug (PPI, NSAID, antibiotic) ± fever/rash (**AIN**); dark/cola urine, haematuria, frothy urine, hypertension (**GN**); crush injury/fall/prolonged lie + dark urine (**rhabdomyolysis**); post-angiography livedo reticularis (**atheroembolism**).
- **Post-renal clues:** Hesitancy, poor stream, reduced urine output, palpable bladder, flank pain, history of BPH/stones/pelvic malignancy.
- **Uraemic / Overload features:** Fatigue, brain fog, nausea/vomiting, peripheral oedema, dyspnoea/orthopnoea.

---

## Pathophysiology & Anatomical Framework

![Nephron Map: Pre-Renal (NSAIDs vs ACEi/ARB), Intrinsic Renal (ATN / Glomerular / Interstitial), Post-Renal Obstruction & Diuretic Sites](images/nephron-aki-diuretics.svg)

Think **PRE → IN → POST** (*Blood to kidney → Kidney itself → Urine out*):

| Category | Core Mechanism | Classic Causes |
| :--- | :--- | :--- |
| **Pre-renal** *(perfusion)* | ↓ Renal perfusion → ↓ GFR (tubules initially intact & conserve Na⁺/water) | True hypovolaemia (bleeding, GI loss, diuretics), ↓ effective circulating volume (HF, cirrhosis), sepsis, **NSAIDs** (constrict **afferent** arteriole), **ACEi/ARBs** (dilate **efferent** arteriole) |
| **Intrinsic** *(structural)* | Damage to **Vessels**, **Glomeruli**, **Tubules**, or **Interstitium** | **ATN** (ischaemic from prolonged pre-renal, or nephrotoxic: aminoglycosides, contrast, myoglobin/rhabdo, myeloma light chains), **AIN** (NSAIDs, PPIs, antibiotics), **GN**, vascular (HUS, vasculitis, atheroembolism) |
| **Post-renal** *(obstruction)* | Outflow blockage → ↑ back-pressure → **hydronephrosis** & ↓ GFR | BPH, prostate/bladder cancer, bilateral stones (or stone in solitary kidney), urethral stricture, clots, neurogenic bladder |

> **High-Yield Progression:** Prolonged **pre-renal** hypoperfusion → tubular ischaemia → epithelial sloughing & casts → **ischaemic ATN** (intrinsic AKI). Recovery then takes **days to weeks** rather than hours.

---

## Differentials

- [[Chronic Kidney Disease (CKD)]] — persistent impairment ≥ 3 months, anaemia, CKD-MBD, small kidneys on US *(exceptions: diabetes, PKD, myeloma)*
- **Pseudo-rise in creatinine** — **Trimethoprim** or **cimetidine** block tubular creatinine secretion without lowering true GFR
- **Isolated raised urea** — GI bleed (digested blood = protein meal), steroids, catabolic state
- [[Glomerular Disease (Nephrotic vs. Nephritic Syndromes)]] — active urinary sediment (dysmorphic RBCs, RBC casts, proteinuria)
- [[BPH, LUTS & Urinary Tract Obstruction]] — reversible post-renal cause

---

## Investigations & Labs

1. **Bloods:** **UEC** (trend against baseline!), **VBG/ABG** (acidosis & rapid K⁺), FBC, CRP, Ca²⁺/PO₄³⁻, **CK** (if rhabdomyolysis suspected), **Cystatin C** (when muscle mass skews creatinine).
2. **Urgent 12-lead ECG** — mandatory if hyperkalaemia is present.
3. **Urine (Localises the Compartment!):**
   - **Bland urine** + low urine Na⁺ + concentrated → **Pre-renal**
   - **Blood + protein (dysmorphic RBCs / RBC casts)** → **Glomerulonephritis**
   - **Pyuria (WBCs) ± mild protein** after new drug → **AIN**
   - **Tubular epithelial / muddy brown casts** → **ATN**
4. **Renal Tract Ultrasound** — rule out **hydronephrosis** (reversible obstruction) and assess kidney size/chronicity.

---

## Management & Treatment

**Core Principle:** *Find and reverse the cause + stop further insults + treat life-threatening complications.*

### 1. Stop Further Insults
- Hold nephrotoxins and haemodynamic offenders (**NSAIDs, ACEi/ARBs, aminoglycosides, contrast** where possible) and renally adjust drug doses.

### 2. Treat the Underlying Cause
- **Pre-renal (hypovolaemic):** Restore perfusion (IV fluids, blood products, treat sepsis). *Do NOT blindly give fluids to volume-overloaded heart failure patients!*
- **Rhabdomyolysis:** Aggressive IV fluids targeting urine output **≥ 100 mL/h** to flush myoglobin.
- **AIN:** **Stop the offending drug** (PPI, NSAID, antibiotic); consider steroids if severe.
- **Post-renal:** Urgent decompression (urinary catheter for BOO; stent or nephrostomy for upper-tract obstruction). Watch for **post-obstructive diuresis**.

### 3. Emergency Hyperkalaemia (3 Goals)
1. **Protect the heart:** **IV Calcium Gluconate** — stabilises myocardial membrane *(does **NOT** lower serum K⁺—buys time)*.
2. **Shift K⁺ into cells:** **IV Insulin + Glucose** and/or nebulised **Salbutamol**.
3. **Remove K⁺ from body:** Potassium binders, diuretics (if producing urine), or **Dialysis**.

### 4. Urgent Dialysis Indications (**AEIOU**)
- **A**cidosis (severe refractory metabolic acidosis)
- **E**lectrolytes (refractory hyperkalaemia)
- **I**ngestions (dialysable toxins)
- **O**verload (refractory pulmonary oedema)
- **U**raemia (especially **uraemic pericarditis** or encephalopathy)

---

## Exam Traps & Ward Pearls

- **Oedema ≠ adequate renal perfusion:** Heart failure and cirrhosis patients can be swollen yet have pre-renal AKI.
- **NSAIDs = Afferent constriction**; **ACEi/ARBs = Efferent dilation**.
- **Calcium gluconate does NOT lower K⁺**—it only stabilises the cardiac membrane.
- **AIN classic triad (fever + rash + eosinophilia)** is frequently incomplete or absent.
- **Dialysis is driven by clinical consequences (AEIOU)**, not an arbitrary creatinine cutoff.

---

## Clinical Vignettes & Self-Test

:::case Case 1: 40-year-old man with oliguria, leg swelling & Nurofen use (CP Case)
**Vignette:** A 40-year-old Indigenous man presents with 2 days of markedly reduced urine output (dark, bubbly urine), 8 kg weight gain over 1 week with bilateral leg oedema up to the hips, and 3–4 days of fatigue and brain fog. Two weeks ago he injured his hamstring playing basketball and has been taking **Nurofen (ibuprofen) 400 mg four times daily** since. His mother and brother are both on dialysis.

**Questions:**
1. What is the most likely mechanism of his acute deterioration?
2. Why is his family history clinically critical here?
3. What are your immediate first-line investigations and management steps?

<details>
<summary>Reveal Answer & Clinical Reasoning</summary>

1. **NSAID-induced AKI (likely AKI on undiagnosed CKD).** High-dose ibuprofen inhibits renal prostaglandins → **afferent arteriolar constriction** → ↓ glomerular perfusion/GFR (and can also trigger AIN). Bubbly urine + severe oedema also warrants checking for significant proteinuria/glomerular disease.
2. Strong family history of dialysis + Aboriginal and Torres Strait Islander background places him at markedly elevated baseline risk of underlying **CKD** (so baseline renal reserve may already be reduced).
3. **Investigations:** Urgent UEC (compare to prior baseline), VBG, ECG (hyperkalaemia), urine dipstick/MSU/ACR (protein & dysmorphic RBCs), renal ultrasound. **Management:** Immediately **stop NSAIDs**, assess volume status carefully (he is fluid overloaded—do NOT give reflex IV fluids), treat any hyperkalaemia/overload urgently, and arrange nephrology workup.

</details>
:::

:::case Case 2: Rising creatinine 8 weeks after starting a PPI (Lecture Case)
**Vignette:** A patient has a serum creatinine of **450 μmol/L** (baseline 75 μmol/L eight weeks ago). They recently started a **proton-pump inhibitor (PPI)**. Urinalysis shows **pyuria with no haematuria**, and renal ultrasound shows **normal-sized kidneys** with no hydronephrosis.

**Questions:**
1. Is this AKI or CKD, and how do you know?
2. Which renal compartment is affected and what is the most likely diagnosis?
3. What is the single most important management step?

<details>
<summary>Reveal Answer & Clinical Reasoning</summary>

1. **AKI** — proven by the recent normal baseline creatinine (75 μmol/L 8 weeks ago) and normal-sized kidneys.
2. **Interstitium → Acute Interstitial Nephritis (AIN)** induced by the PPI. Pyuria without significant haematuria points away from glomerulonephritis and toward interstitial inflammation (even without fever/rash/eosinophilia).
3. **Stop the offending PPI** immediately and monitor renal recovery (consider steroids if severe or failing to improve).

</details>
:::
