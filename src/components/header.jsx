import { Link, useSearchParams } from "react-router-dom";
import { Button } from "./ui/button";
import {
  Show,
  SignIn,
  SignInButton,
  SignUpButton,
  useClerk,
  UserButton,
  useUser,
} from "@clerk/react";
import { BriefcaseBusiness, Heart, PenBox, User } from "lucide-react";
import { useEffect, useState } from "react";

const Header = () => {
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const [search, setSearch] = useSearchParams();

  useEffect(() => {
    if (search.get("sign-in")) {
      openSignIn({
        fallbackRedirectUrl: "/onboarding",
        signUpFallbackRedirectUrl: "/onboarding",
      });
      setSearch({}); // remove ?sign-in=true from the URL
    }
  }, [search]);

  return (
    <>
      <nav className="flex items-center justify-between py-4">
        <Link to="/" aria-label="Job portal home">
          <img src="/logo.png" alt="Job Portal" className="h-20" />
        </Link>

        <div className="flex  gap-8">
          <Show when="signed-out">
            <SignInButton mode="modal" forceRedirectUrl="/onboarding" />
            <SignUpButton mode="modal" />
          </Show>
          <Show when="signed-in" className="justify-center items-center">
            {user?.unsafeMetadata?.role === "recruiter" && (
              <Link to="/post-job">
                <Button variant="destructive" className="rounded-full">
                  <PenBox size={20} className="mr-2" />
                  Post a Job
                </Button>
              </Link>
            )}
            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-20 h-20",
                },
              }}
            >
              <UserButton.MenuItems>
                <UserButton.Link
                  label="My Jobs"
                  labelIcon={<BriefcaseBusiness size={15} />}
                  href="/my-jobs"
                />
                <UserButton.Link
                  label="Saved Jobs"
                  labelIcon={<Heart size={15} />}
                  href="/saved-jobs"
                />
              </UserButton.MenuItems>
            </UserButton>
          </Show>
        </div>
      </nav>
    </>
  );
};

export default Header;
