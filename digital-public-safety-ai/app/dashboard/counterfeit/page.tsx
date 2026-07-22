'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Upload, CheckCircle, XCircle, RotateCcw, Camera, ShieldAlert, Sparkles, Sliders, History } from 'lucide-react'
import { api } from '@/lib/api'

interface ScanResult {
  _id: string;
  imageUrl: string;
  validationState: 'YES' | 'NO' | 'RETAKE';
  detectedFeatures: {
    securityThread: boolean;
    watermark: boolean;
    microprinting: boolean;
    colorShiftInk: boolean;
    paperQuality: boolean;
  };
  confidence: number;
  denomination: string;
  currency: string;
  createdAt: string;
}

export default function CounterfeitPage() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)
  const [history, setHistory] = useState<ScanResult[]>([])
  
  // Camera Sandbox States
  const [useCamera, setUseCamera] = useState(false)
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Fetch initial scan history from DB
    fetchHistory()
    return () => {
      stopCamera()
    }
  }, [])

  const fetchHistory = async () => {
    try {
      const response = await api.get('/counterfeit/history')
      setHistory(response.data.data || [])
    } catch (err) {
      console.error('Error fetching history:', err)
    }
  }

  // Camera Sandbox Helpers
  const startCamera = async () => {
    try {
      setUseCamera(true)
      setSelectedFile(null)
      setPreview(null)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: 1280, height: 720 },
        audio: false
      })
      setCameraStream(stream)
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (err) {
      console.warn('Environment camera not accessible, trying default camera', err)
      try {
        const fallbackStream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false
        })
        setCameraStream(fallbackStream)
        if (videoRef.current) {
          videoRef.current.srcObject = fallbackStream
        }
      } catch (fallbackErr) {
        alert('Could not access camera device. Please use upload files.')
        setUseCamera(false)
      }
    }
  }

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((track) => track.stop())
      setCameraStream(null)
    }
    setUseCamera(false)
  }

  const capturePhoto = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas')
      canvas.width = videoRef.current.videoWidth || 640
      canvas.height = videoRef.current.videoHeight || 480
      const ctx = canvas.getContext('2d')
      if (ctx) {
        // Draw video frame to canvas
        ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height)
        canvas.toBlob((blob) => {
          if (blob) {
            const capturedFile = new File([blob], `captured-currency-${Date.now()}.jpg`, { type: 'image/jpeg' })
            setSelectedFile(capturedFile)
            setPreview(canvas.toDataURL('image/jpeg'))
            stopCamera()
          }
        }, 'image/jpeg')
      }
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setSelectedFile(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      setUseCamera(false)
    }
  }

  const analyzeImage = async () => {
    if (!selectedFile) return

    setIsAnalyzing(true)
    const formData = new FormData()
    formData.append('image', selectedFile)

    try {
      const response = await api.post('/counterfeit/scan', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      setScanResult(response.data.data)
      fetchHistory() // Refresh the log history
    } catch (err) {
      console.error(err)
      alert('Error during currency scan verification.')
    } finally {
      setIsAnalyzing(false)
    }
  }

  const retake = () => {
    setScanResult(null)
    setSelectedFile(null)
    setPreview(null)
    setUseCamera(false)
  }

  return (
    <div className="space-y-8 text-slate-100">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white flex items-center gap-3">
          <span className="p-2 bg-amber-600/10 text-amber-400 border border-amber-500/20 rounded-xl">💵</span>
          Counterfeit Currency Agent
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          Module Lead: <strong>Bhumi</strong> • Computer vision scan verifies paper notes, microprint watermarks, and optical signatures.
        </p>
      </div>

      {/* Core Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* INPUT PANEL: Camera Sandbox / Drag & Drop */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl relative overflow-hidden">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Camera className="w-5 h-5 text-indigo-400" />
                Image Acquisition Sandbox
              </span>
              {!scanResult && (
                <div className="flex gap-2">
                  <Button
                    onClick={() => {
                      if (useCamera) stopCamera();
                      else startCamera();
                    }}
                    className={`text-xs py-1 px-3 h-auto ${
                      useCamera
                        ? 'bg-rose-600 hover:bg-rose-500 text-white'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    }`}
                  >
                    {useCamera ? 'Turn Off Camera' : 'Activate Camera'}
                  </Button>
                </div>
              )}
            </h2>

            {/* Sandbox viewport */}
            {!scanResult ? (
              <div className="space-y-4">
                {useCamera ? (
                  <div className="w-full h-80 bg-slate-950 rounded-xl relative border-2 border-indigo-500 overflow-hidden flex items-center justify-center">
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    
                    {/* Currency Guide Frame */}
                    <div className="absolute inset-8 border border-white/30 rounded-lg pointer-events-none flex items-center justify-center">
                      <div className="w-64 h-28 border-2 border-dashed border-indigo-400/80 rounded-md flex items-center justify-center bg-indigo-500/5">
                        <span className="text-[10px] text-indigo-200 uppercase tracking-widest font-black">Align Bank Note Here</span>
                      </div>
                    </div>

                    <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                      <Button
                        onClick={capturePhoto}
                        className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-full p-4 h-auto shadow-lg shadow-indigo-600/30 flex items-center justify-center"
                      >
                        <Camera className="w-6 h-6" />
                      </Button>
                    </div>
                  </div>
                ) : preview ? (
                  <div className="space-y-4">
                    <div className="relative w-full h-80 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center">
                      <img
                        src={preview}
                        alt="Captured Currency preview"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex gap-4">
                      <Button
                        onClick={analyzeImage}
                        disabled={isAnalyzing}
                        className="flex-1 bg-indigo-600 text-white hover:bg-indigo-500 py-6 text-base font-bold transition-all shadow-md shadow-indigo-600/10"
                      >
                        {isAnalyzing ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                            Analyzing Note Fibers...
                          </>
                        ) : (
                          'Verify Bank Note'
                        )}
                      </Button>
                      <Button
                        onClick={retake}
                        variant="outline"
                        className="border-slate-800 text-slate-400 hover:bg-slate-950 px-6 py-6"
                      >
                        Retake
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-80 border-2 border-dashed border-slate-800 bg-slate-950 hover:bg-slate-900 rounded-xl flex flex-col items-center justify-center text-center p-8 cursor-pointer transition-all"
                  >
                    <Upload className="w-10 h-10 text-indigo-400 mb-4 animate-pulse" />
                    <p className="font-bold text-white text-sm">Drag & Drop Currency Note Image</p>
                    <p className="text-xs text-slate-500 mt-2 max-w-xs">
                      Drop a JPG, PNG or WebP note image here, or tap to choose files from device.
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                    />
                  </div>
                )}
              </div>
            ) : (
              /* Verification Complete - Output Panel Reset CTA */
              <div className="p-4 bg-slate-950/60 border border-slate-850 rounded-xl flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-white text-sm">Currency note analysis complete</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Ready to verification audit of a new note.</p>
                </div>
                <Button
                  onClick={retake}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs py-2 px-4 h-auto"
                >
                  Scan Another Note
                </Button>
              </div>
            )}
          </div>

          {/* Verification Audit Guidelines */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h3 className="font-bold text-white flex items-center gap-2 text-sm uppercase tracking-wider mb-4">
              <Sliders className="w-4 h-4 text-indigo-400" />
              FICN Signature Parameters Check
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-400">
              <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-850/60">
                <span className="font-bold text-slate-200 block mb-1">Watermark (Gandhiji Portrait)</span>
                A sharp multi-directional light profile located in the white field panel.
              </div>
              <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-850/60">
                <span className="font-bold text-slate-200 block mb-1">Security Thread</span>
                Color-shift thread shifting from green to blue when titled under light.
              </div>
              <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-850/60">
                <span className="font-bold text-slate-200 block mb-1">Microprinting Checks</span>
                Sharp text 'RBI' and '500' legible only under microscopic zoom.
              </div>
              <div className="p-3 bg-slate-950/40 rounded-xl border border-slate-850/60">
                <span className="font-bold text-slate-200 block mb-1">Paper Latency</span>
                Standard cotton rag latency. Fakes have standard starch profiles.
              </div>
            </div>
          </div>
        </div>

        {/* OUTPUT PANEL: Tri-State Verdict UI */}
        <div className="space-y-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-lg font-bold text-white mb-4">Verification Report</h2>
            
            {scanResult ? (
              <div className="space-y-6">
                
                {/* 1. YES (Genuine Note) */}
                {scanResult.validationState === 'YES' && (
                  <div className="bg-emerald-950/40 border border-emerald-900/40 rounded-xl p-5 text-center space-y-4">
                    <div className="w-12 h-12 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-emerald-400">YES (Genuine Note)</h3>
                      <p className="text-xs text-slate-400 mt-1">Authentic {scanResult.denomination} signature verified</p>
                    </div>

                    <div className="border-t border-emerald-900/30 pt-3 text-left space-y-2">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Features Passed:</span>
                      
                      {[
                        { key: 'securityThread', label: 'Color-Shift Security Thread' },
                        { key: 'watermark', label: 'Gandhiji Portrait Watermark' },
                        { key: 'microprinting', label: 'RBI Microprint Text' },
                        { key: 'colorShiftInk', label: 'Green-to-Blue Color Shift Ink' },
                        { key: 'paperQuality', label: 'Cotton Latency Thread Profile' }
                      ].map((item) => (
                        <div key={item.key} className="flex items-center gap-2 text-xs text-emerald-200">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. NO (Counterfeit Detected) */}
                {scanResult.validationState === 'NO' && (
                  <div className="bg-red-950/40 border border-red-900/40 rounded-xl p-5 text-center space-y-4 animate-pulse">
                    <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 text-red-400 rounded-full flex items-center justify-center mx-auto">
                      <ShieldAlert className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-red-400">NO (Counterfeit Note)</h3>
                      <p className="text-xs text-slate-400 mt-1">High-Risk Fake Signature Flagged</p>
                    </div>

                    <div className="border-t border-red-900/30 pt-3 text-left space-y-2">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Failed Security Signatures:</span>
                      
                      {[
                        { key: 'securityThread', label: 'Color-Shift Security Thread' },
                        { key: 'watermark', label: 'Gandhiji Portrait Watermark' },
                        { key: 'microprinting', label: 'RBI Microprint Text' },
                        { key: 'colorShiftInk', label: 'Green-to-Blue Color Shift Ink' },
                        { key: 'paperQuality', label: 'Cotton Latency Thread Profile' }
                      ].map((item) => {
                        const passed = scanResult.detectedFeatures[item.key as keyof typeof scanResult.detectedFeatures]
                        return (
                          <div key={item.key} className={`flex items-center gap-2 text-xs ${passed ? 'text-emerald-400/80' : 'text-red-300'}`}>
                            {passed ? (
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                            ) : (
                              <XCircle className="w-3.5 h-3.5 text-red-500" />
                            )}
                            <span>{item.label}</span>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* 3. RETAKE */}
                {scanResult.validationState === 'RETAKE' && (
                  <div className="bg-amber-950/40 border border-amber-900/40 rounded-xl p-5 text-center space-y-4">
                    <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto">
                      <RotateCcw className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-amber-400">RETAKE REQUIRED</h3>
                      <p className="text-xs text-slate-400 mt-1">Blurry image, glare, or poor lighting.</p>
                    </div>
                    
                    <Button
                      onClick={retake}
                      className="w-full bg-amber-600 hover:bg-amber-500 text-white font-bold py-2 text-xs"
                    >
                      Re-scan Camera View
                    </Button>
                  </div>
                )}

                {/* Confidence & Details */}
                <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 space-y-3">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase font-semibold">AI Confidence Score</span>
                    <p className="text-lg font-black text-white">{scanResult.confidence}%</p>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        scanResult.validationState === 'YES'
                          ? 'bg-emerald-500'
                          : scanResult.validationState === 'NO'
                            ? 'bg-red-500'
                            : 'bg-amber-500'
                      }`}
                      style={{ width: `${scanResult.confidence}%` }}
                    />
                  </div>
                </div>

              </div>
            ) : (
              <div className="text-center py-16 text-slate-500">
                <Upload className="w-12 h-12 text-slate-700 mx-auto mb-4" />
                <p className="font-bold text-slate-400">Awaiting scan submission</p>
                <p className="text-xs mt-1 text-slate-600">Provide a note image in the sandbox frame to view authenticity reports.</p>
              </div>
            )}

          </div>
        </div>

      </div>

      {/* History log ledger */}
      {history.length > 0 && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl">
          <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-400" />
            Verification History Ledger
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-850 text-slate-400">
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Note ID</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Verification Date</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Denomination</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Verdict Status</th>
                  <th className="py-3 px-4 font-bold uppercase tracking-wider">Confidence Level</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-850/60">
                {history.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-950/40 text-slate-300">
                    <td className="py-3.5 px-4 font-mono font-bold text-[10px] text-indigo-400">{item._id}</td>
                    <td className="py-3.5 px-4">{new Date(item.createdAt).toLocaleString()}</td>
                    <td className="py-3.5 px-4 font-bold text-slate-200">{item.denomination} {item.currency}</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black border uppercase ${
                        item.validationState === 'YES'
                          ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                          : item.validationState === 'NO'
                            ? 'bg-red-500/10 text-red-400 border-red-500/20'
                            : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                      }`}>
                        {item.validationState === 'YES' ? 'GENUINE' : item.validationState === 'NO' ? 'COUNTERFEIT' : 'RETAKE'}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-slate-200">{item.confidence}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  )
}

function imageName(file: File | null) {
  if (!file) return null
  return file.name
}
