import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  Download,
  Edit,
  ExternalLink,
  History,
  Info,
  Package,
  Upload,
  User,
  Users,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetCallerUserProfile,
  useGetReferrals,
  useGetTransactions,
  useSaveCallerUserProfile,
} from "../hooks/useQueries";
import { generateAccountIdentifier } from "../lib/icpLedger";

interface UserProfileProps {
  onBack: () => void;
}

export default function UserProfile({ onBack }: UserProfileProps) {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading } = useGetCallerUserProfile();
  const { data: referrals = [] } = useGetReferrals();
  const { data: transactions = [] } = useGetTransactions();
  const saveProfile = useSaveCallerUserProfile();

  const [copied, setCopied] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [accountIdentifier, setAccountIdentifier] = useState<string>("");

  const principal = identity?.getPrincipal();
  const principalText = principal?.toString();
  const isPremiumAdmin =
    principalText ===
    "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";

  const icpBalance = userProfile?.balance
    ? (Number(userProfile.balance) / 100000000).toFixed(2)
    : "0.00";

  const officialWallet1 =
    "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";
  const officialWallet2 =
    "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3";

  const referralLink = userProfile?.referralLink
    ? `${window.location.origin}${userProfile.referralLink}`
    : "";

  // Generate Account Identifier on mount
  useEffect(() => {
    if (!principal) return;

    // Use stored account identifier from profile if available
    if (userProfile?.icpWalletAddress) {
      setAccountIdentifier(userProfile.icpWalletAddress);
    } else {
      // Generate client-side using SHA-224 + CRC32
      const accountId = generateAccountIdentifier(principal);
      setAccountIdentifier(accountId);
    }
  }, [principal, userProfile]);

  const handleCopyReferralLink = () => {
    if (referralLink) {
      navigator.clipboard.writeText(referralLink);
      setCopied(true);
      toast.success("Referral link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleEditProfile = async () => {
    if (!editName.trim() || !userProfile) {
      toast.error("Please enter a valid name");
      return;
    }

    try {
      const updatedProfile = {
        ...userProfile,
        name: editName.trim(),
      };
      await saveProfile.mutateAsync(updatedProfile);
      toast.success("Profile updated successfully!");
      setEditDialogOpen(false);
    } catch (error) {
      toast.error("Failed to update profile");
      console.error(error);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 relative z-10">
      <Button
        onClick={onBack}
        variant="ghost"
        className="mb-6 text-neon-golden hover:text-neon-green transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Button>

      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden to-neon-green">
            User Profile & Wallet
          </h1>
          <p className="text-muted-foreground">
            Manage your profile, ICP Ledger wallet, referrals, and transactions
          </p>
        </div>

        <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/30 shadow-neon-golden">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-neon-golden to-neon-green flex items-center justify-center shadow-neon-golden">
                <User className="w-8 h-8 text-background" />
              </div>
              <div className="flex-1">
                {isLoading ? (
                  <Skeleton className="h-6 w-48" />
                ) : (
                  <>
                    <h3 className="text-xl font-bold font-orbitron text-neon-golden">
                      {userProfile?.name || "Anonymous User"}
                    </h3>
                    <p className="text-sm text-muted-foreground truncate">
                      {principalText}
                    </p>
                  </>
                )}
              </div>
              <div className="flex gap-2">
                {isPremiumAdmin && (
                  <Badge className="bg-neon-golden/20 text-neon-golden border-neon-golden/50 shadow-neon-golden">
                    Premium Admin
                  </Badge>
                )}
                <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50">
                  ICP Verified
                </Badge>
                <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-neon-golden/30 hover:border-neon-golden"
                      onClick={() => setEditName(userProfile?.name || "")}
                    >
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-card border-neon-golden/30">
                    <DialogHeader>
                      <DialogTitle className="text-neon-golden font-orbitron">
                        Edit Profile
                      </DialogTitle>
                      <DialogDescription>
                        Update your profile information
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="edit-name">Name</Label>
                        <Input
                          id="edit-name"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          placeholder="Enter your name"
                          className="bg-background/50 border-neon-golden/30"
                        />
                        <p className="text-xs text-muted-foreground">
                          Your name will be displayed when others use your
                          referral link
                        </p>
                      </div>
                      <Button
                        onClick={handleEditProfile}
                        disabled={saveProfile.isPending}
                        className="w-full bg-gradient-to-r from-neon-golden to-neon-green text-black font-bold"
                      >
                        {saveProfile.isPending ? "Saving..." : "Save Changes"}
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
            {isPremiumAdmin && (
              <div className="p-4 bg-neon-golden/10 border border-neon-golden/30 rounded-lg">
                <p className="text-sm text-neon-golden flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  Premium Admin Account: Free access to all features (bypass ICP
                  fees)
                </p>
              </div>
            )}
          </div>
        </Card>

        <Tabs defaultValue="wallet" className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-card/50 border border-neon-golden/20">
            <TabsTrigger
              value="wallet"
              className="data-[state=active]:bg-neon-golden/20 data-[state=active]:text-neon-golden"
            >
              <Wallet className="w-4 h-4 mr-2" />
              Wallet
            </TabsTrigger>
            <TabsTrigger
              value="referrals"
              className="data-[state=active]:bg-neon-green/20 data-[state=active]:text-neon-green"
            >
              <Users className="w-4 h-4 mr-2" />
              Referrals
            </TabsTrigger>
            <TabsTrigger
              value="projects"
              className="data-[state=active]:bg-neon-green/20 data-[state=active]:text-neon-green"
            >
              <Package className="w-4 h-4 mr-2" />
              Projects
            </TabsTrigger>
            <TabsTrigger
              value="transactions"
              className="data-[state=active]:bg-neon-golden/20 data-[state=active]:text-neon-golden"
            >
              <History className="w-4 h-4 mr-2" />
              Transactions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="wallet" className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-green/30 shadow-neon-green">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Wallet className="w-5 h-5 text-neon-green" />
                  <h3 className="text-xl font-bold font-orbitron text-neon-green">
                    ICP Ledger Wallet
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-background/50 rounded-lg border border-neon-green/20">
                    <p className="text-sm text-muted-foreground mb-1">
                      Your Account Identifier
                    </p>
                    <p className="text-foreground font-mono text-sm break-all">
                      {accountIdentifier || "Generating..."}
                    </p>
                  </div>

                  <div className="text-center py-8 bg-gradient-to-r from-neon-golden/10 to-neon-green/10 rounded-lg border border-neon-golden/20">
                    <p className="text-6xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden to-neon-green">
                      {icpBalance} ICP
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Available Balance
                    </p>
                  </div>

                  <div className="p-4 bg-neon-golden/10 border border-neon-golden/30 rounded-lg space-y-3">
                    <div className="flex items-start gap-2">
                      <Info className="w-5 h-5 text-neon-golden shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-neon-golden">
                          How to Deposit ICP
                        </p>
                        <p className="text-xs text-muted-foreground">
                          To deposit ICP into your QuantumMint wallet, send ICP
                          from any exchange or standard ICP wallet to one of the
                          official QuantumMint deposit addresses below. Your
                          balance will be automatically credited after
                          blockchain confirmation.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-background/50 rounded-lg border border-neon-golden/20 space-y-3">
                    <p className="text-sm font-medium text-neon-golden">
                      Official QuantumMint ICP Deposit Addresses
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Send ICP to either of these official addresses. All
                      deposits are automatically routed and credited to your
                      account:
                    </p>
                    <div className="space-y-2">
                      <div className="p-3 bg-background/50 rounded border border-neon-golden/20">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-xs text-neon-golden font-bold">
                            Official Wallet 1:
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              navigator.clipboard.writeText(officialWallet1);
                              toast.success("Wallet address copied!");
                            }}
                            className="h-6 px-2 text-xs"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs font-mono text-foreground break-all">
                          {officialWallet1}
                        </p>
                      </div>
                      <div className="p-3 bg-background/50 rounded border border-neon-green/20">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-xs text-neon-green font-bold">
                            Official Wallet 2:
                          </p>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              navigator.clipboard.writeText(officialWallet2);
                              toast.success("Wallet address copied!");
                            }}
                            className="h-6 px-2 text-xs"
                          >
                            <Copy className="w-3 h-3" />
                          </Button>
                        </div>
                        <p className="text-xs font-mono text-foreground break-all">
                          {officialWallet2}
                        </p>
                      </div>
                    </div>
                    <div className="p-3 bg-neon-golden/10 rounded border border-neon-golden/20">
                      <p className="text-xs text-neon-golden font-medium mb-1">
                        Deposit Instructions:
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>
                          • Send ICP from any exchange (Coinbase, Binance, etc.)
                          or ICP wallet
                        </li>
                        <li>• Use standard ICP Ledger transfer methods</li>
                        <li>• Minimum deposit: 0.1 ICP</li>
                        <li>
                          • Deposits are credited after 1-2 blockchain
                          confirmations
                        </li>
                        <li>• Network fee: ~0.0001 ICP (paid by sender)</li>
                      </ul>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      All service payments are automatically split 50/50 and
                      routed to these official wallets. Transactions are
                      transparent on the ICP blockchain.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button
                      variant="outline"
                      className="border-neon-golden/30 hover:border-neon-golden hover:bg-neon-golden/10"
                      onClick={() =>
                        toast.info(
                          "Send ICP to one of the official deposit addresses above",
                        )
                      }
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Deposit Instructions
                    </Button>

                    <Button
                      variant="outline"
                      className="border-neon-green/30 hover:border-neon-green hover:bg-neon-green/10"
                      onClick={() =>
                        toast.info(
                          "Visit the Wallet page for withdrawal functionality",
                        )
                      }
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Withdraw ICP
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="referrals" className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/30 shadow-neon-golden">
              <div className="space-y-6">
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-neon-golden" />
                  <h3 className="text-xl font-bold font-orbitron text-neon-golden">
                    Referral System
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-background/50 rounded-lg border border-neon-golden/20 text-center">
                    <p className="text-sm text-muted-foreground mb-2">
                      Total Referrals
                    </p>
                    <p className="text-4xl font-bold font-orbitron text-neon-golden">
                      {userProfile?.referralCount?.toString() || "0"}
                    </p>
                  </div>
                  <div className="p-6 bg-background/50 rounded-lg border border-neon-golden/20 text-center">
                    <p className="text-sm text-muted-foreground mb-2">
                      Rewards Earned
                    </p>
                    <p className="text-4xl font-bold font-orbitron text-neon-golden">
                      {userProfile?.rewardHistory?.length || 0}
                    </p>
                  </div>
                </div>

                {referralLink && (
                  <div className="space-y-3">
                    <Label className="text-sm text-muted-foreground">
                      Your Unique Referral Link
                    </Label>
                    <div className="flex gap-2">
                      <div className="flex-1 p-3 bg-background/50 rounded-lg border border-neon-golden/20 font-mono text-sm text-foreground truncate">
                        {referralLink}
                      </div>
                      <Button
                        onClick={handleCopyReferralLink}
                        variant="outline"
                        className="border-neon-golden/30 hover:border-neon-golden hover:bg-neon-golden/10"
                      >
                        {copied ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Share this link publicly and on social media to invite
                      others and earn rewards
                    </p>
                    <div className="flex gap-2">
                      <Button
                        onClick={() =>
                          window.open(
                            `https://twitter.com/intent/tweet?text=Join%20me%20on%20QuantumMint!%20${encodeURIComponent(referralLink)}`,
                            "_blank",
                          )
                        }
                        variant="outline"
                        size="sm"
                        className="border-neon-golden/30 hover:border-neon-golden"
                      >
                        <ExternalLink className="w-3 h-3 mr-2" />
                        Share on X
                      </Button>
                      <Button
                        onClick={() =>
                          window.open(
                            `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(referralLink)}`,
                            "_blank",
                          )
                        }
                        variant="outline"
                        size="sm"
                        className="border-neon-green/30 hover:border-neon-green"
                      >
                        <ExternalLink className="w-3 h-3 mr-2" />
                        Share on Facebook
                      </Button>
                    </div>
                  </div>
                )}

                {referrals.length > 0 && (
                  <div className="space-y-3">
                    <Label className="text-sm text-muted-foreground">
                      Recent Referrals
                    </Label>
                    <div className="space-y-2 max-h-96 overflow-y-auto">
                      {referrals.map((referral, index) => (
                        <div
                          key={`${String(referral.reward)}-${index}`}
                          className="p-4 bg-background/50 rounded-lg border border-neon-golden/20 flex items-center justify-between"
                        >
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              New User Signup
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {referral.reward}
                            </p>
                          </div>
                          <Badge className="bg-green-500/20 text-green-400 border-green-500/50">
                            Confirmed
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/30">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-neon-golden" />
                  <h3 className="text-xl font-bold font-orbitron text-neon-golden">
                    Active Projects & Bundles
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Your generated content and purchased premium bundles
                </p>
                <div className="p-8 text-center text-muted-foreground">
                  <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>
                    No active projects yet. Start creating from the dashboard!
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="transactions" className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-neon-golden/30">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <History className="w-5 h-5 text-neon-golden" />
                  <h3 className="text-xl font-bold font-orbitron text-neon-golden">
                    Transaction History
                  </h3>
                </div>
                {transactions.length > 0 ? (
                  <div className="space-y-3">
                    {transactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-neon-golden/20"
                      >
                        <div>
                          <p className="font-bold text-foreground">
                            {transaction.from.substring(0, 10)}... →{" "}
                            {transaction.to.substring(0, 10)}...
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Hash: {transaction.transactionHash.substring(0, 20)}
                            ...
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge
                            variant="outline"
                            className="border-neon-golden/50 text-neon-golden mb-1"
                          >
                            {(Number(transaction.amount) / 100000000).toFixed(
                              4,
                            )}{" "}
                            ICP
                          </Badge>
                          <p className="text-xs text-green-400">
                            {transaction.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground">
                    <History className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No transactions yet</p>
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
