param([string]$Name)

if ([string]::IsNullOrWhiteSpace($Name)) {
    $Name = 'friend'
}

Write-Output "Hello, $($Name.Trim())!"
