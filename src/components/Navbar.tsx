import { NavLink } from "@/components/NavLink";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-neon-blue/30">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold neon-glow text-neon-blue tracking-wider">
            HERIZON
          </h1>
          
          <div className="flex gap-6">
            <NavLink
              to="/shadow-it"
              className="px-6 py-2 rounded-lg glass-panel border border-neon-blue/30 hover:border-neon-blue/60 transition-all duration-300 text-foreground hover:text-neon-blue"
              activeClassName="border-neon-blue text-neon-blue neon-border"
            >
              Shadow IT Prevention Desk
            </NavLink>
            <NavLink
              to="/access-manager"
              className="px-6 py-2 rounded-lg glass-panel border border-electric-purple/30 hover:border-electric-purple/60 transition-all duration-300 text-foreground hover:text-electric-purple"
              activeClassName="border-electric-purple text-electric-purple neon-border"
            >
              Access Manager
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
