import Link from "next/link";
import { Button } from "../ui/button";

interface SignUiButtonProps {
  className?: string;
}
const SignInButton = ({ className }: SignUiButtonProps) => {
  return (
    <Button asChild className={className}>
      <Link href="/login">Sign In</Link>
    </Button>
  );
};

export default SignInButton;
