'use client'

import { useState } from 'react'
import Hero from '@/components/Hero'
import Scanner from '@/components/Scanner'
import Results from '@/components/Results'
import Benefits from '@/components/Benefits'
import Contact from '@/components/Contact'

export default function Home() {
  const [scanResult, setScanResult] = useState<any>(null)
  const [isScanning, setIsScanning] = useState(false)

  const handleScanComplete = (result: any) => {
    setScanResult(result)
    setIsScanning(false)
  }

  const handleNewScan = () => {
    setScanResult(null)
    setIsScanning(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-primary-50">
      <Hero />
      
      {!scanResult ? (
        <Scanner 
          onScanComplete={handleScanComplete}
          isScanning={isScanning}
          setIsScanning={setIsScanning}
        />
      ) : (
        <Results 
          result={scanResult}
          onNewScan={handleNewScan}
        />
      )}
      
      <Benefits />
      <Contact />
    </main>
  )
}

