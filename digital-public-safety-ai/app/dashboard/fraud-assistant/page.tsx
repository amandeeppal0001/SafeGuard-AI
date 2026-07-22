'use client'

import { useState } from 'react'
import { Shield, Sparkles, ExternalLink, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function FraudAssistantPage() {
  const [loading, setLoading] = useState(true)

  return (
    <div className="space-y-6 text-slate-100 flex flex-col h-[calc(100vh-160px)] min-h-[600px]">
      {/* Header section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800/80 rounded-2xl p-6 shadow-lg flex-shrink-0">
        <div className="absolute right-0 top-0 w-64 h-full bg-indigo-500/5 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                Interactive Assistant
              </span>
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold">
                <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" /> Live System
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center gap-2">
              <Shield className="w-6 h-6 text-indigo-500" />
              AI Cyber Fraud Q&A Assistant
            </h1>
            <p className="text-slate-400 text-xs mt-1 max-w-2xl">
              Consult the AI-powered cybersecurity knowledge base for real-time inquiry, threat classification, and expert mitigation advice.
            </p>
          </div>
          <div>
            <a
              href="https://cyber-fraud-ques-ans.streamlit.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block"
            >
              <Button
                variant="outline"
                className="border-slate-850 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white text-xs font-semibold px-4 py-2 flex items-center gap-2"
              >
                <span>Open in New Tab</span>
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
              <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
              <Shield className="w-4 h-4 text-indigo-400 absolute inset-0 m-auto" />
            </div>
            <div className="text-center">
              <h3 className="font-bold text-white text-sm">Loading Assistant Nodes...</h3>
              <p className="text-xs text-slate-500 mt-1">Securing connection to the Streamlit safety platform</p>
            </div>
          </div>
        )}

        <iframe
          src="https://cyber-fraud-ques-ans.streamlit.app/?embed=true"
          title="Cyber Fraud Q&A Assistant"
          className="w-full h-full border-none"
          onLoad={() => setLoading(false)}
          allow="clipboard-write"
          sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
        />
      </div>
    </div>
  )
}
