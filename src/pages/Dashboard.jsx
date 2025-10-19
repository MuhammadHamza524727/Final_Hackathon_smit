import DashboardCard from "../components/DashboardCard";

export default function Dashboard({ setActive }) {
  const sections = [
    {
      title: "Upload Report",
      subtitle: "Upload and analyze your medical reports",
      buttonText: "Go to Upload",
      key: "upload",
    },
    {
      title: "Add Vitals",
      subtitle: "Add BP, Sugar, Weight manually",
      buttonText: "Add Now",
      key: "vitals",
    },
    {
      title: "Health Timeline",
      subtitle: "Track your progress over time",
      buttonText: "View Timeline",
      key: "timeline",
    },
  ];

  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
      {sections.map((sec) => (
        <DashboardCard
          key={sec.key}
          title={sec.title}
          subtitle={sec.subtitle}
          buttonText={sec.buttonText}
          onClick={() => setActive(sec.key)}
        />
      ))}
    </div>
  );
}
