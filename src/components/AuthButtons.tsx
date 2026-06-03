import { useOAuthContext } from "@/hooks/useOAuthContext";
import BiGoogle from "./icons/BiGoogle";
import { Button } from "./ui/button";

const AuthButtons = () => {
  const { user, OAuthLogin, OAuthSignOut } = useOAuthContext();

  if (!user)
    return (
      <Button
        onClick={OAuthLogin}
        variant="outline"
        className="flex items-center gap-2 border-stone-700 text-stone-400 hover:border-amber-500 hover:text-amber-400"
      >
        <BiGoogle /> Sign In
      </Button>
    );

  return (
    <div className="flex items-center gap-3">
      <span className="hidden text-sm text-stone-400 lg:block">
        {user.user_metadata.name?.split(" ")[0]}
      </span>
      <Button
        onClick={OAuthSignOut}
        variant="ghost"
        className="text-sm text-stone-500 hover:text-stone-300"
      >
        Sign Out
      </Button>
    </div>
  );
};

export default AuthButtons;
