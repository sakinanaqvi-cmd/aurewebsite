import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface WaitlistFormProps {
  size?: "default" | "large";
  className?: string;
}

export function WaitlistForm({ size = "default", className = "" }: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('waitlist')
        .insert([{ email }]);

      if (error) {
        if (error.code === '23505') { // Unique constraint violation
          toast({
            title: "already on the list!",
            description: "this email is already signed up for early access.",
            duration: 5000,
          });
        } else {
          throw error;
        }
      } else {
        toast({
          title: "welcome to the waitlist!",
          description: "we'll be in touch soon with early access.",
          duration: 5000,
        });
        setEmail("");
      }
    } catch (error) {
      toast({
        title: "something went wrong",
        description: "please try again later.",
        variant: "destructive",
        duration: 5000,
      });
    }
    
    setIsSubmitting(false);
  };

  const inputClasses = size === "large" 
    ? "h-14 px-6 text-lg font-body border-2 border-foreground bg-background text-foreground placeholder:text-muted-foreground focus:ring-0 focus:border-foreground rounded-none"
    : "h-12 font-body border-foreground bg-background text-foreground placeholder:text-muted-foreground focus:ring-0 focus:border-foreground rounded-none";

  const buttonClasses = size === "large"
    ? "h-14 px-8 text-lg font-body-medium bg-foreground text-background hover:bg-muted-foreground transition-editorial rounded-none"
    : "h-12 px-6 font-body-medium bg-foreground text-background hover:bg-muted-foreground transition-editorial rounded-none";

  return (
    <form onSubmit={handleSubmit} className={`flex gap-0 w-full max-w-md ${className}`}>
      <Input
        type="email"
        placeholder="enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className={inputClasses}
        disabled={isSubmitting}
      />
      <Button
        type="submit"
        disabled={isSubmitting}
        className={buttonClasses}
      >
        {isSubmitting ? "joining..." : "join waitlist"}
      </Button>
    </form>
  );
}