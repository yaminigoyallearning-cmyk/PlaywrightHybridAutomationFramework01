FROM mcr.microsoft.com/playwright:v1.40.0-jammy

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig.json ./

# Install dependencies
RUN npm ci

# Copy source code
COPY src ./src
COPY tests ./tests
COPY utils ./utils
COPY config ./config
COPY test-data ./test-data
COPY playwright.config.ts ./
COPY claud.md ./

# Create directories for test results
RUN mkdir -p test-results playwright-report screenshots videos

# Environment variables
ENV TEST_ENV=qa
ENV LOG_LEVEL=info

# Default command to run tests
CMD ["npm", "run", "test:all"]
