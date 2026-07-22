output "instance_id" {
  description = "ID of the EC2 instance"
  value       = aws_instance.incident_tracker.id
}

output "public_ip" {
  description = "Public IPv4 address of the EC2 instance"
  value       = aws_instance.incident_tracker.public_ip
}

output "application_url" {
  description = "Public URL for the Cyber Incident Tracker"
  value       = "http://${aws_instance.incident_tracker.public_ip}"
}