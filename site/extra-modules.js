// Med-Wiki Clinical Extensions: OSCE Checklists (from Deakin CP notes) & High-Yield Pharmacology Traps
window.MED_WIKI_MODULES = {
  osceChecklists: [
    {
      id: "cv-history",
      title: "Cardiovascular History (Chest Pain & Dyspnoea)",
      system: "Cardiovascular",
      badge: "Deakin CP",
      summary: "Structured SOCRATES + CV red-flag screen (ACS, Dissection, HF, PAD) & risk factor profile.",
      sections: [
        {
          heading: "Opening & SOCRATES (Chest Pain)",
          items: [
            "Introduce yourself, confirm name/age/pronouns, gain consent, open-ended prompt",
            "Site & Onset: central/retrosternal vs sharp/pleuritic; sudden maximal-at-onset (dissection!)?",
            "Character & Radiation: heavy/crushing pressure to left arm/jaw (ACS) vs tearing to interscapular back (dissection)",
            "Associated symptoms: diaphoresis, nausea, dyspnoea, light-headedness, syncope",
            "Timing, Exacerbating & Relieving: exertional vs rest/crescendo (unstable angina!), relieved by rest/GTN?",
            "Severity (0–10) and progression over recent days/weeks"
          ]
        },
        {
          heading: "Cardiovascular System Screen",
          items: [
            "Exertional dyspnoea, Orthopnoea (number of pillows), Paroxysmal Nocturnal Dyspnoea (PND)",
            "Palpitations (fast, irregular, skipped beats) & Syncope / presyncope (aortic stenosis / arrhythmia)",
            "Bilateral ankle/leg swelling (oedema) & Intermittent claudication (calf pain walking, relieved by rest)",
            "Exclude respiratory mimics: cough, wheeze, sputum, pleuritic pain, DVT/PE risk factors"
          ]
        },
        {
          heading: "Risk Factors, Meds & ICE",
          items: [
            "PMx: Hypertension, dyslipidaemia, diabetes, prior MI/stroke/CKD",
            "Medications & Adherence (e.g. ACEi, statin, antiplatelets) + Allergies + OTC/NSAIDs",
            "Family history of premature CVD (heart attack, stroke, bypass, sudden death)",
            "Smoking (pack-years), alcohol, recreational drugs (cocaine/methamphetamine!), diet & activity",
            "ICE (Ideas, Concerns, Expectations) + Clear summary back to patient"
          ]
        }
      ]
    },
    {
      id: "renal-history",
      title: "Renal & Urological 6-Step Interview Screen",
      system: "Renal & Urological",
      badge: "Deakin CP",
      summary: "Reproducible 6-part framework: Passing Urine → Pain → Urine Appearance → Amount → Leakage → Systemic.",
      sections: [
        {
          heading: "1. How Are They PEEING? (LUTS — FUNWISE)",
          items: [
            "Storage: Frequency, Urgency, Nocturia, Incontinence (stress vs urge)",
            "Voiding: Hesitancy, Weak/poor stream, Intermittency, Straining, Terminal dribbling, Incomplete emptying",
            "Dysuria (burning on urination — cystitis vs urethritis)"
          ]
        },
        {
          heading: "2. Any PAIN? + 3. URINE Appearance + 4. AMOUNT",
          items: [
            "Pain (SOCRATES): Suprapubic (cystitis) vs Flank/CVA (pyelonephritis) vs Loin-to-groin colic (stone)",
            "Urine colour/smell: Visible haematuria (initial/throughout/terminal; painful vs painless!), frothy/bubbly (proteinuria!), dark/cola",
            "Amount: Oliguria/anuria (AKI/retention) vs polyuria; check last known baseline creatinine/eGFR!"
          ]
        },
        {
          heading: "5. Systemic, Nephrotoxins & Risk Factors",
          items: [
            "Infection/Sepsis: Fever, rigors, nausea/vomiting (infected obstruction = emergency!)",
            "Uraemia & Overload: Fatigue, brain fog, pruritus, anorexia, rapid weight gain, bilateral leg oedema",
            "Nephrotoxins & Meds: NSAIDs (ibuprofen/naproxen!), ACEi/ARBs, diuretics, gentamicin, PPIs, contrast",
            "Malignancy red flags (smoking, weight loss, painless haematuria) + Family history of dialysis/PKD"
          ]
        }
      ]
    },
    {
      id: "resp-history",
      title: "Respiratory History & Red-Flag Screen",
      system: "Respiratory",
      badge: "Deakin CP",
      summary: "Focused screen for Asthma/COPD, Pneumonia, PE, Lung Cancer, ILD, and OSA.",
      sections: [
        {
          heading: "Core Respiratory Symptoms",
          items: [
            "Dyspnoea: acute vs chronic, exercise tolerance (metres/stairs), orthopnoea/PND",
            "Cough: duration (>3 wks?), dry vs productive, diurnal/nocturnal pattern",
            "Sputum: volume, colour (mucoid, purulent green/yellow, rusty, pink frothy), Haemoptysis!",
            "Wheeze / chest tightness & triggers (cold air, exercise, allergens, workplace)",
            "Pleuritic chest pain (worse on inspiration/cough — pneumonia, PE, pneumothorax)"
          ]
        },
        {
          heading: "Red Flags, Exposures & Sleep",
          items: [
            "Malignancy red flags: weight loss, night sweats, persistent hoarseness, shoulder pain/Horner, facial swelling (SVCO)",
            "Smoking history (pack-years = packs/day × years) + Vaping/marijuana",
            "Occupational & environmental exposures: asbestos, silica/stone, coal dust, birds/mould, TB contacts",
            "OSA screen: loud snoring, witnessed apnoeas, unrefreshed sleep, daytime sleepiness (Epworth), driving safety"
          ]
        }
      ]
    },
    {
      id: "gi-history-exam",
      title: "GI History & Abdominal Examination Checklist",
      system: "GI & Hepatobiliary",
      badge: "Deakin CP",
      summary: "Upper/lower GI alarm screen + complete bedside abdominal examination sequence.",
      sections: [
        {
          heading: "Focused GI History & Alarm Features",
          items: [
            "Abdominal pain (SOCRATES): Epigastric (PUD/pancreatitis), RUQ (biliary), LLQ (diverticulitis), RIF (appendicitis/Crohn)",
            "Upper GI: Heartburn/regurgitation, Dysphagia (solids→liquids!), Odynophagia, Nausea/vomiting, Haematemesis",
            "Lower GI: Bowel habit change, Bristol stool form, Diarrhoea (blood/mucus/steatorrhoea), Melaena vs bright red PR bleed",
            "Hepatobiliary: Jaundice, dark urine, pale stools, pruritus, alcohol (standard drinks/week), viral Hep/tattoo/IDU risks",
            "Alarms: Unexplained weight loss, iron-deficiency anaemia, nocturnal symptoms, family history of CRC/IBD/Coeliac"
          ]
        },
        {
          heading: "Bedside Abdominal Examination",
          items: [
            "General inspection (end of bed): Jaundice, cachexia, pallor, abdominal distension, distress/writhing vs lying still",
            "Hands, Arms & Face: Clubbing, leuconychia, palmar erythema, Dupuytren, Asterixis (flap!), spider naevi, scleral icterus, angular stomatitis",
            "Inspect abdomen: Scars, distension, striae, caput medusae, visible peristalsis, hernial orifices",
            "Palpate (watch face!): Light then deep in all 9 regions — guarding, rebound/percussion tenderness, Murphy sign (RUQ)",
            "Organomegaly & Masses: Liver edge, Spleen (RIF → LUQ on inspiration), Kidneys (ballot), AAA (expansile pulsatile mass)",
            "Percuss & Auscultate: Shifting dullness (ascites), bladder dullness, bowel sounds & renal/aortic bruits; offer PR/hernias/genitalia"
          ]
        }
      ]
    }
  ],

  pharmacologyTraps: [
    {
      category: "Lethal Drug Combinations",
      title: "The Triple Whammy (ACEi/ARB + Diuretic + NSAID)",
      severity: "Critical",
      mechanism: "Diuretic depletes volume + NSAID constricts afferent arteriole + ACEi/ARB dilates efferent arteriole → glomerular filtration pressure collapses.",
      action: "Causes Acute Kidney Injury (AKI). Avoid NSAIDs in patients on ACEi/ARB + diuretic; check UEC urgently if exposed.",
      linkId: "hypertension",
      linkSys: "cardiovascular"
    },
    {
      category: "Lethal Drug Combinations",
      title: "ACE Inhibitor + Sacubitril/Valsartan (ARNI)",
      severity: "Critical",
      mechanism: "Dual inhibition of bradykinin breakdown causes massive bradykinin accumulation.",
      action: "Severe, potentially fatal angioedema. Mandatory 36-hour washout period when switching from ACEi to ARNI.",
      linkId: "chronic-heart-failure",
      linkSys: "cardiovascular"
    },
    {
      category: "Lethal Drug Combinations",
      title: "Beta-Blocker + Non-DHP CCB (Verapamil / Diltiazem)",
      severity: "Critical",
      mechanism: "Additive negative chronotropy, dromotropy, and inotropy at SA/AV nodes and myocardium.",
      action: "Risk of profound bradycardia, complete AV heart block, and acute decompensated heart failure.",
      linkId: "hypertension",
      linkSys: "cardiovascular"
    },
    {
      category: "Lethal Drug Combinations",
      title: "ACE Inhibitor + ARB Dual Blockade",
      severity: "High",
      mechanism: "Excessive RAAS suppression without extra clinical benefit.",
      action: "Markedly increases hyperkalaemia, hypotension, and AKI. Never combine routinely.",
      linkId: "chronic-kidney-disease",
      linkSys: "renal"
    },
    {
      category: "Emergency Prescribing Rules",
      title: "Anaphylaxis — IM Adrenaline FIRST (Never Antihistamines Alone)",
      severity: "Critical",
      mechanism: "α₁ reverses vasodilatory shock; β₂ reverses bronchospasm & stabilises mast cells.",
      action: "Give IM adrenaline (anterolateral thigh) immediately, lay patient flat, give O₂ + IV fluids, observe for 2–24h late phase.",
      linkId: "hypersensitivity-and-anaphylaxis",
      linkSys: "haem-immuno-id"
    },
    {
      category: "Emergency Prescribing Rules",
      title: "Hyperkalaemia — Calcium Gluconate Does NOT Lower K⁺!",
      severity: "Critical",
      mechanism: "IV Calcium Gluconate only stabilises the myocardial membrane threshold (buys time).",
      action: "Follow the 3-step ladder: 1) Protect (IV Ca gluconate) → 2) Shift (Insulin+Glucose / Salbutamol) → 3) Remove (Binders / Dialysis).",
      linkId: "acute-kidney-injury",
      linkSys: "renal"
    },
    {
      category: "Emergency Prescribing Rules",
      title: "NEVER Anticoagulate Chest Pain Before Excluding Aortic Dissection",
      severity: "Critical",
      mechanism: "Anticoagulants/thrombolysis in an intimal tear drive catastrophic fatal haemorrhage/tamponade.",
      action: "Check tearing back radiation, bilateral arm BPs/pulses, and CTA before anticoagulating/lysing suspected ACS.",
      linkId: "aortic-aneurysm-and-dissection",
      linkSys: "cardiovascular"
    },
    {
      category: "Emergency Prescribing Rules",
      title: "Pulmonary Vasodilators (Sildenafil) in Group 2 Left-Heart PH",
      severity: "Critical",
      mechanism: "Dilating pulmonary arterioles floods an already stiff/failing left ventricle with preload.",
      action: "Precipitates acute pulmonary oedema! Group 2 PH is treated by optimising the left heart, NOT pulmonary vasodilators.",
      linkId: "pulmonary-hypertension",
      linkSys: "respiratory"
    },
    {
      category: "Antimicrobial & Infection Traps",
      title: "Antibiotics in Suspected STEC/EHEC Bloody Diarrhoea",
      severity: "High",
      mechanism: "Certain antibiotics trigger Shiga toxin release from lysing bacteria.",
      action: "Increases risk of Haemolytic Uraemic Syndrome (HUS). Treat supportively with fluids!",
      linkId: "diarrhoea-malabsorption-and-coeliac",
      linkSys: "gi-liver"
    },
    {
      category: "Antimicrobial & Infection Traps",
      title: "Blood Cultures BEFORE Antibiotics (IE & Sepsis) + HBV Screen Before Chemo",
      severity: "High",
      mechanism: "Prior antibiotics cause false-negative cultures in IE; B-cell depletion (rituximab) reactivates latent Anti-HBc+ HBV.",
      action: "Always draw cultures first in stable IE/sepsis; screen HBsAg + Anti-HBc before potent immunosuppression.",
      linkId: "infective-endocarditis-and-rhd",
      linkSys: "cardiovascular"
    },
    {
      category: "Pregnancy & Organ-Specific Traps",
      title: "ACE Inhibitors & ARBs in Pregnancy (Teratogenic!)",
      severity: "Critical",
      mechanism: "Impairs fetal renal perfusion and nephrogenesis → fetal renal injury/oligohydramnios.",
      action: "Strictly contraindicated in pregnancy; switch to pregnancy-safe antihypertensives.",
      linkId: "hypertension",
      linkSys: "cardiovascular"
    },
    {
      category: "Pregnancy & Organ-Specific Traps",
      title: "Opioids / Benzodiazepines in OSA & Severe COPD + Paracetamol (NAPQI)",
      severity: "High",
      mechanism: "Opioids suppress brainstem ventilatory drive (hypercapnia); paracetamol overdose depletes glutathione → toxic NAPQI.",
      action: "Avoid sedatives in OSA/hypercapnic COPD; give N-acetylcysteine (NAC) urgently for paracetamol toxicity.",
      linkId: "abnormal-lfts-and-jaundice",
      linkSys: "gi-liver"
    }
  ]
};
