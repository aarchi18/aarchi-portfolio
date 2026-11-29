
const skills = [
  { name: "HTML", category: "WEB DEVELOPMENT", level: "01" },
  { name: "CSS", category: "WEB DEVELOPMENT", level: "02" },
  { name: "JavaScript", category: "PROGRAMMING", level: "03" },
  { name: "ReactJS", category: "WEB DEVELOPMENT", level: "04" },
  { name: "Java", category: "PROGRAMMING", level: "05" },
  { name: "MySQL", category: "DATABASE", level: "06" },
  { name: "UI / UX Basics", category: "DESIGN", level: "07" },
  { name: "Problem Solving", category: "SOFT SKILL", level: "08" }
];

function Skills() {
  return (
    <main className="page-container inner-page">
      <p className="eyebrow">WHAT I BRING / 02</p>

      <h1 className="section-heading">
        Skills & <span>interests.</span>
      </h1>

      <p className="section-description">
        Technologies and abilities I'm learning and
        developing throughout my academic journey.
      </p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <span className="skill-number">{skill.level}</span>
            <div>
              <h3>{skill.name}</h3>
              <p>{skill.category}</p>
            </div>
            <span className="skill-arrow">↗</span>
          </div>
        ))}
      </div>

      <div className="skills-note">
        <span>✳</span>
        <p>
          Learning never stops. I'm always exploring
          new technologies and improving my skills.
        </p>
      </div>
    </main>
  );
}

export default Skills;

