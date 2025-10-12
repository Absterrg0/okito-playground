# Okito Playground

A Next.js starter template for integrating Solana payments with Okito. Get up and running with crypto payments in minutes.

## What is this?

This playground is a minimal Next.js application that demonstrates how to integrate Okito's payment infrastructure into your app. It's designed to help developers quickly test and understand the Okito payment flow on Solana Devnet.

## Features

- 🚀 **Quick Setup** - Get started with Solana payments in minutes
- 💳 **BuyButton Component** - Pre-built payment button with custom styling
- 🎨 **Modern UI** - Glassmorphism design with dark mode support
- 🔗 **Devnet Testing** - Configured for Solana Devnet with faucet integration
- 📱 **Responsive Design** - Works on desktop and mobile
- 🎯 **Minimal Example** - Clean, focused codebase for easy understanding

## Prerequisites

Before you begin, you'll need:

- Node.js 18+ installed
- A Solana wallet (Phantom, Solflare, etc.)
- Devnet USDC (get from [Circle Faucet](https://faucet.circle.com))

## Getting Started

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd playground
   npm install
   # or
   pnpm install
   ```

2. **Get Devnet USDC:**
   - Visit [Circle Faucet](https://faucet.circle.com)
   - Select "Solana Devnet" network
   - Enter your wallet address
   - Request 10 USDC (free test tokens)

3. **Run the development server:**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## How it Works

The playground demonstrates the core Okito integration:

1. **BuyButton Component** - Import from `@okito/core/react`
2. **Configuration** - Set backend URL and callback URL
3. **Products** - Define test products with prices
4. **Styling** - Apply custom CSS classes for your brand

```tsx
import { BuyButton } from "@okito/core/react";

<BuyButton
  config={{
    backendUrl: "http://localhost:3000/api/okito",
    callbackUrl: "http://localhost:3000/checkout",
    products: [
      { name: "Test Product", price: 0.1 },
    ],
  }}
  className="your-custom-styles"
  label="Pay Now"
/>
```

## Customization

### Styling
The playground includes several CSS classes you can use:
- `crypto-glass` - Glassmorphism effect
- `crypto-base` - Subtle card styling
- `subtle-button` - Minimal button styling
- `minimal-card` - Clean card container

### Configuration
Update the `BuyButton` config to match your needs:
- Change product names and prices
- Update backend and callback URLs
- Add metadata for tracking

## Project Structure

```
playground/
├── app/
│   ├── globals.css      # Custom styles and themes
│   ├── layout.tsx       # App layout with metadata
│   └── page.tsx         # Main playground page
├── public/              # Static assets
└── package.json         # Dependencies
```

## Testing

This playground runs on **Solana Devnet**:
- Use test wallets (Phantom, Solflare in devnet mode)
- Get free USDC from Circle Faucet
- All transactions are test-only (no real money)

## Next Steps

Once you understand the playground:

1. **Read the Documentation** - [docs.okito.com](https://docs.okito.com)
2. **Check the GitHub** - [github.com/okito](https://github.com/okito)
3. **Integrate into your app** - Copy the BuyButton component
4. **Customize styling** - Use the provided CSS classes
5. **Deploy to production** - Switch to mainnet when ready

## Support

- 📚 [Documentation](https://docs.okito.com)
- 💬 [Discord Community](https://discord.gg/okito)
- 🐛 [GitHub Issues](https://github.com/okito/issues)

## License

MIT License - see LICENSE file for details.
