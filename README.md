📄 Project README
🚀 Project Overview

This project integrates with Fortune NFT APIs and supports blockchain wallet interactions across multiple networks. It is designed to handle NFT transactions, wallet connectivity, and token-related operations securely.

🌐 Live Demo

🔗 https://fortunenft.world/

⚙️ Environment Configuration

Create a .env file in the root directory and configure the following variables:

🌍 App & API URLs
NEXT_PUBLIC_BASE_URL=
NEXT_PUBLIC_UPLOAD_URL=
NEXT_PUBLIC_UPLOAD_PATH_URL=
NEXT_PUBLIC_APP_URL=https://fortunenft.world
💼 Wallet Configuration
Currency	Wallet Address
BNB	
BTC	
ETH	
TRX	
ADA	
DAI	
POL	

⚠️ Important: Never commit real wallet addresses or private keys to public repositories.

🔗 Blockchain & Contract Details
Item	Address
BTMETA Contract Address	
BTMETA Wallet Address	
USDT Contract Address	
🔍 Blockchain Explorer Links
🪙 Token (BSC): https://bscscan.com/token/0x962d3e1397767310451EE72068B2E5bCef738bd8
💰 Wallet Holdings: https://bscscan.com/token/0x962d3e1397767310451EE72068B2E5bCef738bd8?a=0xA5021FF959F4833a1F7160dE51E2E7401AB1A0bB
🔗 Token Overview: https://bscscan.com/token/0x962d3e1397767310451EE72068B2E5bCef738bd8
📦 Additional Configurations
Service	URL
QR Code API	https://api.qrserver.com/v1/create-qr-code

Referral URL	https://fortunenft.world

BSC Scan Base URL	https://bscscan.com/token
⚡ Setup Instructions
1️⃣ Clone the Repository
git clone <your-repo-url>
cd <your-project-folder>
2️⃣ Install Dependencies
npm install
3️⃣ Configure Environment Variables

Create a .env file and add the required variables (see above).

4️⃣ Run the Development Server
npm run dev
🔐 Security Best Practices
❌ Do NOT expose:
Private keys
API secrets
Wallet credentials
✅ Use:
.env.local for sensitive data
Server-side environment variables for secure operations
🔒 Add .env to .gitignore
📌 Notes
Ensure all environment variables are properly set before running the app.
Double-check contract addresses before deployment.
Use trusted blockchain explorers for verification.