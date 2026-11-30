# Med-Wiki Static Data Builder (Zero-Dependency PowerShell)
# Scans content\**\*.md and generates site\wiki-data.js (with Priority Tiers, Backlinks, Vignettes & Year 2-4 auto-systems)

$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ContentDir = Join-Path $RootDir "content"
$OutputFile = Join-Path (Join-Path $RootDir "site") "wiki-data.js"

function Parse-Frontmatter {
    param([string]$RawText)
    $meta = [ordered]@{}
    $body = $RawText

    if ($RawText -match "(?s)^---\r?\n(.*?)\r?\n---\r?\n?(.*)$") {
        $yamlBlock = $Matches[1]
        $body = $Matches[2].Trim()
        $lines = $yamlBlock -split "\r?\n"
        $currentKey = $null
        $currentList = $null

        foreach ($line in $lines) {
            if ([string]::IsNullOrWhiteSpace($line)) { continue }
            if ($line -match "^\s*-\s+(.*)$" -and $null -ne $currentKey) {
                $val = $Matches[1].Trim()
                if ($val -match '^"(.*)"$' -or $val -match "^'(.*)'$") { $val = $Matches[1] }
                $currentList.Add($val) | Out-Null
            }
            elseif ($line -match "^([A-Za-z0-9_]+):\s*(.*)$") {
                if ($null -ne $currentKey -and $null -ne $currentList) {
                    $meta[$currentKey] = @($currentList)
                    $currentList = $null
                }
                $key = $Matches[1].Trim()
                $val = $Matches[2].Trim()
                if ([string]::IsNullOrEmpty($val)) {
                    $currentKey = $key
                    $currentList = New-Object System.Collections.ArrayList
                } else {
                    if ($val -match '^"(.*)"$' -or $val -match "^'(.*)'$") { $val = $Matches[1] }
                    $meta[$key] = $val
                    $currentKey = $null
                }
            }
        }
        if ($null -ne $currentKey -and $null -ne $currentList) {
            $meta[$currentKey] = @($currentList)
        }
    }
    return @{ Meta = $meta; Body = $body }
}

function Extract-Vignettes {
    param([string]$Body, [string]$ArticleId, [string]$ArticleTitle, [string]$SystemName, [string]$SystemSlug, [int]$Tier)
    $cases = New-Object System.Collections.ArrayList
    $pattern = "(?s):::case\s+([^\r\n]+)\r?\n(.*?)\r?\n:::"
    $matches = [regex]::Matches($Body, $pattern)
    $idx = 1

    foreach ($m in $matches) {
        $caseTitle = $m.Groups[1].Value.Trim()
        $caseBody = $m.Groups[2].Value.Trim()
        $promptPart = $caseBody
        $answerPart = ""
        if ($caseBody -match "(?s)^(.*?)<details>\s*<summary>.*?</summary>\s*(.*?)\s*</details>\s*$") {
            $promptPart = $Matches[1].Trim()
            $answerPart = $Matches[2].Trim()
        }
        $cases.Add([ordered]@{
            id           = "$ArticleId-case-$idx"
            title        = $caseTitle
            articleId    = $ArticleId
            articleTitle = $ArticleTitle
            system       = $SystemName
            systemSlug   = $SystemSlug
            tier         = $Tier
            prompt       = $promptPart
            answer       = $answerPart
        }) | Out-Null
        $idx++
    }
    return @($cases)
}

$mdFiles = Get-ChildItem -Path $ContentDir -Recurse -Filter "*.md" |
    Where-Object { $_.Name -notlike "_*" } |
    Sort-Object FullName

$articles = New-Object System.Collections.ArrayList
$allVignettes = New-Object System.Collections.ArrayList

