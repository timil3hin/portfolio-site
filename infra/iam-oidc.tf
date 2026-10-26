# -----------------------------------------------------------------------------
# Lets GitHub Actions deploy without storing AWS access keys as a secret.
# GitHub's OIDC provider issues a short-lived token per workflow run; this
# role trusts only tokens that say they came from your specific repo.
# -----------------------------------------------------------------------------

variable "github_repo" {
  description = "GitHub repo allowed to assume the deploy role, as \"owner/repo\"."
  type        = string
  default     = "timilehin-ayoola/portfolio-site"
}

data "aws_iam_openid_connect_provider" "github" {
  # Most AWS accounts only need this created once, ever — if your account
  # already has GitHub's OIDC provider registered, this data source finds it.
  # If `terraform plan` errors here, swap this block for the resource below.
  url = "https://token.actions.githubusercontent.com"
}

# resource "aws_iam_openid_connect_provider" "github" {
#   url             = "https://token.actions.githubusercontent.com"
#   client_id_list  = ["sts.amazonaws.com"]
#   thumbprint_list = ["6938fd4d98bab03faadb97b34396831e3780aea1"]
# }

data "aws_iam_policy_document" "github_actions_trust" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRoleWithWebIdentity"]

    principals {
      type        = "Federated"
      identifiers = [data.aws_iam_openid_connect_provider.github.arn]
    }

    condition {
      test     = "StringEquals"
      variable = "token.actions.githubusercontent.com:aud"
      values   = ["sts.amazonaws.com"]
    }

    condition {
      test     = "StringLike"
      variable = "token.actions.githubusercontent.com:sub"
      # Restricts this to workflow runs on `main` specifically — adjust if
      # you also want to deploy from other branches or tags.
      values = ["repo:${var.github_repo}:ref:refs/heads/main"]
    }
  }
}

resource "aws_iam_role" "github_actions_deploy" {
  name               = "github-actions-portfolio-deploy"
  assume_role_policy = data.aws_iam_policy_document.github_actions_trust.json
}

data "aws_iam_policy_document" "deploy_permissions" {
  statement {
    sid    = "S3SyncSite"
    effect = "Allow"
    actions = [
      "s3:PutObject",
      "s3:DeleteObject",
      "s3:ListBucket",
    ]
    resources = [
      aws_s3_bucket.site.arn,
      "${aws_s3_bucket.site.arn}/*",
    ]
  }

  statement {
    sid       = "CloudFrontInvalidate"
    effect    = "Allow"
    actions   = ["cloudfront:CreateInvalidation"]
    resources = [aws_cloudfront_distribution.site.arn]
  }
}

resource "aws_iam_role_policy" "deploy_permissions" {
  name   = "portfolio-deploy-permissions"
  role   = aws_iam_role.github_actions_deploy.id
  policy = data.aws_iam_policy_document.deploy_permissions.json
}

output "github_actions_role_arn" {
  description = "Put this in the repo's AWS_DEPLOY_ROLE_ARN secret."
  value       = aws_iam_role.github_actions_deploy.arn
}
