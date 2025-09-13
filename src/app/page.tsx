'use client';

import SocialMapGraph from '@/components/SocialMapGraph';
import WalletConnection from '@/components/WalletConnection';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Base Social Map
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Visualize your social interactions in concentric circles. 
            Your closest connections form the inner circle, with less frequent interactions in the outer rings.
          </p>
        </div>

        {/* Wallet Connection */}
        <div className="flex justify-center mb-8">
          <WalletConnection />
        </div>

        {/* Social Map Graph */}
        <div className="w-full max-w-6xl mx-auto">
          <SocialMapGraph />
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>Built with Base, OnchainKit, and Farcaster</p>
        </footer>
      </div>
    </div>
  );
}