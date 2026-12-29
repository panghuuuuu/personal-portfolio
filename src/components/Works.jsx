import React, { useEffect, useState } from "react";
import "../stylesheets/works.css";
import { MdArrowOutward, MdChevronLeft, MdChevronRight } from "react-icons/md";
import { Projects } from "../constants/projects";

const Works = () => {
  const projects = Object.entries(Projects);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState("next");

  const move = (nextDirection) => {
    setDirection(nextDirection);
    setActiveIndex((current) =>
      nextDirection === "next"
        ? (current + 1) % projects.length
        : (current - 1 + projects.length) % projects.length,
    );
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setDirection("next");
      setActiveIndex((current) => (current + 1) % projects.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [projects.length]);

  const [key, project] = projects[activeIndex];
  const liveSite = project.live_site?.trim();
  const githubLink = project.github_link?.trim();
  const link = liveSite || githubLink;

  return (
    <section id="works">
      <div className="section_header">
        <div className="section_tag">
          <span>Web Development</span>
        </div>
        <div className="section_description">
          <h2>Innovative Web App Solutions</h2>
          <p>
            Purpose-built digital experiences, from polished interfaces to
            scalable systems.
          </p>
        </div>
      </div>
      <div className="carousel_shell">
        <div className={`project_slide slide-${direction}`} key={key}>
          <div className="project_visual">
            <img src={project.image} className="project_img" alt={key} />
            <div className="project_index">0{activeIndex + 1}</div>
          </div>
          <div className="project_details">
            <h3 className="project_title">
              {link && (
                <a href={link} rel="noreferrer" target="_blank">
                  {key} <MdArrowOutward />
                </a>
              )}
              {!link && <span>{key}</span>}
            </h3>
            <p className="project_desc">{project.description}</p>
            <div className="tech_items">
              {project.technologies.map((item) => (
                <span key={item} className="tech">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="carousel_controls">
          <button
            type="button"
            aria-label="Previous project"
            onClick={() => move("prev")}
          >
            <MdChevronLeft />
          </button>
          <div className="carousel_dots" aria-label="Choose project">
            {projects.map(([,], index) => (
              <button
                type="button"
                key={index}
                className={index === activeIndex ? "active" : ""}
                aria-label={`Show project ${index + 1}`}
                onClick={() => {
                  setDirection(index > activeIndex ? "next" : "prev");
                  setActiveIndex(index);
                }}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Next project"
            onClick={() => move("next")}
          >
            <MdChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Works;
