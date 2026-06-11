import React, { useState, useEffect, useCallback } from 'react';
import { 
  isConnected, 
  requestAccess, 
  getNetwork,
  getAddress,
} from '@stellar/freighter-api';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertTriangle, 
  ExternalLink, 
  Globe, 
  Coins, 
  Download, 
  Sparkles, 
  History,
  Key,
  Info
} from 'lucide-react';
import '../App.css';

// Constants for Horizon Endpoints
const HORIZON_ENDPOINTS = {
  PUBLIC: 'https://horizon.stellar.org',
  TESTNET: 'https://horizon-testnet.stellar.org',
};

export function WalletPage() {
  // Connection states
  const [hasFreighter, setHasFreighter] = useState(false);
  const [isConnectedWallet, setIsConnectedWallet] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [network, setNetwork] = useState('TESTNET'); // Default to TESTNET
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectionError, setConnectionError] = useState('');

  // Account details states
  const [balance, setBalance] = useState('0.0000');
  const [isLoadingBalance, setIsLoadingBalance] = useState(false);
  const [isAccountUnfunded, setIsAccountUnfunded] = useState(false);
  const [isFunding, setIsFunding] = useState(false);
  const [fundingMessage, setFundingMessage] = useState('');

  // Transaction history states
  const [transactions, setTransactions] = useState([]);
  const [isLoadingTx, setIsLoadingTx] = useState(false);
  const [copied, setCopied] = useState(false);

 async function connectWallet(){
    setIsConnecting(true);
    const connected = await isConnected();
    setHasFreighter(connected);

    if(!connected) {
      setConnectionError('Freighter wallet not detected. Please install the Freighter extension and try again.');
      return;
    }

    const access = await requestAccess();
    const address = await getAddress();
    const network = await getNetwork();

    setIsConnectedWallet(true);
    setWalletAddress(address);
    setNetwork(network);

  }


  return (
    <div className="app-container">
      {/* Dashboard Header */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">
            <Coins size={22} className="animate-pulse-glow" />
          </div>
          <div>
            <h1>Freighter Portal</h1>
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Stellar Dashboard</span>
          </div>
        </div>

        <div className="header-actions">
          {isConnectedWallet && (
            <div className="status-pill">
              <span className={`status-dot connected`}></span>
              <span className={`network-badge ${network.toLowerCase()}`}>
                {network}
              </span>
            </div>
          )}
          {isConnectedWallet ? (
            <button className="btn btn-secondary" >
              Disconnect
            </button>
          ) : (
            <button 
              className="btn btn-primary" 
              onClick={connectWallet}
              disabled={isConnecting}
            >
             {isConnecting ?(
                <>
                  <div className="spinner"></div>
                  <span>Connecting...</span>
                </>
             ):(
                <>
                  <Wallet size={16} />
                  <span>Connect Freighter</span>
                </>
            )}
          
            </button>
       )}
        </div>
      </header>

      {/* Main Grid content */}
      <main className="dashboard-grid">
        
        {/* Left Side: Connection & Balance Cards */}
        <section className="dashboard-sidebar">
          
          {/* Connection Error Message */}
        
            <div className="alert-card error animate-fade-in">
              <AlertTriangle size={20} style={{ flexShrink: 0 }} />
              <div>{connectionError}</div>
            </div>
       

          {/* Wallet Info Details */}
          <div className="glass-card wallet-card animate-fade-in">
            <h2 className="card-title">
              <Wallet size={16} />
              Wallet Account
            </h2>
            
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center', textAlign: 'center', padding: '16px 0' }}>
                <div style={{ padding: '16px', borderRadius: '50%', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border)' }}>
                  <Wallet size={32} style={{ color: 'var(--text-muted)' }} />
                </div>
                {!isConnectedWallet && (
                  <div>
                    <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>Wallet Disconnected</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Connect Freighter Wallet to view credentials.</p>
                  </div>
                )}
                {!hasFreighter && (
                  <a 
                    href="https://www.freighter.app/" 
                    target="_blank" 
                    rel="noreferrer"
                    className="btn btn-secondary" 
                    style={{ fontSize: '13px', width: '100%' }}
                  >
                    <Download size={14} />
                    Install Freighter Wallet
                  </a>
                )}
              </div>
            
               {isConnectedWallet && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', color: 'var(--text-secondary)', fontWeight: '500' }}>Stellar Address</label>
                  <div className="address-box">
                    <span className="address-text">{walletAddress}</span>
                    <button 
                      className={`btn-icon-only ${copied ? 'copied' : ''}`}
                  
                      title="Copy Address"
                    >
                      {copied ? <Check size={14} /> : <Copy size={14} />}
                    </button>
                  </div>
                </div>
                    )}
                    <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Network Connection</span>
                    <span style={{ fontWeight: '500', color: network === 'PUBLIC' ? 'var(--success)' : 'var(--warning)' }}>
                      {network === 'PUBLIC' ? 'Public / Mainnet' : 'Testnet'}
                    </span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                    <span style={{ color: 'var(--text-secondary)' }}>Extension Status</span>
                    <span style={{ color: 'var(--success)', fontWeight: '500' }}>Detected & Connected</span>
                  </div>
                </div>

                <div className="action-row" style={{ marginTop: '8px' }}>
                  <button className="btn btn-secondary" >
                    <RefreshCw size={14} />
                    Sync Wallet
                  </button>
                  <a 
                    href={`https://stellar.expert/explorer/${network === 'PUBLIC' ? 'public' : 'testnet'}/account/${walletAddress}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    <ExternalLink size={14} />
                    Explorer
                  </a>
                </div>
              </>
          
            </div>

          {/* Balance Card */}
          <div className="glass-card balance-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <h2 className="card-title">
              <Globe size={16} />
              Stellar Asset Balance
            </h2>

           
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 0', gap: '12px' }}>
                <div className="spinner spinner-lg"></div>
                <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Fetching assets...</span>
              </div>
           
              <>
                <div style={{ display: 'flex', alignItems: 'baseline' }}>
                  <span className="balance-value">{isConnectedWallet ? balance : '0.0000'}</span>
                  <span className="balance-symbol">XLM</span>
                </div>
                <p className="balance-sub">Native currency of the Stellar network</p>

           
                  <div className="glass-card faucet-card animate-fade-in">
                    <p className="faucet-desc">
                      <strong>Unfunded Account:</strong> This address is not yet active on the {network.toLowerCase()} ledger. 
                      {network === 'TESTNET' ? (
                        " Send test tokens using the Friendbot faucet below."
                      ) : (
                        " To activate it, send at least 1 XLM to this address from another wallet."
                      )}
                    </p>
                    
                    {network === 'TESTNET' && (
                      <button 
                        className="btn btn-primary" 
                        style={{ width: '100%', background: 'linear-gradient(135deg, #f59e0b, #d97706)', boxShadow: '0 4px 12px rgba(245, 158, 11, 0.2)' }}
                     
                        disabled={isFunding}
                      >
                            <div className="spinner"></div>
                            <span>Funding Account...</span>

                       
                      
                            <Sparkles size={14} />
                            <span>Request Friendbot XLM</span>
                    
                        
                      </button>
                    )}

                  
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', marginTop: '12px', color: 'var(--warning)' }}>
                        <Info size={14} />
                        <span>{fundingMessage}</span>
                      </div>
           
                  </div>
            
              </>
      
          </div>
        </section>

        {/* Right Side: Operations/Transactions List */}
        <section className="glass-card history-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="history-header">
            <h2 className="card-title" style={{ marginBottom: 0 }}>
              <History size={16} />
              Recent Operations
            </h2>
          
              <div className="history-actions">
                <button 
                  className="btn-icon-only" 
                
                  disabled={isLoadingTx}
                  title="Reload Transactions"
                >
                  <RefreshCw size={14} className={isLoadingTx ? 'spinner' : ''} />
                </button>
              </div>
       
          </div>

       
            <div className="empty-state">
              <Wallet className="empty-icon" />
              <h3>Connect Wallet to View History</h3>
              <p>Once you authorize your Freighter wallet, your recent ledger activity will populate here.</p>
            </div>
        
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, gap: '16px' }}>
              <div className="spinner spinner-lg"></div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Loading ledger operations...</p>
            </div>
        
            <div className="empty-state">
              <History className="empty-icon" />
              <h3>No Operations Found</h3>
              <p>
               
              </p>
            </div>
       
            <div className="table-container">
              <table className="tx-table">
                <thead>
                  <tr>
                    <th>Type / Detail</th>
                    <th>Amount</th>
                    <th>Date / Time</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="tx-row">
                      <td>
                        <div className="operation-type-cell">
                          <div className={`op-icon-wrapper ${tx.flow}`}>
                            {tx.flow === 'in' ? (
                              <ArrowDownLeft size={16} />
                            ) : tx.flow === 'out' ? (
                              <ArrowUpRight size={16} />
                            ) : tx.flow === 'setup' ? (
                              <Key size={16} />
                            ) : (
                              <Info size={16} />
                            )}
                          </div>
                          <div className="op-details">
                            <span className="op-title">{tx.type}</span>
                            <span className="op-subtitle">{tx.detailText}</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        {tx.amount !== null ? (
                          <span className={`tx-amount ${tx.flow === 'in' || tx.type === 'Account Created' ? 'positive' : tx.flow === 'out' ? 'negative' : ''}`}>
                            {tx.flow === 'in' || tx.type === 'Account Created' ? '+' : tx.flow === 'out' ? '-' : ''}
                            {tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })} {tx.asset}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>—</span>
                        )}
                      </td>
                      <td>
                        <span className="tx-time">{tx.timestamp}</span>
                      </td>
                      <td>
                        <a 
                          href={`https://stellar.expert/explorer/${network === 'PUBLIC' ? 'public' : 'testnet'}/tx/${tx.hash}`}
                          target="_blank" 
                          rel="noreferrer"
                          className="btn-icon-only"
                          title="View on Explorer"
                        >
                          <ExternalLink size={12} />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
     
        </section>
      </main>

      {/* Footer credits */}
      {/* <footer className="app-footer">
        <p>Built as a self-contained Freighter Wallet client integration.</p>
        <p style={{ fontSize: '11px' }}>
          Stellar Horizon network endpoints accessed directly from the client. No private keys are ever stored or transmitted.
        </p>
      </footer> */}
    </div>
  );
}


