# React Application – GitHub Actions CI/CD

## Project Overview

This project demonstrates Continuous Integration (CI) and Continuous Deployment (CD) using GitHub Actions.

The objective is to automate application testing, code quality checks, production builds, Docker image creation, and deployment to AWS infrastructure.

## Technologies Used

| Category | Tools |
|---|---|
| Frontend | React.js, Vite |
| Version Control | Git, GitHub |
| CI/CD | GitHub Actions |
| CI Runner | GitHub-hosted Runner |
| CD Runner | Self-hosted Runner / GitHub-hosted Runner |
| Code Quality | ESLint |
| Testing | Vitest |
| Containerization | Docker |
| Container Registry | Amazon ECR |
| Cloud Platform | AWS |
| Authentication | AWS IAM OIDC |

## CI Pipeline – GitHub-hosted Runner

GitHub-hosted runners execute the CI pipeline automatically whenever code is pushed to the repository.

- Code Checkout
- Setup Node.js
- Install Dependencies
- ESLint
- Vitest
- React Production Build
- Docker Build
- Push Docker Image to Amazon ECR

## CD Pipeline – EC2 Self-hosted Runner

A self-hosted runner installed on an AWS EC2 instance executes the deployment process.

- Pull Docker Image
- Stop Old Container
- Remove Old Container
- Start New Container
- Verify Deployment

## CD Pipeline – AWS ECS Fargate

GitHub-hosted runners can also deploy the application directly to ECS Fargate.

- AWS Authentication using OIDC
- Update ECS Task Definition
- Deploy Application to ECS Fargate
- Wait for ECS Service Stability
- Verify Application through Application Load Balancer

## CD Pipeline – Amazon EKS

GitHub Actions can automate deployment to Amazon EKS.

- AWS Authentication using OIDC
- Configure Kubernetes Access
- Update Kubernetes Deployment
- Rollout Status Verification
- Verify Application Deployment

## GitHub Actions Runners

**GitHub-hosted Runner**
- Provided and managed by GitHub.
- No need to maintain runner infrastructure.
- Used for application build, testing, Docker image creation and ECR push.

**Self-hosted Runner**
- Installed and managed on our own infrastructure, such as AWS EC2.
- Provides control over the runner environment.
- Can directly execute deployment commands on the EC2 instance.

## AWS Authentication

AWS IAM OpenID Connect (OIDC) is used to authenticate GitHub Actions with AWS without storing permanent AWS access keys in the repository.

## Deployment Targets

- Amazon EC2 – Docker container deployment.
- Amazon ECS Fargate – Managed container deployment.
- Amazon EKS – Kubernetes-based container deployment.

## Conclusion

This project demonstrates automated CI/CD pipelines using GitHub Actions, Docker, Amazon ECR, and AWS deployment services.