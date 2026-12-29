import React, { useState } from "react";
import "../stylesheets/experience.css";
import { Position } from "../constants/experience.js";
import { MdArrowOutward, MdKeyboardArrowDown } from "react-icons/md";

const Experience = () => {
  const [expanded, setExpanded] = useState(false);
  const companies = Object.entries(Position);
  const frameworkCount = new Set(
    companies.flatMap(([, company]) => company.technologies),
  ).size;

  return (
    <section id="experience">
      <div className="container experience__container">
        <div className="experience_header">
          <div>
            <div className="section_tag">
              <span>Career in numbers</span>
            </div>
            <h2>Experience at a glance</h2>
          </div>
          <p>
            A quick look at the impact, tools, and work behind my development
            journey.
          </p>
        </div>

        <div className="stats_grid">
          <article className="stat_card stat_card--accent">
            <strong>30+</strong>
            <span>Successful Projects</span>
            <div className="stat_tags" aria-hidden="true">
              <i>Web Applications</i>
              <i>Mobile Apps</i>
              <i>AI</i>
              <i>Enterprise Systems</i>
            </div>
          </article>
          <article className="stat_card stat_card--dark">
            <strong>06+</strong>
            <span>Years of Experience</span>
            <div className="experience_visual" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </article>
          <article className="stat_card">
            <strong>{frameworkCount}+</strong>
            <span>Frameworks &amp; Tools</span>
            <div className="orbit_visual" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </article>
        </div>

        <button
          className={`experience_toggle ${expanded ? "is-open" : ""}`}
          type="button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          <span>
            {expanded ? "Hide detailed experience" : "View detailed experience"}
          </span>
          <MdKeyboardArrowDown />
        </button>

        <div className={`experience_details ${expanded ? "is-open" : ""}`}>
          {companies.map(([period, company]) => (
            <article className="experience_item" key={period}>
              <div className="experience_period">
                {period.replace(/\n/g, " • ")}
              </div>
              <div className="experience_copy">
                <a
                  href={company.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <h3>
                    {company.company} <MdArrowOutward />
                  </h3>
                </a>
                {company.positions.map((position, index) => (
                  <div className="position" key={index}>
                    <h4>{position.position}</h4>
                    <ul>
                      {position.description.map((description, descIndex) => (
                        <li key={descIndex}>{description}</li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="experience_tech">
                  {company.technologies.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
