output "bucket_name" {
  description = "Name of the S3 bucket holding the site build."
  value       = aws_s3_bucket.site.bucket
}

output "cloudfront_distribution_id" {
  description = "Needed by the GitHub Actions workflow to invalidate the cache after each deploy."
  value       = aws_cloudfront_distribution.site.id
}

output "cloudfront_domain_name" {
  description = "The *.cloudfront.net URL your site is live at."
  value       = aws_cloudfront_distribution.site.domain_name
}