foreach ($file in $mdFiles) {
    $raw = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    $parsed = Parse-Frontmatter -RawText $raw
    $m = $parsed.Meta

    $relPath = $file.FullName.Substring($ContentDir.Length + 1).Replace("\", "/")
    $fallbackId = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)

    $id = if ($m["id"]) { $m["id"] } else { $fallbackId }
    $title = if ($m["title"]) { $m["title"] } else { $fallbackId }
    $sysName = if ($m["system"]) { $m["system"] } else { "General" }
    $sysSlug = if ($m["systemSlug"]) { $m["systemSlug"] } else { "general" }
    $tierNum = if ($m["tier"] -and $m["tier"] -match "^\d+$") { [int]$m["tier"] } else { 2 }

    $article = [ordered]@{
        id                   = $id
        title                = $title
        system               = $sysName
        systemSlug           = $sysSlug
        category             = if ($m["category"]) { $m["category"] } else { "Diagnosis" }
        acuity               = if ($m["acuity"]) { $m["acuity"] } else { "Clinical" }
        tier                 = $tierNum
        oneLiner             = if ($m["oneLiner"]) { $m["oneLiner"] } else { "" }
        snapshotClassic      = if ($m["snapshotClassic"]) { $m["snapshotClassic"] } else { "" }
        snapshotFirstLine    = if ($m["snapshotFirstLine"]) { $m["snapshotFirstLine"] } else { "" }
        snapshotGoldStandard = if ($m["snapshotGoldStandard"]) { $m["snapshotGoldStandard"] } else { "" }
        snapshotManagement   = if ($m["snapshotManagement"]) { $m["snapshotManagement"] } else { "" }
        symptoms             = if ($m["symptoms"]) { @($m["symptoms"]) } else { @() }
        redFlags             = if ($m["redFlags"]) { @($m["redFlags"]) } else { @() }
        tags                 = if ($m["tags"]) { @($m["tags"]) } else { @() }
        sources              = if ($m["sources"]) { @($m["sources"]) } else { @() }
        year                 = if ($m["year"]) { $m["year"] } else { "Year 1" }
        filePath             = "content/$relPath"
        backlinks            = @()
        body                 = $parsed.Body
    }

    $articles.Add($article) | Out-Null

    $extracted = Extract-Vignettes -Body $parsed.Body -ArticleId $id -ArticleTitle $title -SystemName $sysName -SystemSlug $sysSlug -Tier $tierNum
    foreach ($v in $extracted) { $allVignettes.Add($v) | Out-Null }
}

# Pre-compute Obsidian-style Backlinks ("Connected Conditions") across all articles
$titleLookup = @{}
foreach ($a in $articles) { $titleLookup[$a["title"].ToLower()] = $a["id"] }
$backlinkSets = @{}
foreach ($a in $articles) { $backlinkSets[$a["id"]] = New-Object System.Collections.Generic.HashSet[string] }

foreach ($src in $articles) {
    $linkMatches = [regex]::Matches($src["body"], "\[\[([^\]]+)\]\]")
    foreach ($lm in $linkMatches) {
        $targetText = $lm.Groups[1].Value.Trim().ToLower()
        $targetId = $null
        if ($titleLookup.ContainsKey($targetText)) {
            $targetId = $titleLookup[$targetText]
        } else {
            foreach ($cand in $articles) {
                if ($cand["title"].ToLower().Contains($targetText)) {
                    $targetId = $cand["id"]
                    break
                }
            }
        }
        if ($targetId -and $targetId -ne $src["id"]) {
            $backlinkSets[$targetId].Add($src["id"]) | Out-Null
        }
    }
}

foreach ($a in $articles) {
    $a["backlinks"] = @($backlinkSets[$a["id"]])
}

