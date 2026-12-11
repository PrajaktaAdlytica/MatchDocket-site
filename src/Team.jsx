import React, { useEffect } from "react";
import "./team.css";

const people = [
  {
    "name": "Trần Mỹ Dung",
    "role": "Payables research",
    "bio": "Maps recurring invoice exceptions and the judgments a reviewer needs to make before approval.",
    "image": "/team-portraits/tran-my-dung.jpg"
  },
  {
    "name": "Cao Nhật Nam",
    "role": "Evidence engineering",
    "bio": "Connects purchase records, invoice details, and policy references in the sample review.",
    "image": "/team-portraits/cao-nhat-nam.jpg"
  },
  {
    "name": "Vương Thảo My",
    "role": "Product design",
    "bio": "Makes it easier to see who owns an exception, what they reviewed, and what happens next.",
    "image": "/team-portraits/vuong-thao-my.jpg"
  }
];

export function Team() {
  useEffect(() => {
    if (!window.location.hash.endsWith("#team")) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("team")?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team team-matchdocket" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Hải Dương, Vietnam</p>
          <h2 id="team-heading">Meet the MatchDocket team</h2>
          <p>Research, evidence engineering, and design for accounts payable review.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        <p className="portfolio-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
