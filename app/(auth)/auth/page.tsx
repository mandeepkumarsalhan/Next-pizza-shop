'Client Side Page';

import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";

export default function AuthPage() {
    const [isSignUp, setIsSignUp] = useState(true);
    const toggleForm = () => {
        setIsSignUp(!isSignUp);
    }
    return (
        <div>
            Auth Page
        </div>
    )
}
