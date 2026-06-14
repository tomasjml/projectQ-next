# Docker Best Practices

## Purpose

Docker provides reproducible local infrastructure and production images.

## Project conventions

- Use multi-stage Docker builds.
- Use standalone Next.js output.
- Run production containers as non-root.
- Do not bake secrets into images.
- Use Compose for local infrastructure.
- Prefer managed services for production infrastructure.

## Do not

- Do not copy `.env` into Docker images.
- Do not copy `node_modules` from the host.
- Do not run production as root.
- Do not run destructive migrations automatically.

## Review checklist

- Is the image minimal?
- Are secrets excluded?
- Is the container non-root?
- Are health checks present?

## References

- [docs.docker.com](https://docs.docker.com)
- ADR [0004](../decisions/0004-use-docker-standalone-output.md)
