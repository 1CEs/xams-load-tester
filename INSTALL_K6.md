# Installing k6 on Windows

Since automated installation requires interactive input, please install k6 manually:

## Option 1: Download from GitHub Releases
1. Go to https://github.com/grafana/k6/releases
2. Download the latest Windows binary (k6-v0.x.x-windows-amd64.zip)
3. Extract the zip file
4. Add the k6.exe location to your PATH environment variable

## Option 2: Use Chocolatey (if you have it)
```powershell
choco install k6
```

## Option 3: Use winget (requires manual confirmation)
```powershell
winget install k6
# Then press 'Y' when prompted to agree to terms

## Verify Installation
Once installed, verify k6 is working:
```powershell
k6 version
```

## Running Your Load Test
After installation, run your load test with:
```powershell
$env:URL="https://httpbin.org/get"
k6 run index.ts
```