# Core Year 1 systems + Future-proof Year 2-4 systems (auto-shown when populated)
$allSystems = @(
    [ordered]@{ slug = "renal";          name = "Renal & Urological";        short = "Renal";   color = "#0d9488"; core = $true;  description = "AKI, CKD, UTIs, stones, BPH, glomerular disease, uro-oncology & acid-base." },
    [ordered]@{ slug = "cardiovascular"; name = "Cardiovascular";            short = "Cardio";  color = "#e11d48"; core = $true;  description = "ACS, MI, heart failure, hypertension, valves, endocarditis, aorta & vasculitis." },
    [ordered]@{ slug = "respiratory";    name = "Respiratory";               short = "Resp";    color = "#2563eb"; core = $true;  description = "Asthma, COPD, pneumonia, PE/ARDS, PH, sleep apnoea, URT & lung cancer." },
    [ordered]@{ slug = "gi-liver";       name = "GI & Hepatobiliary";        short = "GI";      color = "#d97706"; core = $true;  description = "LFTs, cirrhosis, viral hepatitis, PUD, pancreatitis, biliary, IBD & GI cancers." },
    [ordered]@{ slug = "haem-immuno-id"; name = "Haem, Immuno & Infectious"; short = "Haem/ID"; color = "#7c3aed"; core = $true;  description = "Anaemia, haemostasis, bone marrow, hypersensitivity, autoimmunity, STIs, sepsis & virology." },
    [ordered]@{ slug = "neurology";      name = "Neurology";                 short = "Neuro";   color = "#0891b2"; core = $false; description = "Stroke, seizures, headaches, meningitis, movement & peripheral nerve disorders." },
    [ordered]@{ slug = "endocrinology";  name = "Endocrinology";             short = "Endo";    color = "#ea580c"; core = $false; description = "Diabetes/DKA, thyroid, adrenal, pituitary & calcium/bone disorders." },
    [ordered]@{ slug = "msk-rheum";      name = "MSK & Rheumatology";        short = "MSK";     color = "#65a30d"; core = $false; description = "Fractures, arthritis, gout, back pain & connective tissue disorders." },
    [ordered]@{ slug = "psychiatry";     name = "Psychiatry";                short = "Psych";   color = "#9333ea"; core = $false; description = "Mood, psychotic, anxiety, substance use & acute behavioural emergencies." },
    [ordered]@{ slug = "obs-gynae";      name = "Obstetrics & Gynaecology";  short = "O&G";     color = "#db2777"; core = $false; description = "Antenatal care, pre-eclampsia, obstetric emergencies & gynaecological pathology." },
    [ordered]@{ slug = "paediatrics";    name = "Paediatrics";               short = "Paeds";   color = "#0284c7"; core = $false; description = "Paediatric emergencies, bronchiolitis, croup, rashes & developmental milestones." }
)

$activeSystems = @($allSystems | Where-Object {
    $slug = $_["slug"]
    $_["core"] -or ($articles | Where-Object { $_["systemSlug"] -eq $slug }).Count -gt 0
})

$payload = [ordered]@{
    siteName    = "Med-Wiki"
    subtitle    = "Personal Clinical Reference & Ward Companion"
    generatedAt = (Get-Date).ToString("yyyy-MM-dd HH:mm")
    systems     = $activeSystems
    allSystems  = $allSystems
    articles    = @($articles)
    vignettes   = @($allVignettes)
}

$json = $payload | ConvertTo-Json -Depth 10
$jsContent = "// Auto-generated by build.ps1 — edit Markdown files in content/`r`nwindow.MED_WIKI_DATA = $json;`r`n"

$siteDir = Split-Path -Parent $OutputFile
if (-not (Test-Path $siteDir)) { New-Item -ItemType Directory -Path $siteDir -Force | Out-Null }

# Sync content/images -> site/images so Obsidian-placed images auto-deploy offline
$srcImgDir = Join-Path $ContentDir "images"
$dstImgDir = Join-Path $siteDir "images"
if (Test-Path $srcImgDir) {
    if (-not (Test-Path $dstImgDir)) { New-Item -ItemType Directory -Path $dstImgDir -Force | Out-Null }
    Copy-Item -Path (Join-Path $srcImgDir "*") -Destination $dstImgDir -Recurse -Force
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($OutputFile, $jsContent, $utf8NoBom)

Write-Host "Built $($articles.Count) clinical pages + $($allVignettes.Count) quiz vignettes (with Tiers & Backlinks) -> $OutputFile" -ForegroundColor Green
