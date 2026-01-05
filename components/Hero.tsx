export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-primary-600 to-primary-800 text-white py-16 md:py-24 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
          CropCure AI
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-primary-100">
          Hosilni himoya qiling
        </p>
        <p className="text-lg md:text-xl text-primary-200 max-w-2xl mx-auto">
          Sun'iy intellekt yordamida o'simliklar kasalliklarini aniqlang va 
          samarali davolash choralarini bilib oling
        </p>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-400 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary-300 rounded-full opacity-20 blur-3xl"></div>
      </div>
    </section>
  )
}

