# infra

Terraform that hosts this site on **S3 + CloudFront** instead of Vercel's dashboard, deployed by
the GitHub Actions workflow at `.github/workflows/deploy.yml` on every push to `main`.

## What this gives you

- **S3 bucket**, private, reachable only through CloudFront (Origin Access Control — no public bucket policy)
- **CloudFront distribution** serving it over HTTPS, with 403/404s routed back to `index.html` so client-side routing still works
- **IAM role for GitHub Actions**, trusted via OIDC — no AWS access keys stored as GitHub secrets, just a short-lived token per workflow run
- **GitHub Actions workflow** that builds the Next.js static export, syncs it to S3, and invalidates the CloudFront cache

## Setup

1. **Install Terraform** (≥ 1.6) and configure AWS credentials locally (`aws configure` or env vars) —
   this local run is the one time you *do* use long-lived credentials, just for the initial `apply`.

2. **Check `variables.tf`**: `bucket_name` defaults to `timilehin-portfolio-site` (must be globally
   unique across all of AWS — change it if that's taken), and `github_repo` in `iam-oidc.tf` should
   match this repo's actual `owner/repo`.

3. **Check the OIDC provider**: most AWS accounts only register GitHub's OIDC provider once. Run:

   ```bash
   aws iam list-open-id-connect-providers
   ```

   If `token.actions.githubusercontent.com` isn't listed, comment out the `data` block at the top of
   `iam-oidc.tf` and uncomment the `resource` block right below it instead.

4. **Provision it**:

   ```bash
   cd infra
   terraform init
   terraform plan
   terraform apply
   ```

5. **Add two repo secrets** (Settings → Secrets and variables → Actions), using Terraform's output values:

   | Secret | Value |
   |---|---|
   | `AWS_DEPLOY_ROLE_ARN` | `terraform output github_actions_role_arn` |
   | `CLOUDFRONT_DISTRIBUTION_ID` | `terraform output cloudfront_distribution_id` |

6. **Push to `main`.** The workflow builds, syncs, and invalidates — check the Actions tab for the
   run, then visit the CloudFront domain from `terraform output cloudfront_domain_name`.

## State

Terraform state is local by default (`terraform.tfstate`, gitignored). Fine for a solo project; the
`backend "s3"` block in `main.tf` is there, commented out, for when you want it remote.

## Teardown

```bash
cd infra
terraform destroy
```
