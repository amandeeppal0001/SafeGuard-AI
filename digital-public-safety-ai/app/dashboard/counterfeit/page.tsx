'use client'

import { useState } from 'react'
import { ExternalLink, RefreshCw, AlertTriangle, Terminal, Code, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CounterfeitPage() {
  const [isLoading, setIsLoading] = useState(true)
  const [iframeKey, setIframeKey] = useState(0)
  const [showDevTip, setShowDevTip] = useState(false)

  const handleRefresh = () => {
    setIframeKey((prev) => prev + 1)
    setIsLoading(true)
  }

  const appUrl = 'https://counterfeit-indian-currency-notes-all.onrender.com'

  return (
    <div className="space-y-6 text-slate-100 flex flex-col min-h-[85vh]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
            <span className="p-2 bg-amber-600/10 text-amber-400 border border-amber-500/20 rounded-xl">💵</span>
            Counterfeit Currency Agent
          </h1>
          <p className="text-slate-400 text-sm mt-1">
            Module Lead: <strong>Bhumi</strong> • Computer vision scan verifies paper notes, microprint watermarks, and optical signatures.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            onClick={handleRefresh}
            variant="outline"
            className="border-slate-800 text-slate-300 hover:bg-slate-900/60 hover:text-white"
            size="sm"
          >
            <RefreshCw className="w-4 h-4 mr-2" />
            Reload App
          </Button>
          <Button
            onClick={() => window.open(appUrl, '_blank')}
            className="bg-indigo-600 hover:bg-indigo-500 text-white"
            size="sm"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Open Directly
          </Button>
        </div>
      </div>

      {/* Browser Cookie / CORS Notice */}
      <div className="bg-slate-900/40 border border-amber-500/20 rounded-2xl p-5 shadow-lg relative overflow-hidden shrink-0">
        <div className="absolute right-0 top-0 w-32 h-full bg-amber-500/5 rounded-full blur-2xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-xl shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                Iframe File Upload Security Notice
              </h2>
              <p className="text-slate-400 text-xs mt-1 max-w-2xl leading-relaxed">
                Streamlit's file uploader throws an <code className="text-amber-400 font-mono text-[11px] bg-amber-500/10 px-1 py-0.5 rounded">AxiosError 403</code> when embedded in iframes due to modern browser blocking of third-party cookies (SameSite XSRF restrictions). 
              </p>
              <div className="mt-2 flex items-center gap-3">
                <button 
                  onClick={() => window.open(appUrl, '_blank')}
                  className="text-indigo-400 hover:text-indigo-300 text-xs font-bold flex items-center gap-1.5 transition-colors underline"
                >
                  Launch directly in new tab to upload files
                  <ExternalLink className="w-3 h-3" />
                </button>
                <span className="text-slate-600 text-xs">•</span>
                <button 
                  onClick={() => setShowDevTip(!showDevTip)}
                  className="text-slate-400 hover:text-slate-300 text-xs font-semibold flex items-center gap-1 transition-colors underline"
                >
                  {showDevTip ? 'Hide Developer Instructions' : 'Show Admin Fix for Embed View'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Developer Info Section */}
        {showDevTip && (
          <div className="mt-4 border-t border-slate-800/80 pt-4 space-y-3 animate-in fade-in duration-200">
            <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              Streamlit Deployment Configurations (Admin/Dev)
            </h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              To allow users to upload files directly within this portal's iframe, the Streamlit server must disable its cross-origin request verification. Apply one of the following configurations on your Streamlit deployment:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-slate-950 border border-slate-850 p-3.5 rounded-xl space-y-2">
                <span className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
                  <Code className="w-3 h-3 text-emerald-400" /> Option A: config.toml
                </span>
                <p className="text-[10px] text-slate-500 font-sans">Add to <code className="text-indigo-300">.streamlit/config.toml</code>:</p>
                <pre className="text-slate-300 text-[11px] leading-tight select-all">
{`[server]
enableXsrfProtection = false
enableCORS = false`}
                </pre>
              </div>
              <div className="bg-slate-950 border border-slate-850 p-3.5 rounded-xl space-y-2">
                <span className="text-[10px] text-slate-500 uppercase font-bold flex items-center gap-1">
                  <Settings className="w-3 h-3 text-indigo-400" /> Option B: CLI command
                </span>
                <p className="text-[10px] text-slate-500 font-sans">Run or build the app with flags:</p>
                <pre className="text-slate-300 text-[11px] leading-tight select-all">
{`streamlit run app.py \\
  --server.enableXsrfProtection=false \\
  --server.enableCORS=false`}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Frame Container */}
      <div className="flex-1 bg-slate-900/60 border border-slate-800 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col min-h-[500px]">
        {/* Loading Spinner */}
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm z-10">
            <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mb-4" />
            <p className="text-sm font-semibold text-slate-200">Connecting to Intelligence Agent...</p>
            <p className="text-xs text-slate-500 mt-1">Render applications may take a few seconds to spin up.</p>
          </div>
        )}

        {/* Embedded Iframe */}
        <iframe
          key={iframeKey}
          src={`${appUrl}/?embed=true`}
          className="w-full h-full border-0 flex-1 bg-slate-950"
          onLoad={() => setIsLoading(false)}
          allow="camera; microphone; geolocation"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      </div>
    </div>
  )
}
