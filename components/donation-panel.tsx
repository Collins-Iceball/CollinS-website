'use client';

import { Check, Clipboard, Copy, ExternalLink, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { wallets, type WalletSymbol } from '@/lib/site-config';

const walletSymbols = Object.keys(wallets) as WalletSymbol[];

export function DonationPanel() {
  const [selectedSymbol, setSelectedSymbol] = useState<WalletSymbol>('USDT');
  const [selectedNetwork, setSelectedNetwork] = useState('TRC20');
  const [copied, setCopied] = useState(false);

  const asset = wallets[selectedSymbol];
  const networkKeys = Object.keys(asset.networks);
  const activeNetwork = networkKeys.includes(selectedNetwork) ? selectedNetwork : networkKeys[0];
  const destination = asset.networks[activeNetwork];

  const qrValue = useMemo(() => destination.address, [destination.address]);

  function handleAssetChange(symbol: WalletSymbol) {
    setSelectedSymbol(symbol);
    const firstNetwork = Object.keys(wallets[symbol].networks)[0];
    setSelectedNetwork(firstNetwork);
    setCopied(false);
  }

  function handleCopy() {
    navigator.clipboard.writeText(destination.address).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    });
  }

  return (
    <div className="donation-panel">
      <div className="donation-selector">
        <div className="selector-column">
          <span className="selector-label">Asset</span>
          <div className="asset-tabs" role="tablist" aria-label="Choose cryptocurrency">
            {walletSymbols.map((symbol) => (
              <button key={symbol} className={selectedSymbol === symbol ? 'asset-tab asset-tab-active' : 'asset-tab'} type="button" onClick={() => handleAssetChange(symbol)} role="tab" aria-selected={selectedSymbol === symbol}>
                <span className="asset-mark">{symbol.slice(0, 1)}</span>
                {symbol}
              </button>
            ))}
          </div>
        </div>
        <div className="network-column">
          <span className="selector-label">Network</span>
          <div className="network-tabs" role="tablist" aria-label="Choose network">
            {networkKeys.map((network) => (
              <button key={String(network)} className={activeNetwork === network ? 'network-tab network-tab-active' : 'network-tab'} type="button" onClick={() => { setSelectedNetwork(network); setCopied(false); }} role="tab" aria-selected={activeNetwork === network}>
                {asset.networks[network].label}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="donation-result">
        <div className="qr-wrap" aria-label={`QR code for ${asset.symbol} on ${destination.chain}`}>
          <QRCodeSVG value={qrValue} size={176} bgColor="#0c0d0f" fgColor="#f4b942" level="M" includeMargin />
        </div>
        <div className="address-details">
          <div className="selected-asset">
            <span className="selected-dot" />
            <span>{asset.name} <strong>{asset.symbol}</strong></span>
            <span className="network-badge">{destination.label}</span>
          </div>
          <p className="address-label">Send only {asset.symbol} on {destination.chain}</p>
          <div className="address-field">
            <code>{destination.address}</code>
            <button type="button" onClick={handleCopy} className={copied ? 'copy-button copied' : 'copy-button'} aria-label={`Copy ${asset.symbol} address`}>
              {copied ? <Check size={17} /> : <Copy size={17} />}
              <span>{copied ? 'Copied' : 'Copy address'}</span>
            </button>
          </div>
          <div className="network-warning"><ShieldAlert size={17} /><span>Network matters. Sending a different asset or using the wrong network may permanently lose funds.</span></div>
        </div>
      </div>
      <div className="donation-panel-footer">
        <span><Clipboard size={15} /> Verify the full address before confirming</span>
        <a href={repositoryUrlForDonations} target="_blank" rel="noreferrer">View the project <ExternalLink size={14} /></a>
      </div>
    </div>
  );
}

const repositoryUrlForDonations = 'https://github.com/Collins-Iceball/CollinS';
