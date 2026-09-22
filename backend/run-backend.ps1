# DT Backend Runner Script
param(
    [string]$Command = "spring-boot:run"
)

$MavenVersion = "3.9.6"
$MavenDir = Join-Path $PSScriptRoot ".mvn\apache-maven-$MavenVersion"
$MavenZip = Join-Path $PSScriptRoot ".mvn\apache-maven-$MavenVersion-bin.zip"
$MavenBin = Join-Path $MavenDir "bin\mvn.cmd"

if (-not (Test-Path $MavenBin)) {
    Write-Host "Downloading Apache Maven $MavenVersion for backend..." -ForegroundColor Cyan
    $Url = "https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/$MavenVersion/apache-maven-$MavenVersion-bin.zip"
    Invoke-WebRequest -Uri $Url -OutFile $MavenZip -UseBasicParsing
    Expand-Archive -Path $MavenZip -DestinationPath (Join-Path $PSScriptRoot ".mvn") -Force
    $ExtractedDir = Join-Path $PSScriptRoot ".mvn\apache-maven-$MavenVersion"
    Remove-Item $MavenZip -Force
}

Write-Host "Starting DT Spring Boot Backend ($Command)..." -ForegroundColor Green
& $MavenBin $Command
