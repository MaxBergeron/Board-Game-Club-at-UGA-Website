"use client"
import Link from "next/link";
import Image from "next/image";
import connectMongoDB from "../../config/mongodb";
import { useSession } from "next-auth/react";

const games = [
  {
    id: 1,
    title: "Catan",
    lastPlayed: "October 20, 2026",
    winner: "Alex",
    image: "/catan.jpeg",
  },
  {
    id: 2,
    title: "Codenames",
    lastPlayed: "October 19, 2026",
    winner: "Team Blue",
    image: "/codenames.jpeg",
  },
  {
    id: 3,
    title: "Ticket to Ride",
    lastPlayed: "October 18, 2026",
    winner: "Jordan",
    image: "/ticket_to_ride.jpeg",
  },
];

export default function Home() {
  const {status} = useSession()
  const isLoggedIn = status === "authenticated"
  return (
    <main
      style={{
        minHeight: "100vh",
        background: "#0b1020",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <section
        style={{
          minHeight: "65vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(rgba(11,16,32,0.82), rgba(29,78,216,0.65)), url('/bgc-background.gif') center/cover no-repeat",
          padding: "3rem 2rem",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: "750px" }}>
          <p
            style={{
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#93c5fd",
              fontSize: "0.8rem",
              fontWeight: 700,
            }}
          >
            UGA BOARD GAME COMMUNITY
          </p>

          <h1
            style={{
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              margin: "1rem 0",
              lineHeight: 1.1,
            }}
          >
            Welcome to UGA's Board Game Club
          </h1>

          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: 1.7,
              color: "#dbeafe",
            }}
          >
            Discover our board game collection, explore recent game nights,
            see who played last, and find out who won. Your next favorite
            game starts here!
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
              marginTop: "2rem",
            }}
          >
            <Link
              href="/library"
              style={{
                background: "#facc15",
                color: "#111827",
                padding: "0.9rem 1.5rem",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              Explore Games
            </Link>
            {isLoggedIn && (
            <Link
              href="/activity-log"
              style={{
                border: "1px solid white",
                color: "#fff",
                padding: "0.9rem 1.5rem",
                borderRadius: "999px",
                textDecoration: "none",
                fontWeight: 700,
              }}
            >
              View Activity
            </Link>)}
          </div>
        </div>
      </section>

      <section
        id="games"
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "4rem 2rem",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <p
            style={{
              color: "#93c5fd",
              letterSpacing: "0.2em",
              fontSize: "0.8rem",
              fontWeight: 700,
            }}
          >
            DISCOVER YOUR NEXT FAVORITE
          </p>

          <h2 style={{ fontSize: "2rem", marginBottom: "1rem" }}>
            Our Board Game Collection
          </h2>

          <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
            Check out our featured games and see the latest winners.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(min(100%, 260px), 1fr))",
            gap: "1.5rem",
          }}
        >
          {games.map((game) => (
            <article
              key={game.id}
              style={{
                background: "#172033",
                border: "1px solid #334155",
                borderRadius: "16px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "relative",
                  height: "200px",
                  background: "#1e293b",
                }}
              >
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              <div style={{ padding: "1.5rem" }}>
                <h3 style={{ fontSize: "1.4rem", marginTop: 0 }}>
                  {game.title}
                </h3>

                <p style={{ color: "#cbd5e1", lineHeight: 1.6 }}>
                  Last played: {game.lastPlayed}
                </p>

                <p style={{ color: "#facc15", fontWeight: 700 }}>
                  Winner: {game.winner}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}