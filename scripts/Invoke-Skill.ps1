<#
.SYNOPSIS
PowerShell runner for ai-background-remover.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-background-remover'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Cần xóa nền ảnh sản phẩm chụp tại nhà (bàn gỗ, nền gạch, phông lộn xộn) để chuyển sang nền trắng tinh hoặc phông studio',
    'Gặp lỗi tách nền phổ biến: mất sợi tóc tơ, viền xanh/trắng quanh sản phẩm (color fringing), mất độ trong suốt của chai thủy tinh, túi nilon hoặc ren/voan',
    'Cần chuẩn hóa ảnh bìa sản phẩm theo quy định của Shopee, Lazada, TikTok Shop hoặc Amazon (nền trắng #FFFFFF, tỷ lệ khung hình, khoảng trắng an toàn)'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Background Remover - Remove or replace photo backgrounds cleanly | Xóa nền hoặc thay phông ảnh'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
