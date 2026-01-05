'use client'

interface ResultsProps {
  result: {
    disease: string
    confidence: number
    cause: string
    treatment: string[]
    image?: string
  }
  onNewScan: () => void
}

export default function Results({ result, onNewScan }: ResultsProps) {
  return (
    <section className="py-12 px-4 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            Tahlil Natijalari
          </h2>
          <button
            onClick={onNewScan}
            className="bg-primary-600 hover:bg-primary-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors text-sm"
          >
            Yangi tahlil
          </button>
        </div>

        {/* Confidence Badge */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 bg-primary-100 text-primary-800 px-4 py-2 rounded-full">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-semibold">Aniqlik: {result.confidence}%</span>
          </div>
        </div>

        {/* Disease Name */}
        <div className="mb-6 p-6 bg-red-50 border-l-4 border-red-500 rounded-lg">
          <h3 className="text-xl md:text-2xl font-bold text-red-800 mb-2">
            Kasallik: {result.disease}
          </h3>
        </div>

        {/* Cause */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Sababi
          </h3>
          <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-lg">
            {result.cause}
          </p>
        </div>

        {/* Treatment */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Davolash Choralari
          </h3>
          <ul className="space-y-3">
            {result.treatment.map((item, index) => (
              <li key={index} className="flex items-start gap-3 bg-primary-50 p-4 rounded-lg">
                <span className="flex-shrink-0 w-6 h-6 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-semibold">
                  {index + 1}
                </span>
                <span className="text-gray-700 flex-1">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Warning */}
        <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
          <p className="text-sm text-yellow-800">
            <strong>Eslatma:</strong> Bu natijalar AI yordamida olingan. Agar kasallik davom etsa, 
            mutaxassis bilan maslahatlashingiz tavsiya etiladi.
          </p>
        </div>
      </div>
    </section>
  )
}

