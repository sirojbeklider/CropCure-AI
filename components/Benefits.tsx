export default function Benefits() {
  return (
    <section className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
          Iqtisodiy Foyda
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Productivity Increase */}
          <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-center w-20 h-20 bg-primary-600 rounded-full mb-6 mx-auto">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
              Hosildorlik
            </h3>
            <div className="text-center mb-4">
              <span className="text-5xl font-bold text-primary-600">30%</span>
              <span className="text-2xl text-gray-700 ml-2">oshadi</span>
            </div>
            <p className="text-gray-600 text-center">
              Vaqtida kasallikni aniqlash va davolash orqali 
              hosildorlik sezilarli darajada oshadi
            </p>
          </div>

          {/* Cost Reduction */}
          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 shadow-lg">
            <div className="flex items-center justify-center w-20 h-20 bg-green-600 rounded-full mb-6 mx-auto">
              <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-4">
              Xarajatlar
            </h3>
            <div className="text-center mb-4">
              <span className="text-5xl font-bold text-green-600">20%</span>
              <span className="text-2xl text-gray-700 ml-2">kamayadi</span>
            </div>
            <p className="text-gray-600 text-center">
              Aniq diagnostika va samarali davolash orqali 
              keraksiz xarajatlarni kamaytirish mumkin
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-12 bg-primary-600 rounded-2xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">
            Nima uchun CropCure AI?
          </h3>
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div>
              <div className="text-4xl mb-2">⚡</div>
              <p className="font-semibold">Tezkor</p>
              <p className="text-sm text-primary-100 mt-1">Bir necha soniyada natija</p>
            </div>
            <div>
              <div className="text-4xl mb-2">🎯</div>
              <p className="font-semibold">Aniq</p>
              <p className="text-sm text-primary-100 mt-1">95% aniqlik bilan</p>
            </div>
            <div>
              <div className="text-4xl mb-2">💰</div>
              <p className="font-semibold">Tejamkor</p>
              <p className="text-sm text-primary-100 mt-1">Bepul foydalanish</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

