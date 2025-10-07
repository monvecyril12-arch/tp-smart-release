Publishing artifacts (S3 & Release)

Required GitHub Secrets for automated release + S3 upload:
- WINDOWS_CERT_PFX_BASE64 : base64 encoded .pfx certificate
- WINDOWS_CERT_PASSWORD : password for the PFX
- AWS_ACCESS_KEY_ID
- AWS_SECRET_ACCESS_KEY
- AWS_REGION (e.g. eu-west-3)
- S3_BUCKET (bucket name where installers will be uploaded)

How to produce base64 PFX on Windows:
```powershell
$bytes = [System.IO.File]::ReadAllBytes('C:\path\to\cert.pfx')
[System.Convert]::ToBase64String($bytes) > cert.b64.txt
```
Copy the contents of cert.b64.txt into the GitHub secret `WINDOWS_CERT_PFX_BASE64`.

Once secrets are set, create a tag and push it:
```bash
git tag v1.0.0
git push origin v1.0.0
```
The workflow will build, sign, upload to S3 and create a GitHub Release with the signed installer attached.
