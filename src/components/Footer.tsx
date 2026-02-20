import { Camera } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-border">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-snapify flex items-center justify-center">
            <Camera className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-display font-bold text-gradient-snapify">SNAPIFY</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © 2026 SillySquads LLP. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
