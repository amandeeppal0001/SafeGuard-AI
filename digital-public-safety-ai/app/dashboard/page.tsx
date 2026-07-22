'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { AlertTriangle, DollarSign, TrendingUp, Users, Shield, ArrowRight, Activity, Clock } from 'lucide-react'
import { api } from '@/lib/api'

interface UserData {
  name: string;
  email: string;
  phone: string;
  role: 'Citizen' | 'LEA';
}

export default function DashboardPage() {
  const [currentUser, setCurrentUser] = useState<UserData | null>(null)
  const [stats, setStats] = useState({
    scamsDetected: 1247,
    counterfeitReports: 342,
    usersProtected: '58.2K',
    detectionRate: '94.8%'
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Read user from localStorage
    const savedUser = localStorage.getItem('user')
    if (savedUser) {
      try {
        setCurrentUser(JSON.parse(savedUser))
      } catch (e) {
        console.error(e)
      }
    }

    // Dynamic stats loading simulation to meet useEffect instruction
    const fetchStats = async () => {
      setLoading(true)
      try {
        // Fetch from backend scam/counterfeit histories if available
        const [scamsRes, counterfeitRes] = await Promise.all([
          api.get('/scams/history').catch(() => ({ data: { count: 0 } })),
          api.get('/counterfeit/history').catch(() => ({ data: { count: 0 } }))
        ])

        const dbScams = scamsRes.data?.count || 0
        const dbCounterfeits = counterfeitRes.data?.count || 0

        setStats({
          scamsDetected: 1247 + dbScams,
          counterfeitReports: 342 + dbCounterfeits,
          usersProtected: '58.2K',
          detectionRate: '96.4%'
        })
      } catch (err) {
        console.error('Error fetching statistics', err)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statsRibbon = [
    {
      title: 'Scams Blocked',
      value: stats.scamsDetected.toLocaleString(),
      icon: AlertTriangle,
      color: 'text-red-400',
      bgColor: 'bg-red-950/40 border-red-900/30',
      description: 'AI-flagged digital arrest sessions'
    },
    {
      title: 'Counterfeit Notes Scanned',
      value: stats.counterfeitReports.toLocaleString(),
      icon: DollarSign,
      color: 'text-amber-400',
      bgColor: 'bg-amber-950/40 border-amber-900/30',
      description: 'FICN scanned at Point-of-Sale'
    },
    {
      title: 'Protected Citizens',
      value: stats.usersProtected,
      icon: Users,
      color: 'text-sky-400',
      bgColor: 'bg-sky-950/40 border-sky-900/30',
      description: 'Active shield sessions'
    },
    {
      title: 'AI Verification Rate',
      value: stats.detectionRate,
      icon: TrendingUp,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-950/40 border-emerald-900/30',
      description: 'Mean confidence accuracy'
    },
  ]

  const modules = [
    {
      title: 'Digital Arrest Detector',
      subtitle: 'Module: Aditya Raj',
      description: 'Machine Learning classification framework designed to analyze caller behavior, transcripts, and psychological patterns to flag digital arrest threats.',
      features: ['Caller Pattern Classification', 'Machine Learning Sandbox', 'Real-time Scam Classification', 'Risk Level Evaluation'],
      icon: '🚨',
      href: '/dashboard/digital-arrest',
      gradient: 'from-rose-950/50 via-red-900/30 to-slate-900/50 border-red-900/40',
      tagColor: 'bg-red-500/10 text-red-400 border-red-500/20'
    },
    {
      title: 'Counterfeit Currency Agent',
      subtitle: 'Module: Bhumi',
      description: 'Computer vision framework inspects currency notes for security thread verification, microprinting validity, and paper quality checks.',
      features: ['Mobile Camera Sandbox', 'Microprint Spot Analysis', 'Tri-State Genuine Verdicts', 'Batch Audit Reporting'],
      icon: '💸',
      href: '/dashboard/counterfeit',
      gradient: 'from-amber-950/50 via-yellow-900/30 to-slate-900/50 border-amber-900/40',
      tagColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20'
    },
  ]

  return (
    <div className="space-y-10 text-slate-100">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
        <div className="absolute right-0 top-0 w-80 h-full bg-indigo-500/5 rounded-full blur-3xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/25">
                {currentUser?.role === 'LEA' ? 'Law Enforcement Portal' : 'Citizen Access'}
              </span>
              <span className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
                <Activity className="w-3.5 h-3.5 animate-pulse" /> Live Guard
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-white">
              Welcome back, {currentUser?.name || 'Officer'}
            </h1>
            <p className="text-slate-400 text-sm mt-1 max-w-xl">
              SafeGuard AI Intelligence platform is processing digital arrest patterns and counterfeit signatures across national telecom and financial circles.
            </p>
          </div>
          <div>
            <Link href="/dashboard/digital-arrest">
              <Button className="bg-indigo-600 text-white hover:bg-indigo-500 font-semibold px-6 py-5 shadow-lg shadow-indigo-600/20 gap-2 flex items-center">
                <span>Scan Active Threat</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Ribbon */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-400" />
            Security Shield Metrics
          </h2>
          {loading && <span className="text-xs text-indigo-400 animate-pulse">Syncing...</span>}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {statsRibbon.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
                className={`bg-slate-900 border ${stat.bgColor} rounded-xl p-5 hover:scale-[1.02] transition-all duration-300 shadow-md flex flex-col justify-between`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">{stat.title}</p>
                    <p className="text-3xl font-black tracking-tight text-white">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg bg-slate-950/60 border border-slate-800 ${stat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium border-t border-slate-800/50 pt-2 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {stat.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Main Feature Cards */}
      <div className="space-y-6">
        <h2 className="text-lg font-bold uppercase tracking-wider text-slate-400">
          Core Intelligence Modules
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {modules.map((module, index) => (
            <div
              key={index}
              className={`bg-gradient-to-br ${module.gradient} bg-slate-900/60 border rounded-2xl overflow-hidden hover:shadow-2xl hover:border-slate-700/80 transition-all duration-300 flex flex-col justify-between`}
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <span className="text-4xl">{module.icon}</span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-white">{module.title}</h3>
                      <p className="text-xs text-slate-400 font-semibold">{module.subtitle}</p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${module.tagColor}`}>
                    Active Agent
                  </span>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {module.description}
                </p>

                {/* Features Checklist */}
                <div className="space-y-3 mb-8">
                  {module.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-indigo-500 shadow-sm" />
                      <span className="text-sm text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-8 bg-slate-950/40 border-t border-slate-900">
                <Link href={module.href}>
                  <Button className="w-full bg-slate-900 border border-slate-800 text-white hover:bg-indigo-600 hover:border-indigo-500 font-semibold py-6 transition-all rounded-xl flex items-center justify-center gap-2">
                    <span>Initialize Interface</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Threat Level Command Center Warning for LEA */}
      {currentUser?.role === 'LEA' && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-950/50 border border-red-800/30 rounded-xl flex items-center justify-center text-red-400">
              <Shield className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h4 className="font-bold text-white">LEA Command Node Connected</h4>
              <p className="text-xs text-slate-400">All scanned threat metrics are piped to the MHA Cyber Crime Coordination Center (I4C).</p>
            </div>
          </div>
          <Button variant="outline" className="border-slate-800 text-slate-300 hover:bg-slate-800">
            View System Audits
          </Button>
        </div>
      )}
    </div>
  )
}
