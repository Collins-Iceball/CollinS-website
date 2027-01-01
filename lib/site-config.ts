export const repositoryUrl = 'https://github.com/Collins-Iceball/CollinS';

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Downloads', href: '/downloads' },
  { label: 'About', href: '/about' },
  { label: 'Community', href: '/community' },
  { label: 'Support', href: '/support' },
] as const;

export const xUrl = 'https://x.com/collins_X64';

export const socialLinks = [
  { label: 'GitHub', href: repositoryUrl, icon: 'github' },
  { label: 'X', href: xUrl, icon: 'x' },
] as const;

export const projectStatus = {
  label: 'Independent Linux project',
  title: 'CollinS Live is ready to explore.',
  description:
    'The CollinS Live 1.2 Phoenix (96c1602) amd64 image is available now. Download the supplied ISO and follow the preparation steps before booting it on your hardware.',
};

export const releaseInfo = {
  name: 'CollinS Live',
  version: '1.2 Phoenix (96c1602)',
  shortVersion: '1.2 Phoenix',
  build: '96c1602',
  channel: 'Live image',
  statusChannel: 'Stable',
  buildStatus: 'Live public build',
  architecture: 'amd64',
  // Archive.org still serves the ISO under its original 0.8.10.1 asset name, so the
  // filename and URLs stay matched to the file that actually downloads and hashes.
  fileName: 'collins-live-0.8.10.1-amd64.iso',
  downloadUrl: 'https://archive.org/download/collins-live-0.8.10.1-amd64/collins-live-0.8.10.1-amd64.iso',
  archiveUrl: 'https://archive.org/details/collins-live-0.8.10.1-amd64',
  fileSize: '2.7 GB',
  checksumUrl: 'https://archive.org/download/collins-live-0.8.10.1-amd64/collins-live-0.8.10.1-amd64.iso.sha256',
} as const;

export type WalletSymbol = 'USDT' | 'USDC' | 'BTC' | 'SOL' | 'BNB';
export type WalletNetwork = { label: string; chain: string; address: string };
export type WalletAsset = { name: string; symbol: WalletSymbol; networks: Record<string, WalletNetwork> };

export const wallets: Record<WalletSymbol, WalletAsset> = {
  USDT: {
    name: 'Tether',
    symbol: 'USDT',
    networks: {
      TRC20: {
        label: 'TRC20',
        chain: 'TRON',
        address: 'TPwLHbjh7HjkA4bxK1tUdLJZPBQh1V9xwa',
      },
      BEP20: {
        label: 'BEP20',
        chain: 'BNB Smart Chain',
        address: '0x4303fe2006a9502b1a63086049d10e8b9edd4353',
      },
      ERC20: {
        label: 'ERC20',
        chain: 'Ethereum',
        address: '0x4303fe2006a9502b1a63086049d10e8b9edd4353',
      },
    },
  },
  USDC: {
    name: 'USD Coin',
    symbol: 'USDC',
    networks: {
      Polygon: {
        label: 'Polygon',
        chain: 'Polygon',
        address: '0x4303fe2006a9502b1a63086049d10e8b9edd4353',
      },
      Optimism: {
        label: 'Optimism',
        chain: 'Optimism',
        address: '0x4303fe2006a9502b1a63086049d10e8b9edd4353',
      },
      Arbitrum: {
        label: 'Arbitrum One',
        chain: 'Arbitrum One',
        address: '0x4303fe2006a9502b1a63086049d10e8b9edd4353',
      },
    },
  },
  BTC: {
    name: 'Bitcoin',
    symbol: 'BTC',
    networks: {
      Bitcoin: {
        label: 'Bitcoin',
        chain: 'Bitcoin',
        address: '13oC2JcG2Ak1T9ubwpRe26wAUUWGHJM2QF',
      },
      BEP20: {
        label: 'BEP20',
        chain: 'BNB Smart Chain',
        address: '0x4303fe2006a9502b1a63086049d10e8b9edd4353',
      },
    },
  },
  SOL: {
    name: 'Solana',
    symbol: 'SOL',
    networks: {
      Solana: {
        label: 'Solana',
        chain: 'Solana',
        address: '55TNELhiN4NN8JDXqP71egkKW1zC9fMzLk6NefoynqqY',
      },
    },
  },
  BNB: {
    name: 'BNB',
    symbol: 'BNB',
    networks: {
      BEP20: {
        label: 'BEP20',
        chain: 'BNB Smart Chain',
        address: '0x4303fe2006a9502b1a63086049d10e8b9edd4353',
      },
    },
  },
};

export type NetworkKey<T extends WalletSymbol> = keyof (typeof wallets)[T]['networks'];
