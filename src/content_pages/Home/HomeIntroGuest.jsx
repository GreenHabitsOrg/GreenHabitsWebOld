export default function HomeIntroGuest({ children }) {
  return (
    <div className="flex flex-col lg:flex-row items-center justify-center min-h-[80vh] max-w-6xl mx-auto px-6">
      {/* text for guests */}
      <div className="w-full lg:w-3/4 text-left mb-10 lg:mb-0">
        <h1 className="text-3xl md:text-5xl font-bold text-darkgreen mb-4 leading-tight">
          Build Sustainable Habits 🌱
        </h1>
        <p className="text-darkgreen text-base md:text-lg mb-6 max-w-2xl">
          Track your eco-friendly actions and make sustainability a part of your
          lifestyle. Every small effort counts — together, we make a greener
          world!
        </p>
        <p className="text-darkgreen text-base md:text-lg mb-6 max-w-lg">
          Stay motivated and track your eco-friendly activities every day.
          Together we can make small changes that lead to a big impact 🌍.
        </p>
      </div>

      {/* login form */}
      <div className="w-full lg:w-1/4">
        {children}
      </div>
    </div>
  );
}