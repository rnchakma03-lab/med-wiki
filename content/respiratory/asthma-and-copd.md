---
id: asthma-and-copd
title: Asthma & COPD (Obstructive Airway Disease)
system: Respiratory
systemSlug: respiratory
category: Diagnosis
acuity: Chronic / Acute Exacerbation
tier: 1
oneLiner: Expiratory airflow limitation (↓ FEV₁/FVC); asthma is variable, reversible eosinophilic airway inflammation, while COPD is persistent, progressive neutrophilic inflammation & emphysematous loss of radial traction.
snapshotClassic: Asthma = episodic wheeze/cough/dyspnoea + reversibility; COPD = smoker, progressive exertional dyspnoea, chronic cough/sputum, hyperinflation
snapshotFirstLine: Spirometry (pre- & post-bronchodilator FEV₁/FVC) + CXR (hyperinflation/exclude other) + SpO₂ / ABG if acute
snapshotGoldStandard: Obstructive spirometry (FEV₁/FVC < 0.70); Asthma reversibility = ↑ FEV₁ > 12% AND > 200 mL
snapshotManagement: Asthma = ICS-based preventer + SABA/AIR; COPD = Smoking cessation (#1!) + LAMA/LABA + pulmonary rehab; Acute = O₂ (target 88–92% in COPD) + bronchodilators + steroids
symptoms:
  - Expiratory wheeze
  - Dyspnoea on exertion
  - Chronic productive cough (chronic bronchitis)
  - Chest tightness
  - Tachypnoea & accessory muscle use (acute)
redFlags:
  - Silent chest, inability to speak in sentences, exhaustion, cyanosis, or ↓ GCS (LIFE-THREATENING ASTHMA — immediate ICU/resus!)
  - Rising PaCO₂ or normal PaCO₂ in an exhausted asthmatic (impending respiratory arrest!)
  - Type 2 respiratory failure (hypercapnia + respiratory acidosis) in COPD exacerbation → NIV (BiPAP) + target SpO₂ 88–92%!
  - Young patient (<45) with basal-predominant emphysema or liver disease → test for Alpha-1 Antitrypsin Deficiency!
tags:
  - respiratory
  - asthma
  - copd
  - emphysema
  - spirometry
  - wards
sources:
  - Year 1 Sem 2 — CR Week 7: Airway Disease & Pathophysiology of Airflow Obstruction
  - Year 1 Sem 2 — CR Week 8: Pharmacology of the Airway
year: Year 1
---

## Overview & Spirometry Algorithm

**Obstructive airway disease** impairs **expiratory airflow** (`Flow = ΔP ÷ R`, where laminar `R ∝ 1/r⁴`).
- **Asthma:** Variable, largely **reversible** airway obstruction (typically **eosinophilic / Type-2** inflammation). Remember: **Control ≠ Severity** (severe asthma on biologics can be well-controlled!).
- **COPD:** **Persistent, progressive** airflow limitation combining **emphysema** (pathological destruction of alveoli distal to terminal bronchiole) and **chronic bronchitis** (clinical: productive cough ≥ 3 months/yr for ≥ 2 consecutive years) — typically **neutrophilic**.

```flowchart
STEP: 1. Suspected Obstructive Airway Disease — Pre- & Post-Bronchodilator Spirometry (FEV₁ / FVC Ratio)
BRANCH: FEV₁/FVC < 0.70 + Reversibility (↑ FEV₁ > 12% AND > 200 mL) → Favours Asthma (ICS-based therapy + check comorbidities like VCD/GORD/OSA) | Persistent Post-BD FEV₁/FVC < 0.70 + Smoking / Biomass Exposure → COPD (Smoking cessation #1 + LAMA/LABA + pulmonary rehab + BODE assessment)
ALERT: Acute Severe Exacerbation — Silent chest / Exhaustion / Hypoxia / Hypercapnia → Controlled O₂ (88–92% in COPD), Nebulised Bronchodilators, Systemic Steroids & Early NIV/ICU!
```

---

## Investigations & Labs

![Spirometry Flow–Volume Loops: Normal vs Obstructive ("Scooped-Out" Concave Curve) vs Restrictive ("Witch's Hat" Reduced Volume)](images/spirometry-obstructive-vs-restrictive.svg)

1. **Spirometry (Gold Standard):**
   - **Obstructive hallmark:** **↓ FEV₁/FVC (< 0.70)** *(note: ratio declines naturally with age)*.
   - **Severity:** Graded by **FEV₁ % predicted**.
   - **Bronchodilator reversibility:** **↑ FEV₁ > 12% AND > 200 mL** strongly supports **asthma**.
   - *Limitation:* Standard spirometry **cannot measure Residual Volume (RV)** (requires plethysmography — RV can exceed 60% of TLC in severe COPD!).
2. **Chest X-Ray / HRCT:** Flattened diaphragms & hyperinflation in emphysema; excludes [[Pneumonia]], pneumothorax, [[Lung Cancer, Mesothelioma & Solitary Pulmonary Nodule]], or [[Heart Failure (HFrEF, HFpEF & Acute Decompensation)]].
3. **ABG / VBG (Acute Exacerbations):** Detects **Type 1** (hypoxaemic) vs. **Type 2** (hypercapnic, ↑ PaCO₂) respiratory failure.
4. **Special Tests:** **Alpha-1 antitrypsin level** (young COPD, minimal smoking, basal emphysema, family/liver history); FBC (eosinophils vs. polycythaemia).

---

## Management & Treatment

- **COPD #1 Intervention:** **Smoking cessation** — cannot rebuild destroyed alveoli, but dramatically slows the accelerated FEV₁ decline (*Fletcher–Peto curve*).
- **Chronic Pharmacotherapy:**
  - **Asthma:** Anti-inflammatory **ICS** foundation + bronchodilator (LABA/SABA); assess triggers & comorbidities (**allergic rhinitis, GORD, obesity, OSA, vocal cord dysfunction**).
  - **COPD:** **LAMA / LABA** bronchodilators (± ICS if frequent exacerbations / eosinophilic trait), **pulmonary rehabilitation** (breaks the dyspnoea → deconditioning cycle!), vaccinations (influenza, pneumococcal).
- **Acute Exacerbation:** Controlled **O₂** (target **88–92%** in COPD to avoid worsening hypercapnia), frequent **SABA + SAMA** bronchodilators, **systemic corticosteroids**, antibiotics if purulent sputum/infection in COPD, **NIV** for hypercapnic acidosis.

---

## Pathophysiology (High-Yield Mechanics!)

- **Why Emphysema Causes Expiratory Collapse:** Alveolar wall destruction causes loss of **radial traction** (alveolar tethers holding small airways open) + loss of **elastic recoil** → the **equal pressure point** shifts distally into non-cartilaginous small airways → premature airway closure → **gas trapping** (↑ RV, ↑ FRC, ↑ TLC) → **flattened diaphragm** (mechanical disadvantage).
- **Dynamic Hyperinflation:** During exercise, ↑ RR shortens expiratory time → next breath starts before previous breath empties → end-expiratory volume climbs toward TLC → enormous work of breathing & severe dyspnoea *even when resting SpO₂ is normal!*
- **BODE Index (COPD Prognosis):** **B**MI · **O**bstruction (FEV₁) · **D**yspnoea · **E**xercise capacity (FEV₁ alone doesn't tell the full story!).

---

## Differentials

- **Vocal cord dysfunction** — mimics refractory asthma (and can *coexist* with asthma!)
- **Localised central airway obstruction** — tracheal tumour, foreign body, retrosternal goitre
- [[Heart Failure (HFrEF, HFpEF & Acute Decompensation)]] — "cardiac asthma" (wheeze + orthopnoea/oedema)
- **Bronchiectasis** / TB / [[Lung Cancer, Mesothelioma & Solitary Pulmonary Nodule]] — chronic productive cough

---

## Exam Traps & Ward Pearls

- **Small airways (< 2 mm) contribute < 20% of normal resistance** because they are arranged in **parallel** (huge total cross-sectional area)—but become the major site of obstruction in disease.
- **Standard spirometry cannot measure Residual Volume (RV).**
- **Poorly responding "asthma" → check Vocal Cord Dysfunction, GORD, adherence, and inhaler technique** before endlessly escalating doses.
- **Basal-predominant emphysema in a young patient → Alpha-1 Antitrypsin Deficiency** (typical smoking emphysema is **upper-lobe / centrilobular**).

---

## Clinical Vignettes & Self-Test

:::case Case 1: 62-year-old smoker with severe exertional dyspnoea despite normal resting SpO₂
**Vignette:** A 62-year-old man (40 pack-year smoker) reports progressive shortness of breath on walking 100 metres, even though his resting SpO₂ is 95%. Spirometry shows **FEV₁ 1.4 L, FVC 2.8 L (ratio 0.50)** with only 4% improvement post-salbutamol. CXR shows hyperinflated lung fields and **flattened diaphragms**.

**Questions:**
1. Interpret the spirometry and distinguish COPD from asthma here.
2. Explain the mechanical reason (**dynamic hyperinflation**) he becomes severely breathless on exertion despite a normal resting SpO₂.
3. What single intervention has the greatest impact on slowing his future FEV₁ decline?

<details>
<summary>Reveal Answer & Clinical Reasoning</summary>

1. **Obstructive pattern (FEV₁/FVC = 0.50 < 0.70)** with **minimal bronchodilator reversibility** (< 12% and < 200 mL) + smoking history + hyperinflation → **COPD (emphysema-predominant)**.
2. During exertion, his respiratory rate rises, leaving insufficient time for obstructed airways to empty → progressive air trapping pushes tidal breathing close to TLC against a stiff chest wall and **flattened diaphragm**, massively increasing work of breathing.
3. **Smoking cessation** (dramatically flattens the accelerated rate of FEV₁ loss, alongside LAMA/LABA bronchodilators and pulmonary rehabilitation).

</details>
:::
