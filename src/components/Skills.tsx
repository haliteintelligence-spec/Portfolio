type Skill = { name: string; have: boolean };
type Category = { name: string; skills: Skill[] };

const categories: Category[] = [
  {
    name: "Data & Analytics",
    skills: [
      { name: "Python", have: true },
      { name: "SQL / PostgreSQL", have: true },
      { name: "R", have: true },
      { name: "Tableau", have: true },
      { name: "Power BI", have: true },
      { name: "MS Excel (Advanced)", have: true },
      { name: "Alteryx", have: true },
      { name: "Google Ads", have: true },
    ],
  },
  {
    name: "Development & Technical",
    skills: [
      { name: "React", have: true },
      { name: "Next.js", have: true },
      { name: "Claude Code", have: true },
      { name: "Anthropic API", have: true },
      { name: "AWS", have: true },
      { name: "Docker", have: true },
      { name: "GitHub", have: true },
      { name: "Python", have: true },
    ],
  },
  {
    name: "Database & Infrastructure",
    skills: [
      { name: "PostgreSQL", have: true },
      { name: "Supabase", have: true },
      { name: "SQL", have: true },
      { name: "AWS RDS", have: true },
      { name: "Docker", have: true },
      { name: "Vercel", have: true },
    ],
  },
  {
    name: "Design & Creative",
    skills: [
      { name: "Adobe Photoshop", have: true },
      { name: "Adobe Illustrator", have: true },
      { name: "MS Project", have: true },
      { name: "Facebook Ads", have: true },
      { name: "Shopify", have: true },
      { name: "Photography", have: true },
    ],
  },
  {
    name: "Procurement & Strategy",
    skills: [
      { name: "Strategic Sourcing", have: true },
      { name: "Spend Analysis", have: true },
      { name: "Supplier Management", have: true },
      { name: "RFx Process", have: true },
      { name: "Contract Negotiation", have: true },
      { name: "Cost Optimization", have: true },
      { name: "Category Management", have: true },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="wrap">
        {/* Header */}
        <div className="skills-head">
          <span className="eyebrow">Skills</span>
          <h2 className="heading heading-lg">Tools &amp; Expertise</h2>
        </div>

        {/* Table */}
        <div className="card skills-table">
          {/* Header row */}
          <div className="skills-grid skills-header-row">
            <div>Category</div>
            <div>Skills</div>
          </div>

          {/* Rows */}
          {categories.map((cat) => (
            <div key={cat.name} className="skills-grid skills-row">
              <div className="skills-cat">{cat.name}</div>

              <div className="skills-chips">
                {cat.skills.map((skill) => (
                  <span key={skill.name} className="chip">
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
