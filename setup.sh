#!/bin/bash

# Build colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 Playwright Framework Setup${NC}"
echo "================================="

# Step 1: Install dependencies
echo -e "\n${YELLOW}Step 1: Installing NPM dependencies...${NC}"
npm install

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ NPM installation failed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Dependencies installed${NC}"

# Step 2: Install Playwright browsers
echo -e "\n${YELLOW}Step 2: Installing Playwright browsers...${NC}"
npx playwright install

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Playwright installation failed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Browsers installed${NC}"

# Step 3: Create env file
echo -e "\n${YELLOW}Step 3: Setting up environment file...${NC}"
if [ -f ".env.qa" ]; then
    echo -e "${YELLOW}⚠ .env.qa already exists, skipping${NC}"
else
    cp ".env.qa.example" ".env.qa"
    echo -e "${GREEN}✓ .env.qa created${NC}"
fi

# Step 4: TypeScript check
echo -e "\n${YELLOW}Step 4: Running TypeScript check...${NC}"
npm run type-check

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ TypeScript check failed${NC}"
    exit 1
fi

echo -e "${GREEN}✓ TypeScript check passed${NC}"

# Step 5: Lint check
echo -e "\n${YELLOW}Step 5: Running linter...${NC}"
npm run lint

if [ $? -ne 0 ]; then
    echo -e "${YELLOW}⚠ Linter warnings found (non-critical)${NC}"
fi

echo -e "\n${GREEN}=================================${NC}"
echo -e "${GREEN}✅ Setup completed successfully!${NC}"
echo -e "${GREEN}=================================${NC}"

echo -e "\n${YELLOW}Next steps:${NC}"
echo "1. Run UI tests:  npm run test:ui"
echo "2. Run API tests: npm run test:api"
echo "3. View report:   npm run test:report"
echo ""
echo -e "${YELLOW}Quick guide: cat QUICKSTART.md${NC}"
