variable "aws_region" {
  description = "AWS region used for deployment"
  type        = string
  default     = "us-west-2"
}

variable "docker_image" {
  description = "Docker Hub image deployed to EC2"
  type        = string
  default     = "derkfitz02/derek-fitzgerald-final:latest"
}