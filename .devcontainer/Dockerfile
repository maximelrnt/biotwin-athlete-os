FROM mcr.microsoft.com/devcontainers/base:ubuntu-24.04

# Dépendances système pour compiler les modules scientifiques Python (SciPy/NumPy/C-extensions)
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    curl \
    git \
    libatlas-base-dev \
    && rm -rf /var/lib/apt/lists/*

# Installation de Node.js 20 LTS et activation de pnpm
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
    && apt-get install -y nodejs \
    && corepack enable \
    && corepack prepare pnpm@latest --activate

# Installation du gestionnaire Python ultra-rapide uv
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

# Permissions utilisateur conteneur
USER vscode
ENV PATH="/home/vscode/.local/bin:$PATH"
