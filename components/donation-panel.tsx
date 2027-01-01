'use client';

import { Check, Clipboard, Copy, ExternalLink, ShieldAlert } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { repositoryUrl, wallets, type WalletSymbol } from '@/lib/site-config';
import { cn } from '@/lib/utils';

const walletSymbols = Object.keys(wallets) as WalletSymbol[];

type CopyState = 'idle' | 'copied' | 'error';

function legacyCopy(value: string) {
  const field = document.createElement('textarea');
  field.value = value;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  const copied = document.execCommand('copy');
  document.body.removeChild(field);
  if (!copied) throw new Error('Copy command was rejected');
}

export function DonationPanel() {
  const [selectedSymbol, setSelectedSymbol] = useState<WalletSymbol>('USDT');
  const [selectedNetwork, setSelectedNetwork] = useState('TRC20');
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const copyTimer = useRef<number | null>(null);
  const assetTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const networkTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const asset = wallets[selectedSymbol];
  const networkKeys = Object.keys(asset.networks);
  const activeNetwork = networkKeys.includes(selectedNetwork) ? selectedNetwork : networkKeys[0];
  const destination = asset.networks[activeNetwork];
  const qrValue = useMemo(() => destination.address, [destination.address]);

  useEffect(
    () => () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    },
    [],
  );

  function flashCopy(state: CopyState) {
    setCopyState(state);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState('idle'), 2400);
  }

  function handleAssetChange(symbol: WalletSymbol) {
    setSelectedSymbol(symbol);
    setSelectedNetwork(Object.keys(wallets[symbol].networks)[0]);
    setCopyState('idle');
  }

  function handleNetworkChange(network: string) {
    setSelectedNetwork(network);
    setCopyState('idle');
  }

  function handleTabKeys(
    event: React.KeyboardEvent<HTMLDivElement>,
    keys: string[],
    activeKey: string,
    onSelect: (key: string) => void,
    refs: React.RefObject<Array<HTMLButtonElement | null>>,
  ) {
    const current = keys.indexOf(activeKey);
    let next = -1;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (current + 1) % keys.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (current - 1 + keys.length) % keys.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = keys.length - 1;
    if (next < 0) return;
    event.preventDefault();
    onSelect(keys[next]);
    refs.current?.[next]?.focus();
  }

  async function handleCopy() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(destination.address);
      } else {
        legacyCopy(destination.address);
      }
      flashCopy('copied');
    } catch {
      flashCopy('error');
    }
  }

  const copyStatus =
    copyState === 'copied'
      ? `${asset.symbol} ${destination.label} address copied to clipboard.`
      : copyState === 'error'
        ? 'Copy failed. Select the address and copy it manually.'
        : '';

  return (
    <div className="donation-panel">
      <div className="donation-selector">
        <div className="selector-column">
          <span className="selector-label" id="asset-selector-label">
            Asset
          </span>
          <div
            className="asset-tabs"
            role="tablist"
            aria-labelledby="asset-selector-label"
            onKeyDown={(event) => handleTabKeys(event, walletSymbols, selectedSymbol, (key) => handleAssetChange(key as WalletSymbol), assetTabRefs)}
          >
            {walletSymbols.map((symbol, index) => {
              const isActive = selectedSymbol === symbol;
              return (
                <button
                  key={symbol}
                  ref={(node) => {
                    assetTabRefs.current[index] = node;
                  }}
                  id={`asset-tab-${symbol}`}
                  className={cn('asset-tab', isActive && 'asset-tab-active')}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="donation-result"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleAssetChange(symbol)}
                >
                  <span className="asset-mark" aria-hidden="true">
                    {symbol.slice(0, 1)}
                  </span>
                  {symbol}
                </button>
              );
            })}
          </div>
        </div>

        <div className="network-column">
          <span className="selector-label" id="network-selector-label">
            Network
          </span>
          <div
            className="network-tabs"
            role="tablist"
            aria-labelledby="network-selector-label"
            onKeyDown={(event) => handleTabKeys(event, networkKeys, activeNetwork, handleNetworkChange, networkTabRefs)}
          >
            {networkKeys.map((network, index) => {
              const isActive = activeNetwork === network;
              return (
                <button
                  key={String(network)}
                  ref={(node) => {
                    networkTabRefs.current[index] = node;
                  }}
                  className={cn('network-tab', isActive && 'network-tab-active')}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls="donation-result"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => handleNetworkChange(network)}
                >
                  {asset.networks[network].label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="donation-result" id="donation-result" role="tabpanel" aria-labelledby={`asset-tab-${selectedSymbol}`}>
        <div className="qr-wrap" role="img" aria-label={`QR code for the ${asset.symbol} donation address on ${destination.chain}`}>
          <QRCodeSVG value={qrValue} size={176} bgColor="#0c0d0f" fgColor="#f4b942" level="M" includeMargin />
        </div>

        <div className="address-details" key={`${selectedSymbol}-${activeNetwork}`}>
          <div className="selected-asset">
            <span className="selected-dot" aria-hidden="true" />
            <span>
              {asset.name} <strong>{asset.symbol}</strong>
            </span>
            <span className="network-badge">{destination.label}</span>
          </div>
          <p className="address-label">
            Send only {asset.symbol} on {destination.chain}
          </p>
          <div className="address-field">
            <code>{destination.address}</code>
            <button
              type="button"
              onClick={handleCopy}
              className={cn('copy-button', copyState === 'copied' && 'copied', copyState === 'error' && 'copy-error')}
              aria-label={`Copy ${asset.symbol} address`}
            >
              {copyState === 'copied' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy address'}</span>
            </button>
          </div>
          {copyState === 'error' ? (
            <p className="copy-error-note">Your browser blocked clipboard access. Select the address above and copy it manually.</p>
          ) : null}
          <div className="network-warning">
            <ShieldAlert size={17} aria-hidden="true" />
            <span>Network matters. Sending a different asset or using the wrong network may permanently lose funds.</span>
          </div>
          <span className="sr-only" role="status" aria-live="polite">
            {copyStatus}
          </span>
        </div>
      </div>

      <div className="donation-panel-footer">
        <span>
          <Clipboard size={15} aria-hidden="true" /> Verify the full address before confirming
        </span>
        <a href={repositoryUrl} target="_blank" rel="noreferrer">
          View the project <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
