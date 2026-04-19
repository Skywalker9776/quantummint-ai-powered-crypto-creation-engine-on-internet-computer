import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Principal } from "@icp-sdk/core/principal";
import { CheckCircle, Shield, Sparkles, UserPlus, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useActor } from "../hooks/useActor";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useRecordReferral,
  useSaveCallerUserProfile,
} from "../hooks/useQueries";
import { generateAccountIdentifier } from "../lib/icpLedger";

interface ProfileSetupModalProps {
  referrerUsername?: string | null;
}

export default function ProfileSetupModal({
  referrerUsername,
}: ProfileSetupModalProps) {
  const [name, setName] = useState("");
  const [referrerInfo, setReferrerInfo] = useState<{
    name: string;
    referralLink: string;
  } | null>(null);
  const [referrerPrincipal, setReferrerPrincipal] = useState<Principal | null>(
    null,
  );
  const saveProfile = useSaveCallerUserProfile();
  const recordReferral = useRecordReferral();
  const { identity } = useInternetIdentity();
  const { actor } = useActor();

  useEffect(() => {
    const fetchReferrerInfo = async () => {
      if (!referrerUsername || !actor) return;

      try {
        const info = await actor.getReferrerInfo(referrerUsername);
        if (info) {
          setReferrerInfo(info);
          try {
            const principal = Principal.fromText(referrerUsername);
            setReferrerPrincipal(principal);
          } catch {
            console.log("Referrer username is not a principal format");
          }
        }
      } catch (error) {
        console.error("Failed to fetch referrer:", error);
      }
    };

    fetchReferrerInfo();
  }, [referrerUsername, actor]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please enter your name");
      return;
    }

    if (!identity) {
      toast.error("Not authenticated");
      return;
    }

    try {
      const principal = identity.getPrincipal();
      const principalText = principal.toString();

      // Generate ICP Ledger-compatible Account Identifier from Principal using SHA-224 + CRC32
      const accountIdentifier = generateAccountIdentifier(principal);

      const referralLink = `/referral/${encodeURIComponent(principalText)}`;

      await saveProfile.mutateAsync({
        name: name.trim(),
        referralCount: BigInt(0),
        rewardHistory: [],
        referralLink,
        icpWalletAddress: accountIdentifier,
        balance: BigInt(0),
        isPremium: false,
        isPublic: false,
      });

      if (referrerPrincipal && actor) {
        try {
          await recordReferral.mutateAsync({
            referrerPrincipal,
            reward: "New user signup reward",
          });
          toast.success(
            `Profile created! You were referred by ${referrerInfo?.name || "a user"}`,
          );
        } catch (error) {
          console.error("Failed to record referral:", error);
          toast.success("Profile created successfully!");
        }
      } else {
        toast.success(
          "Profile created successfully with ICP Ledger integration!",
        );
      }
    } catch (error) {
      toast.error("Failed to create profile");
      console.error(error);
    }
  };

  return (
    <Dialog open={true}>
      <DialogContent className="bg-card border-neon-golden/30 shadow-neon-golden max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-orbitron text-neon-golden flex items-center gap-2">
            <Sparkles className="w-6 h-6" />
            Welcome to QuantumMint
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {referrerInfo ? (
              <span className="flex items-center gap-2 mt-2">
                <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/50">
                  <UserPlus className="w-3 h-3 mr-1" />
                  Referred by {referrerInfo.name}
                </Badge>
              </span>
            ) : (
              "Don't miss the future — build yours now"
            )}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="font-bold text-neon-golden">
              Your Name
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="bg-background/50 border-neon-golden/30 focus:border-neon-golden text-foreground"
              autoFocus
            />
            <p className="text-xs text-muted-foreground">
              Your name will be displayed when others use your referral link
            </p>
          </div>
          <div className="p-6 bg-gradient-to-r from-neon-golden/10 to-neon-green/10 border border-neon-golden/30 rounded-lg space-y-3">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-5 h-5 text-neon-golden" />
              <p className="text-base font-bold text-neon-golden">
                ICP Ledger Account Identifier Setup
              </p>
            </div>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-golden">
                    Standard ICP Ledger format:
                  </strong>{" "}
                  64-character hexadecimal Account Identifier
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-golden">Generated using:</strong>{" "}
                  SHA-224 hashing + CRC32 checksum (IC standard)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-golden">Derived from:</strong>{" "}
                  Your Principal ID (deterministic conversion)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-golden">Compatible with:</strong>{" "}
                  All ICP wallets, exchanges, and dApps
                </span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-golden">Features:</strong> Full
                  deposit, withdrawal, and on-chain transaction tracking
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Wallet className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                <span>
                  <strong className="text-neon-golden">
                    Unique referral link:
                  </strong>{" "}
                  Automatically created for sharing
                </span>
              </li>
            </ul>
          </div>
          <Button
            type="submit"
            disabled={saveProfile.isPending}
            className="w-full bg-gradient-to-r from-neon-golden to-neon-green text-black font-bold hover:shadow-neon-golden transition-all duration-300 py-6 text-lg"
          >
            {saveProfile.isPending
              ? "Creating Profile & Generating Account ID..."
              : "Continue to Dashboard"}
          </Button>
          <p className="text-xs text-center text-muted-foreground">
            By continuing, you agree to QuantumMint's terms of service and
            privacy policy
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
