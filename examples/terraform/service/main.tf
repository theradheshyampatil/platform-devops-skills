# Thin root stack: compose modules, keep state remote and locked.
terraform {
  required_version = ">= 1.6"
  backend "s3" {
    bucket       = "example-tf-state"
    key          = "services/example/prod.tfstate"
    region       = "ap-south-1"
    encrypt      = true
    use_lockfile = true
  }
}

variable "environment" { type = string }
variable "owner" { type = string }

locals {
  tags = {
    owner       = var.owner
    service     = "example"
    environment = var.environment
    cost-centre = "platform"
  }
}

# module "service" {
#   source      = "git::https://example.com/modules/service.git?ref=v1.2.0"
#   environment = var.environment
#   tags        = local.tags
# }
# Workflow: plan on PR (review destroys/replacements by name),
# apply the saved plan from CI on merge with OIDC identity.
