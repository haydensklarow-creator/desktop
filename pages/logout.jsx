import React from "react";
import { User } from "@/api/entities";
import { createPageUrl } from "@/utils";
import { Loader2 } from "lucide-react";

export default function LogoutPage() {
  React.useEffect(() => {
    const run = async () => {
      try { await User.logout(); } finally {
        window.location.href = createPageUrl('signin');
      }
    };
    run();
  }, []);
  return (
    <div className="min-h-[60vh] flex items-center justify-center text-gray-600">
      <Loader2 className="w-6 h-6 animate-spin mr-2" /> Signing out...
    </div>
  );
}