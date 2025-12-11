export default function HomeIntroLogged({ stats, quote }) {
  return (
    <>
      {/* main title + text (logged in) */}
      <div className="text-center max-w-4xl mx-auto mt-16 mb-16">
        <h1 className="text-3xl md:text-5xl font-bold text-darkgreen mb-6 leading-tight">
          Build Sustainable Habits 🌱
        </h1>
        <p className="text-darkgreen text-base md:text-lg">
          Track your eco-friendly actions and make sustainability a part of your
          lifestyle. Every small effort counts — together, we make a greener
          world!
        </p>
      </div>

      {/* stats card */}
      <div className="bg-bigbox rounded-3xl shadow-xl p-10 max-w-6xl mx-auto border border-smallbox mb-12">
        <h2 className="text-2xl font-bold text-darkgreen mb-8 text-center">
          Your Eco Stats
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-beige rounded-2xl shadow-md p-6 text-center border border-smallbox"
            >
              <h3 className="text-lg font-semibold text-darkgreen mb-2">
                {stat.label}
              </h3>
              <p className="text-3xl font-bold text-darkgreen">
                {stat.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* quote card */}
      <div className="bg-bigbox rounded-3xl shadow-xl p-10 max-w-6xl mx-auto border border-smallbox mb-12 text-center">
        <h2 className="text-2xl font-bold text-darkgreen mb-6">
          Eco Inspiration
        </h2>
        <p className="italic text-darkgreen text-lg">“{quote}”</p>
      </div>
    </>
  );
}