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
  ],

  triadsAndMnemonics: [
    // ---- CARDIOVASCULAR ----
    {
      id: "as-sad-triad",
      name: "Aortic Stenosis — SAD Triad",
      type: "Triad",
      system: "Cardiovascular",
      systemSlug: "cardiovascular",
      mnemonic: "S · A · D",
      disease: "Severe Aortic Stenosis",
      items: ["Syncope (exertional)", "Angina (↑ LV O₂ demand)", "Dyspnoea (HF — worst prognosis!)"],
      pearl: "Once symptoms start, median survival without valve replacement is 2–5 years (worst with dyspnoea/HF). Crescendo-decrescendo ejection systolic murmur radiating to carotids.",
      linkId: "valvular-heart-disease",
      linkSys: "cardiovascular"
    },
    {
      id: "becks-triad",
      name: "Beck's Triad",
      type: "Triad",
      system: "Cardiovascular",
      systemSlug: "cardiovascular",
      mnemonic: "3 D's: Decreased BP · Distended Neck Veins · Distant Heart Sounds",
      disease: "Cardiac Tamponade",
      items: ["Hypotension (↓ BP)", "Raised JVP (distended neck veins)", "Muffled / distant heart sounds"],
      pearl: "Plus pulsus paradoxus (>10 mmHg inspiratory SBP drop) and electrical alternans on ECG. Urgent pericardiocentesis!",
      linkId: "myocardial-infarction-and-cardiomyopathy",
      linkSys: "cardiovascular"
    },
    {
      id: "ie-from-jane",
      name: "Infective Endocarditis — FROM JANE",
      type: "Mnemonic",
      system: "Cardiovascular",
      systemSlug: "cardiovascular",
      mnemonic: "F · R · O · M  J · A · N · E",
      disease: "Infective Endocarditis",
      items: [
        "Fever + New/changing Murmur (most common!)",
        "Roth spots (retinal) · Osler nodes (Ouch! painful finger pads)",
        "Janeway lesions (painless palms/soles) · Anaemia",
        "Nail-bed splinter haemorrhages · Emboli (septic)"
      ],
      pearl: "Memory hook: Osler = Ouch (painful, immune complex); Janeway = painless (septic microemboli). Always take 3 sets of blood cultures BEFORE antibiotics!",
      linkId: "infective-endocarditis-and-rhd",
      linkSys: "cardiovascular"
    },
    {
      id: "rhd-jones",
      name: "Acute Rheumatic Fever — JONES",
      type: "Mnemonic",
      system: "Cardiovascular",
      systemSlug: "cardiovascular",
      mnemonic: "J · O · N · E · S",
      disease: "Acute Rheumatic Fever / RHD",
      items: [
        "Joints (migratory polyarthritis)",
        "♥ (Carditis — pancarditis, mitral regurgitation)",
        "Nodules (subcutaneous)",
        "Erythema marginatum · Sydenham chorea"
      ],
      pearl: "2–4 weeks post Group A Strep pharyngitis. Penicillin prophylaxis prevents progression to chronic Rheumatic Heart Disease (mitral stenosis).",
      linkId: "infective-endocarditis-and-rhd",
      linkSys: "cardiovascular"
    },
    {
      id: "hf-cxr-abcde",
      name: "Pulmonary Oedema CXR — ABCDE",
      type: "Mnemonic",
      system: "Cardiovascular",
      systemSlug: "cardiovascular",
      mnemonic: "A · B · C · D · E",
      disease: "Acute Decompensated Heart Failure",
      items: [
        "Alveolar oedema ('bat-wing' perihilar shadowing)",
        "Kerley B lines (interstitial oedema at lung bases)",
        "Cardiomegaly (CTR > 50%)",
        "Dilated upper lobe vessels (cephalisation) · Effusions (pleural)"
      ],
      pearl: "Pair with bedside Left HF triad: Orthopnoea + PND + Bibasal fine crackles (S3 gallop).",
      linkId: "chronic-heart-failure",
      linkSys: "cardiovascular"
    },
    {
      id: "ruptured-aaa-triad",
      name: "Ruptured AAA Classic Triad",
      type: "Triad",
      system: "Cardiovascular",
      systemSlug: "cardiovascular",
      mnemonic: "Pain · Pulsatile Mass · Shock",
      disease: "Ruptured Abdominal Aortic Aneurysm",
      items: ["Sudden severe abdominal/flank/back pain", "Hypotension / haemorrhagic shock", "Pulsatile, expansile abdominal mass"],
      pearl: "Classic triad is present in <50% of patients — any smoker >60 with sudden back/flank pain + hypotension = AAA until proven otherwise!",
      linkId: "aortic-aneurysm-and-dissection",
      linkSys: "cardiovascular"
    },
    {
      id: "dissection-triad",
      name: "Aortic Dissection Red-Flag Triad",
      type: "Triad",
      system: "Cardiovascular",
      systemSlug: "cardiovascular",
      mnemonic: "Tearing Pain · Pulse Deficit · Widened Mediastinum",
      disease: "Acute Aortic Dissection",
      items: ["Abrupt maximal 'tearing/ripping' chest pain to interscapular back", "BP differential >20 mmHg between arms or pulse deficit", "Widened mediastinum on CXR (confirm with CT aortogram)"],
      pearl: "NEVER give thrombolysis or anticoagulation! Type A (ascending) = emergency surgery; Type B (descending) = IV beta-blocker first (esmolol/labetalol).",
      linkId: "aortic-aneurysm-and-dissection",
      linkSys: "cardiovascular"
    },
    {
      id: "gca-triad",
      name: "Giant Cell (Temporal) Arteritis Clues",
      type: "Triad",
      system: "Cardiovascular",
      systemSlug: "cardiovascular",
      mnemonic: "Age > 50 · Temporal Headache + Jaw Claudication · Vision Loss",
      disease: "Giant Cell Arteritis (GCA)",
      items: ["New unilateral temporal headache / scalp tenderness (combing hair)", "Jaw claudication (pain chewing — most specific!)", "Sudden visual loss / amaurosis fugax (↑↑ ESR/CRP)"],
      pearl: "Start high-dose corticosteroids IMMEDIATELY — never delay steroids waiting for temporal artery biopsy!",
      linkId: "vasculitis",
      linkSys: "cardiovascular"
    },

    // ---- RENAL & UROLOGICAL ----
    {
      id: "aki-aeiou",
      name: "Urgent Dialysis Indications — AEIOU",
      type: "Mnemonic",
      system: "Renal & Urological",
      systemSlug: "renal",
      mnemonic: "A · E · I · O · U",
      disease: "Severe Acute Kidney Injury (AKI)",
      items: [
        "Acidosis (refractory metabolic pH < 7.1)",
        "Electrolytes (refractory hyperkalaemia K⁺ > 6.5 / ECG changes)",
        "Intoxications (lithium, methanol, ethylene glycol, salicylates)",
        "Overload (diuretic-refractory pulmonary oedema) · Uraemia (pericarditis / encephalopathy)"
      ],
      pearl: "Also remember the 'Triple Whammy' AKI drug trap: NSAID + ACEi/ARB + Diuretic!",
      linkId: "acute-kidney-injury",
      linkSys: "renal"
    },
    {
      id: "rcc-triad",
      name: "Renal Cell Carcinoma Classic Triad",
      type: "Triad",
      system: "Renal & Urological",
      systemSlug: "renal",
      mnemonic: "Haematuria · Flank Pain · Palpable Mass",
      disease: "Renal Cell Carcinoma (RCC)",
      items: ["Painless visible haematuria", "Flank / loin pain", "Palpable abdominal/flank mass"],
      pearl: "Only ~10% have all three (late disease!). Also remember left-sided varicocele (left renal vein thrombus) and paraneoplastic ↑Ca²⁺ / ↑EPO.",
      linkId: "haematuria-approach",
      linkSys: "renal"
    },
    {
      id: "nephritic-vs-nephrotic",
      name: "Nephritic (PHARAOH) vs Nephrotic (4 Ps/H)",
      type: "Mnemonic",
      system: "Renal & Urological",
      systemSlug: "renal",
      mnemonic: "Nephritic = Blood + BP↑  |  Nephrotic = Frothy Protein + Oedema",
      disease: "Glomerular Disease (Nephritic vs Nephrotic)",
      items: [
        "Nephritic: Proteinuria (<3.5g), Haematuria (cola urine / RBC casts), Azotaemia (↑Cr), Red cell casts, Oliguria, Hypertension",
        "Nephrotic: Proteinuria >3.5 g/day (frothy urine), Hypoalbuminaemia, Severe Oedema (periorbital/anasarca), Hyperlipidaemia + Thrombosis risk"
      ],
      pearl: "Quick ward memory trick: NephriTic = inflammaTion (RBC casts, HTN); NephroTic = proTein leak (frothy urine, hypercoagulable).",
      linkId: "glomerular-disease",
      linkSys: "renal"
    },
    {
      id: "pyelonephritis-triad",
      name: "Acute Pyelonephritis Classic Triad",
      type: "Triad",
      system: "Renal & Urological",
      systemSlug: "renal",
      mnemonic: "Fever · Flank Pain · Dysuria/Vomiting",
      disease: "Acute Pyelonephritis",
      items: ["High fever & rigors", "Unilateral flank / costovertebral angle (CVA) tenderness", "Nausea/vomiting ± lower UTI symptoms (dysuria/frequency)"],
      pearl: "Red flag: Pyelonephritis + obstructing kidney stone = infected obstructed kidney → urgent decompression (stent/nephrostomy)!",
      linkId: "urinary-tract-infection",
      linkSys: "renal"
    },
    {
      id: "hagma-mudpiles",
      name: "High Anion Gap Metabolic Acidosis — GOLDMARK / MUDPILES",
      type: "Mnemonic",
      system: "Renal & Urological",
      systemSlug: "renal",
      mnemonic: "L · T · K · R (Lactate · Toxins · Ketones · Renal)",
      disease: "High Anion Gap Metabolic Acidosis (HAGMA)",
      items: [
        "Lactate (sepsis, shock, bowel ischaemia)",
        "Ketones (DKA, alcoholic / starvation ketoacidosis)",
        "Renal failure (uraemia — retained organic acids)",
        "Toxins (Methanol, Ethylene glycol, Salicylates, Paracetamol/5-oxoproline)"
      ],
      pearl: "Normal Anion Gap (NAGMA) = USED CRAP (Ureteral diversion, Saline excess, Endocrine/Addison, Diarrhoea [most common!], Carbonic anhydrase inhibitor, Renal Tubular Acidosis).",
      linkId: "acid-base-disorders",
      linkSys: "renal"
    },
    {
      id: "bph-funwise",
      name: "LUTS Symptoms — Storage (FUN) vs Voiding (WISE)",
      type: "Mnemonic",
      system: "Renal & Urological",
      systemSlug: "renal",
      mnemonic: "Storage: F·U·N  |  Voiding: W·I·S·E (+ Hesitancy)",
      disease: "Benign Prostatic Hyperplasia (BPH)",
      items: [
        "Storage (irritative): Frequency, Urgency, Nocturia",
        "Voiding (obstructive): Weak stream, Intermittency, Straining, incomplete Emptying + Hesitancy / terminal dribbling"
      ],
      pearl: "DRE: smooth, symmetrically enlarged prostate with preserved median sulcus (hard/nodular/asymmetric → suspect Prostate Cancer!).",
      linkId: "bph-and-urinary-obstruction",
      linkSys: "renal"
    },

    // ---- RESPIRATORY ----
    {
      id: "virchows-triad",
      name: "Virchow's Triad (VTE / PE)",
      type: "Triad",
      system: "Respiratory",
      systemSlug: "respiratory",
      mnemonic: "Stasis · Endothelial Injury · Hypercoagulability",
      disease: "DVT & Pulmonary Embolism (PE)",
      items: ["Venous stasis (immobility, long flight, post-op, HF)", "Endothelial injury (trauma, surgery, central lines)", "Hypercoagulability (malignancy, pregnancy, OCP, Factor V Leiden)"],
      pearl: "Classic PE triad on wards: Sudden dyspnoea + Pleuritic chest pain + Tachycardia/hypoxia with a CLEAR chest!",
      linkId: "pe-ards-bronchiectasis-and-pneumothorax",
      linkSys: "respiratory"
    },
    {
      id: "tension-ptx-triad",
      name: "Tension Pneumothorax Emergency Triad",
      type: "Triad",
      system: "Respiratory",
      systemSlug: "respiratory",
      mnemonic: "Absent Breath Sounds · Hypotension/↑JVP · Tracheal Deviation",
      disease: "Tension Pneumothorax",
      items: ["Unilateral absent breath sounds + hyperresonance", "Obstructive shock (hypotension, tachycardia, distended neck veins)", "Tracheal deviation AWAY from affected side (late sign!)"],
      pearl: "CLINICAL DIAGNOSIS — NEVER wait for a CXR! Immediate needle decompression → intercostal chest drain.",
      linkId: "pe-ards-bronchiectasis-and-pneumothorax",
      linkSys: "respiratory"
    },
    {
      id: "pneumonia-curb65",
      name: "Pneumonia Severity — CURB-65",
      type: "Mnemonic",
      system: "Respiratory",
      systemSlug: "respiratory",
      mnemonic: "C · U · R · B · 65",
      disease: "Community-Acquired Pneumonia (CAP)",
      items: [
        "Confusion (new onset)",
        "Urea > 7 mmol/L",
        "Respiratory rate ≥ 30 /min",
        "Blood pressure < 90 systolic or ≤ 60 diastolic · Age ≥ 65"
      ],
      pearl: "0–1 = outpatient oral; 2 = consider hospital; ≥3 = severe CAP (IV antibiotics, consider ICU). In Australia, also check CORB / SMART-COP.",
      linkId: "pneumonia",
      linkSys: "respiratory"
    },
    {
      id: "horner-pancoast",
      name: "Horner's Syndrome Triad (Pancoast Tumour)",
      type: "Triad",
      system: "Respiratory",
      systemSlug: "respiratory",
      mnemonic: "P · A · M (Ptosis · Anhidrosis · Miosis)",
      disease: "Apical (Pancoast) Lung Cancer",
      items: ["Ptosis (drooping upper eyelid)", "Miosis (constricted pupil)", "Anhidrosis (loss of facial sweating on same side)"],
      pearl: "Apical lung tumour invading the sympathetic chain + brachial plexus (shoulder/ulnar arm pain in a smoker = order CXR/CT!).",
      linkId: "lung-cancer-and-mesothelioma",
      linkSys: "respiratory"
    },
    {
      id: "osa-stopbang",
      name: "Obstructive Sleep Apnoea — STOP-BANG",
      type: "Mnemonic",
      system: "Respiratory",
      systemSlug: "respiratory",
      mnemonic: "S·T·O·P – B·A·N·G",
      disease: "Obstructive Sleep Apnoea (OSA)",
      items: [
        "Snoring (loud) · Tired (daytime sleepiness) · Observed apnoeas · Pressure (HTN)",
        "BMI > 35 · Age > 50 · Neck circumference > 40 cm · Gender (male)"
      ],
      pearl: "Gold standard test: Polysomnography (sleep study). Always assess driving safety (Austroads) and treat with CPAP + weight loss!",
      linkId: "obstructive-sleep-apnoea",
      linkSys: "respiratory"
    },

    // ---- GI & HEPATOBILIARY ----
    {
      id: "charcot-reynolds",
      name: "Charcot's Triad & Reynolds' Pentad",
      type: "Triad",
      system: "GI & Hepatobiliary",
      systemSlug: "gi-liver",
      mnemonic: "Charcot (3): Fever + RUQ Pain + Jaundice  |  Reynolds (5): + Shock + Confusion",
      disease: "Acute Ascending Cholangitis",
      items: [
        "Fever / rigors",
        "Right Upper Quadrant (RUQ) pain",
        "Jaundice",
        "Reynolds' Pentad adds: Hypotension (septic shock) + Altered mental state"
      ],
      pearl: "Medical emergency! Start IV broad-spectrum antibiotics + IV fluids immediately and arrange urgent ERCP biliary decompression.",
      linkId: "gallstones-biliary-and-liver-masses",
      linkSys: "gi-liver"
    },
    {
      id: "pancreatitis-igetsmashed",
      name: "Acute Pancreatitis Causes — I GET SMASHED",
      type: "Mnemonic",
      system: "GI & Hepatobiliary",
      systemSlug: "gi-liver",
      mnemonic: "I · G · E · T  S · M · A · S · H · E · D",
      disease: "Acute Pancreatitis",
      items: [
        "Idiopathic · Gallstones (#1!) · Ethanol (#2!) · Trauma",
        "Steroids · Mumps · Autoimmune · Scorpion sting",
        "Hypercalcaemia / Hypertriglyceridaemia (>10 mmol/L) · ERCP · Drugs (azathioprine, valproate, thiazides)"
      ],
      pearl: "Diagnosis needs 2 of 3: Classic epigastric pain radiating to back (better leaning forward) + Lipase ≥ 3× ULN + Imaging. Grey-Turner (flank) & Cullen (umbilical) bruising = haemorrhagic!",
      linkId: "pancreatitis-pancreatic-cancer-and-ischaemia",
      linkSys: "gi-liver"
    },
    {
      id: "gallstones-5fs",
      name: "Cholesterol Gallstones — 5 F's",
      type: "Mnemonic",
      system: "GI & Hepatobiliary",
      systemSlug: "gi-liver",
      mnemonic: "Fat · Female · Forty · Fertile · Fair/Family Hx",
      disease: "Gallstones & Acute Cholecystitis",
      items: [
        "Biliary colic: post-prandial RUQ pain (<6h), NO fever, normal WBC",
        "Acute cholecystitis: RUQ pain (>6h), FEVER, ↑WBC, positive Murphy's sign",
        "Choledocholithiasis: RUQ pain + JAUNDICE + ↑ALP/GGT (no fever unless cholangitis!)"
      ],
      pearl: "First-line imaging for ALL biliary pain = RUQ Ultrasound!",
      linkId: "gallstones-biliary-and-liver-masses",
      linkSys: "gi-liver"
    },
    {
      id: "pud-gastric-vs-duodenal",
      name: "Peptic Ulcer Meal Trick (Gastric vs Duodenal)",
      type: "Mnemonic",
      system: "GI & Hepatobiliary",
      systemSlug: "gi-liver",
      mnemonic: "Gastric = Pain WORSE with food (weight loss)  |  Duodenal = Pain BETTER with food (weight gain)",
      disease: "Peptic Ulcer Disease (PUD)",
      items: [
        "Gastric ulcer: Eating triggers acid directly on ulcer → pain soon after meals → patient avoids food → weight loss",
        "Duodenal ulcer: Food closes pylorus + buffers acid → pain relieved by meals, returns 2–3 hrs later / wakes at night"
      ],
      pearl: "Top 2 causes: H. pylori & NSAIDs. Sudden rigid 'board-like' abdomen + free air under diaphragm = perforated ulcer (surgical emergency!).",
      linkId: "gastritis-pud-and-gastric-cancer",
      linkSys: "gi-liver"
    },
    {
      id: "mesenteric-ischaemia-pearl",
      name: "Acute Mesenteric Ischaemia Classic Buzzword",
      type: "Triad",
      system: "GI & Hepatobiliary",
      systemSlug: "gi-liver",
      mnemonic: "AF/Embolus + Severe Pain Out of Proportion + ↑ Lactate",
      disease: "Acute Mesenteric Ischaemia",
      items: ["Atrial fibrillation / atherosclerotic risk factors", "Sudden severe central abdominal pain OUT OF PROPORTION to soft exam", "Raised serum lactate + metabolic acidosis"],
      pearl: "CT Angiography is diagnostic. Do not be fooled by a soft, non-peritonitic abdomen early on!",
      linkId: "pancreatitis-pancreatic-cancer-and-ischaemia",
      linkSys: "gi-liver"
    },

    // ---- HAEM, IMMUNO & INFECTIOUS ----
    {
      id: "myeloma-crab",
      name: "Multiple Myeloma — CRAB Criteria",
      type: "Mnemonic",
      system: "Haem, Immuno & Infectious",
      systemSlug: "haem-immuno-id",
      mnemonic: "C · R · A · B",
      disease: "Multiple Myeloma",
      items: [
        "Calcium ↑ ('Bones, stones, groans, psychic moans')",
        "Renal impairment (light-chain cast nephropathy)",
        "Anaemia (normocytic, rouleaux on blood film)",
        "Bone lesions (punched-out lytic lesions, back pain, pathologic fractures)"
      ],
      pearl: "Key labs: Serum/urine protein electrophoresis (M-protein / Bence Jones), serum free light chains, ↑↑ ESR. Note: ALP is usually NORMAL because lesions are purely lytic!",
      linkId: "bone-marrow-failure-leukaemia-and-lymphoma",
      linkSys: "haem-immuno-id"
    },
    {
      id: "lymphoma-b-symptoms",
      name: "Lymphoma 'B Symptoms' Triad",
      type: "Triad",
      system: "Haem, Immuno & Infectious",
      systemSlug: "haem-immuno-id",
      mnemonic: "Fever · Drenching Night Sweats · >10% Weight Loss",
      disease: "Hodgkin & Non-Hodgkin Lymphoma",
      items: ["Unexplained fever > 38°C", "Drenching night sweats (soaking sheets)", "> 10% unintentional weight loss over 6 months"],
      pearl: "Painless rubbery lymphadenopathy + Reed-Sternberg ('owl-eye') cells + alcohol-induced nodal pain = Hodgkin Lymphoma.",
      linkId: "bone-marrow-failure-leukaemia-and-lymphoma",
      linkSys: "haem-immuno-id"
    },
    {
      id: "hus-ttp-triad",
      name: "HUS Triad & TTP Pentad (FAT RN)",
      type: "Triad",
      system: "Haem, Immuno & Infectious",
      systemSlug: "haem-immuno-id",
      mnemonic: "HUS (3): MAHA + ↓Plt + AKI  |  TTP (5): F·A·T·R·N",
      disease: "Haemolytic Uraemic Syndrome (HUS) & TTP",
      items: [
        "HUS Triad (post E. coli O157:H7 bloody diarrhoea): Microangiopathic haemolytic anaemia (schistocytes) + Thrombocytopenia + AKI",
        "TTP Pentad (ADAMTS13 def.): Fever + Anaemia (MAHA) + Thrombocytopenia + Renal injury + Neurologic signs"
      ],
      pearl: "CRITICAL TRAP: Normal PT & aPTT (distinguishes from DIC!). Never give antibiotics in STEC-HUS; TTP needs emergency plasma exchange (never give platelets!).",
      linkId: "haemostasis-and-bleeding-disorders",
      linkSys: "haem-immuno-id"
    },
    {
      id: "sepsis-qsofa",
      name: "Sepsis Bedside Screen — qSOFA Triad",
      type: "Triad",
      system: "Haem, Immuno & Infectious",
      systemSlug: "haem-immuno-id",
      mnemonic: "RR ≥ 22 · Altered Mentation · SBP ≤ 100",
      disease: "Sepsis & Septic Shock",
      items: ["Respiratory rate ≥ 22 /min", "Altered mental status (GCS < 15)", "Systolic BP ≤ 100 mmHg"],
      pearl: "Score ≥ 2 = high mortality risk! Trigger Sepsis 6 within 1 hour: Give 3 (O₂, IV fluids, IV antibiotics) + Take 3 (Blood cultures, Lactate, Urine output).",
      linkId: "community-infections-and-sepsis",
      linkSys: "haem-immuno-id"
    }
  ]
};
