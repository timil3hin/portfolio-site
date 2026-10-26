variable "aws_region" {
  description = "AWS region for the S3 bucket (CloudFront is global regardless)."
  type        = string
  default     = "eu-west-1"
}

variable "bucket_name" {
  description = "Globally-unique S3 bucket name for the site. Change this before applying."
  type        = string
  default     = "timilehin-portfolio-site"
}
