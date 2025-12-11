import { useEffect, useState } from "react";
import { origRewards } from "../content_pages/redeem/RewardsData";
import Login from "./Login";

import HomeIntroLogged from "../content_pages/Home/HomeIntroLogged";
import HomeRewards from "../content_pages/Home/HomeRewards";
import HomeIntroGuest from "../content_pages/Home/HomeIntroGuest";

export default function Home({ isLoggedIn, user }) {
  // quoted text
  const quotes = [
    "We do not inherit the Earth from our ancestors, we borrow it from our children.",
    "Small acts, when multiplied by millions of people, can transform the world.",
    "The greatest threat to our planet is the belief that someone else will save it.",
    "Live simply so others may simply live.",
    "Nature does not hurry, yet everything is accomplished.",
  ];
  const [quote, setQuote] = useState("");

  useEffect(() => {
    const random = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[random]);
  }, []);

  // fallback user for testing
  const fallbackUser = {
    ecoPoints: 1600,
    totalHabits: 42,
    co2Saved: 10.07,
    rewards: 5,
  };
  const activeUser = user || fallbackUser;

  const availableRewards = origRewards
    .filter((r) => activeUser.ecoPoints >= r.points)
    .slice(0, 3);

  const stats = [
    { label: "Total Habits Completed", value: activeUser.totalHabits },
    { label: "CO₂ Saved (kg)", value: activeUser.co2Saved },
    { label: "Eco Points", value: activeUser.ecoPoints },
    { label: "Redeemed Rewards", value: activeUser.rewards },
  ];

  return (
    <section className="min-h-screen px-10 py-10">
      {isLoggedIn && (
        <>
          <HomeIntroLogged stats={stats} quote={quote} />
          <HomeRewards availableRewards={availableRewards} />
        </>
      )}

      {!isLoggedIn && (
        <HomeIntroGuest>
          <Login />
        </HomeIntroGuest>
      )}
    </section>
  );
}