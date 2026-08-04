interface SidebarItemProps {
  title: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}

function SidebarItem({ title, icon, isActive, onClick }: SidebarItemProps) {
  return (
    <div
      className={`sidebar-item ${isActive ? 'active' : ''}`}
      onClick={onClick}
    >
      <div className="icon">{icon}</div>
      <span>{title}</span>
    </div>
  );
}

export default SidebarItem;