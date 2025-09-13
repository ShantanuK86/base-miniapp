# Base Social Map - Interactive Connection Graph

A dynamic mini app built on Base that visualizes your social interactions as an interactive graph with concentric circles, placing your closest connections in the inner circle and less frequent interactions in the outer rings.

## 🌟 Features

- **Interactive Graph Visualization**: D3.js-powered circular graph with smooth animations
- **Concentric Circle Layout**: 
  - Inner circle: Close connections (high interaction)
  - Middle circle: Frequent connections (regular interaction)
  - Outer circle: Occasional connections (light interaction)
- **Base Blockchain Integration**: Built with OnchainKit for seamless wallet connection
- **Farcaster Social Data**: Integrates with Farcaster Frame SDK for social interactions
- **Responsive Design**: Works beautifully on desktop and mobile devices
- **Real-time Interactions**: Click nodes to view detailed connection information

## 🚀 Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **Blockchain**: Base (Ethereum L2), OnchainKit
- **Visualization**: D3.js, Framer Motion
- **Social**: Farcaster Frame SDK
- **Wallet**: RainbowKit, Wagmi, Viem

## 🛠️ Getting Started

### Prerequisites

- Node.js 20.5.0 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd base-social-map
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key_here
NEXT_PUBLIC_WC_PROJECT_ID=your_walletconnect_project_id_here
NEXT_PUBLIC_FARCASTER_HUB_URL=https://hub.farcaster.xyz
NEXT_PUBLIC_CHAIN_ID=8453
```

5. Run the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How It Works

1. **Connect Wallet**: Use any Base-compatible wallet to connect
2. **View Social Map**: Your connections are automatically arranged in concentric circles
3. **Explore Interactions**: Click on any connection to see detailed interaction data
4. **Interactive Experience**: Hover and interact with the graph elements

## 📊 Graph Layout

The social map uses a force-directed graph with three distinct zones:

- **Center**: You (the connected user)
- **Inner Circle (Close)**: High-frequency interactions (100+ interactions)
- **Middle Circle (Frequent)**: Regular interactions (30-100 interactions)  
- **Outer Circle (Occasional)**: Light interactions (1-30 interactions)

## 🔧 Configuration

### OnchainKit Setup

Get your OnchainKit API key from [Coinbase Developer Platform](https://portal.cdp.coinbase.com/).

### WalletConnect Setup

Create a project at [WalletConnect Cloud](https://cloud.walletconnect.com/) to get your project ID.

## 🎨 Customization

The app supports extensive customization:

- **Colors**: Modify relationship colors in `SocialMapGraph.tsx`
- **Layout**: Adjust circle radii and positioning logic
- **Data Sources**: Connect real Farcaster data or other social APIs
- **Animations**: Customize Framer Motion animations

## 🚀 Deployment

Deploy to Vercel with one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/base-social-map)

Or deploy manually:

```bash
npm run build
npm start
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Base](https://base.org/) - Ethereum L2 blockchain
- [OnchainKit](https://onchainkit.xyz/) - Coinbase's toolkit for onchain apps
- [Farcaster](https://farcaster.xyz/) - Decentralized social network
- [D3.js](https://d3js.org/) - Data visualization library
- [Next.js](https://nextjs.org/) - React framework

## 📞 Support

For support, please open an issue on GitHub or reach out on [Farcaster](https://warpcast.com/).

---

Built with ❤️ on Base
