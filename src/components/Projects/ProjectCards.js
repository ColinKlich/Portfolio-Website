import React from "react";
import Button from "react-bootstrap/Button";
import { BsGithub } from "react-icons/bs";
import { CgWebsite } from "react-icons/cg";

function ProjectCards(props) {
  return (
    <div className="project-card">
      <div className="card-content">
        <h3 className="card-title">{props.title}</h3>
        <p className="card-description">{props.description}</p>
        <div className="card-tags">
          {props.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
        <div className="card-actions">
          <Button variant="primary" href={props.ghLink} target="_blank" disabled={!props.ghLink}>
            <BsGithub /> &nbsp;
            {props.isBlog ? "Blog" : "GitHub"}
          </Button>
          {!props.isBlog && props.demoLink && (
            <Button variant="primary" href={props.demoLink} target="_blank" disabled={!props.demoLink}>
              <CgWebsite /> &nbsp;
              {"Demo"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
export default ProjectCards;