import { Link } from "react-router-dom";

export default function HomeRewards({ availableRewards }) {
  return (
    <div className="bg-bigbox rounded-3xl shadow-xl p-10 max-w-6xl mx-auto border border-smallbox mb-12">
      <h2 className="text-2xl font-bold text-darkgreen mb-8 text-center">
        Rewards You Can Redeem 🎁
      </h2>

      {availableRewards.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {availableRewards.map((reward, idx) => (
              <div
                key={idx}
                className="bg-beige rounded-xl shadow-md p-6 border border-smallbox flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{reward.icon}</span>
                  <span className="text-lg font-semibold text-darkgreen">
                    {reward.name}
                  </span>
                </div>
                <p className="text-sm text-darkgreen mb-4">
                  {reward.description}
                </p>
                <p className="text-base font-bold text-darkgreen">
                  {reward.points} points
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/redeem"
              className="inline-block bg-darkgreen text-beige font-semibold px-6 py-2.5 rounded-xl shadow-md hover:opacity-90 transition"
            >
              <p className="text-center text-beige font-medium">
                See all rewards
              </p>
            </Link>
          </div>
        </>
      ) : (
        <p className="text-center text-darkgreen font-medium">
          You don't have enough points to claim a reward at the moment.
        </p>
      )}
    </div>
  );
}