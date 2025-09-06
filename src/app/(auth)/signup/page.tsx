import { UserAuthForm } from "@/components/auth/user-auth-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export default function SignupPage() {
    return (
        <Card>
            <CardHeader className="text-center">
                <CardTitle>Create an Account</CardTitle>
                <CardDescription>Join Walkway Station to revolutionize your commute.</CardDescription>
            </CardHeader>
            <CardContent>
                <UserAuthForm mode="signup" />
                <p className="mt-4 text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link href="/login" className="font-medium text-primary hover:underline">
                        Log in
                    </Link>
                </p>
            </CardContent>
        </Card>
    );
}
