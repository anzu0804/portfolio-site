export default function Skills() {
  const skillGroups = [
    {
      title: "DESIGN",
      skills: ["Figma", "Photoshop", "Canva"],
    },
    {
      title: "FRONT END",
      skills: ["HTML", "CSS", "Next.js"],
    },
    {
      title: "INFRASTRUCTURE",
      skills: ["Linux", "VMware", "Ansible"],
    },
  ];

  return (
    <section 
            id="skills"
            className="bg-[#6F5039] text-white py-32">
                
      <div className="max-w-7xl mx-auto px-6 md:px-16">
        <p className="tracking-[0.3em] text-sm mb-4">
          SKILLS
        </p>

        <h2 className="text-4xl sm:text-6xl mb-20">
          スキル・ツール
        </h2>

        <div className="grid lg:grid-cols-3 gap-12">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm tracking-[0.2em] mb-8">
                {group.title}
              </h3>

              <div className="space-y-6">
                {group.skills.map((skill) => (
                  <div
                    key={skill}
                    className="border-b border-white/20 pb-4"
                  >
                    <p className="text-3xl">
                      {skill}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}