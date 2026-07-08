# PowerShell script to load environment variables from a .env file

# Get the directory of the current script file
$scriptDir = Split-Path -Path $MyInvocation.MyCommand.Path -Parent

# Construct the path to the .env file relative to the script directory
$envFilePath = Join-Path -Path $scriptDir -ChildPath ".env"

if (Test-Path $envFilePath) {
    Get-Content $envFilePath | ForEach-Object {
        if ($_ -match '^(\w+)=([^"]+)$') {
            $name = $matches[1]
            $value = $matches[2]
            [System.Environment]::SetEnvironmentVariable($name, $value, [System.EnvironmentVariableTarget]::Process)
            Write-Output "Loaded: $name = $value"
        }
    }
} else {
    Write-Error "The .env file was not found at $envFilePath."
}
