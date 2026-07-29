'use client'

import { useState } from 'react'
import { Shield, Sparkles, ExternalLink, Loader2, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function DigitalArrestPage() {
  const [loading, setLoading] = useState(true)
  const [iframeKey, setIframeKey] = useState(0)

  const handleRefresh = () => {
    setIframeKey((prev) => prev + 1)
    setLoading(true)
  }

  const appUrl = 'https://scam-detector-jga6.onrender.com'

  return (
    <div className="space-y-6 text-slate-100 flex flex-col h-[calc(100vh-160px)] min-h-[600px]">
      {/* Header section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-rose-950/40 to-slate-900 border border-slate-800/80 rounded-2xl p-6 shadow-lg flex-shrink-0">
        <div className="absolute right-0 top-0 w-64 h-full bg-rose-500/5 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                Machine Learning Detector
              </span>
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" /> Live Analysis
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Shield className="w-6 h-6 text-rose-500" />
              Digital Arrest Scam Detector
            </h1>
            <p className="text-slate-400 text-xs mt-1 max-w-2xl">
              An advanced Machine Learning system that classifies text and call scripts to identify potential digital arrest scam patterns.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={handleRefresh}
              variant="outline"
              className="border-slate-850 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white text-xs font-semibold px-4 py-2 flex items-center gap-2"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reload App</span>
            </Button>
            <a
              href={appUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button
                className="bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold px-4 py-2 flex items-center gap-2"
              >
                <span>Open Web App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Frame Container */}
      <div className="flex-1 relative bg-slate-950/40 border border-slate-800/60 rounded-2xl overflow-hidden shadow-2xl">
        {loading && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4 z-20">
            <div className="relative">
              <Loader2 className="w-10 h-10 text-rose-500 animate-spin" />
              <Shield className="w-4 h-4 text-rose-400 absolute inset-0 m-auto" />
            </div>
            <div className="text-center">
              <h3 className="font-bold text-white text-sm">Loading ML Model Sandbox...</h3>
              <p className="text-xs text-slate-500 mt-1">Connecting securely to the digital arrest classification server</p>
              <p className="text-[10px] text-slate-600 mt-1">Render applications may take a few seconds to spin up.</p>
            </div>
          </div>
        )}

        <iframe
          key={iframeKey}
          src={`${appUrl}/?embed=true`}
          title="Digital Arrest Scam Detector"
          className="w-full h-full border-none bg-slate-950"
          onLoad={() => setLoading(false)}
          allow="clipboard-write"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      </div>
    </div>
  )
}
