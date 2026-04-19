import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle,
  Copy,
  Download,
  ExternalLink,
  History,
  Info,
  QrCode,
  RefreshCw,
  Upload,
  Wallet as WalletIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import {
  useGetCallerUserProfile,
  useGetTransactions,
  useWithdrawIcp,
} from "../hooks/useQueries";
import {
  generateAccountIdentifier,
  isValidAccountIdentifier,
} from "../lib/icpLedger";

interface WalletProps {
  onBack: () => void;
}

export default function Wallet({ onBack }: WalletProps) {
  const { identity } = useInternetIdentity();
  const {
    data: userProfile,
    isLoading,
    refetch: refetchProfile,
  } = useGetCallerUserProfile();
  const { data: transactions = [], refetch: refetchTransactions } =
    useGetTransactions();
  const withdrawIcp = useWithdrawIcp();

  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawAddress, setWithdrawAddress] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [accountIdentifier, setAccountIdentifier] = useState<string>("");

  const principal = identity?.getPrincipal();
  const principalText = principal?.toString();
  const isPremiumAdmin =
    principalText ===
    "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";

  const icpBalance = userProfile?.balance
    ? (Number(userProfile.balance) / 100000000).toFixed(4)
    : "0.0000";

  const officialWallet1 =
    "06c47d7b5d8e0abe4847ccb5bb15b393d16e57d814a4f976349f4e27552e8c03";
  const officialWallet2 =
    "6d5274751496adead1cc2babdae66afaa832ca3dec917573f43c3d2359fbb4c3";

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

  const handleCopyAddress = (address: string, label: string) => {
    navigator.clipboard.writeText(address);
    toast.success(`${label} copied to clipboard!`);
  };

  const handleRefreshBalance = async () => {
    setIsRefreshing(true);
    await Promise.all([refetchProfile(), refetchTransactions()]);
    setTimeout(() => {
      setIsRefreshing(false);
      toast.success("Balance refreshed from ICP Ledger!");
    }, 1000);
  };

  const handleWithdraw = async () => {
    if (!withdrawAmount || !withdrawAddress) {
      toast.error("Please enter amount and destination address");
      return;
    }

    const amountInE8s = BigInt(
      Math.floor(Number.parseFloat(withdrawAmount) * 100000000),
    );

    if (amountInE8s <= 0) {
      toast.error("Invalid amount");
      return;
    }

    // Validate account identifier format (64 hex characters)
    if (!isValidAccountIdentifier(withdrawAddress)) {
      toast.error(
        "Invalid ICP Ledger Account Identifier format. Must be exactly 64 hexadecimal characters.",
      );
      return;
    }

    try {
      const txHash = await withdrawIcp.mutateAsync({
        toAccountIdentifier: withdrawAddress,
        amount: amountInE8s,
      });
      toast.success(
        `Withdrawal initiated! Transaction: ${txHash.substring(0, 20)}...`,
      );
      setWithdrawAmount("");
      setWithdrawAddress("");
      await handleRefreshBalance();
    } catch (error: any) {
      toast.error(error.message || "Withdrawal failed");
      console.error(error);
    }
  };

  if (!identity) {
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

        <div className="max-w-4xl mx-auto">
          <Card className="p-12 bg-card/50 backdrop-blur-sm border-neon-golden/30 text-center">
            <WalletIcon className="w-16 h-16 mx-auto mb-6 text-neon-golden" />
            <h2 className="text-3xl font-bold font-orbitron text-neon-golden mb-4">
              ICP Ledger Wallet Access
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              Connect your wallet to access full ICP Ledger integration with
              standard Account Identifiers
            </p>
            <div className="p-6 bg-neon-golden/10 border border-neon-golden/30 rounded-lg mb-8 text-left">
              <p className="text-sm font-medium text-neon-golden mb-3">
                ✨ Full ICP Blockchain Integration:
              </p>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                  <span>
                    Standard ICP Ledger Account Identifiers (SHA-224 + CRC32)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                  <span>
                    64-character hexadecimal format compatible with all ICP
                    wallets
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                  <span>
                    Real-time balance updates from ICP Ledger canister
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                  <span>On-chain validated deposits and withdrawals</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                  <span>Full transaction history tracking</span>
                </li>
              </ul>
            </div>
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-neon-golden to-neon-green text-black font-bold px-8 py-6 text-lg"
            >
              Connect Wallet to Get Started
            </Button>
          </Card>
        </div>
      </div>
    );
  }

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
          <h1 className="text-5xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden via-neon-green to-dark-green">
            ICP Ledger Wallet
          </h1>
          <p className="text-xl text-muted-foreground">
            Full Internet Computer blockchain integration with standard Account
            Identifiers
          </p>
          <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50 text-sm px-4 py-1">
            ✓ ICP Ledger Standard Compliant (SHA-224 + CRC32)
          </Badge>
        </div>

        {isPremiumAdmin && (
          <Card className="p-6 bg-neon-golden/10 border-neon-golden/30 shadow-neon-golden">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-neon-golden shrink-0" />
              <div>
                <p className="text-lg font-bold text-neon-golden">
                  Premium Admin Account
                </p>
                <p className="text-sm text-muted-foreground">
                  You have free access to all features. ICP fees are
                  automatically bypassed for your account.
                </p>
              </div>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-8 bg-card/50 backdrop-blur-sm border-neon-golden/30 shadow-neon-golden holographic-overlay">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <WalletIcon className="w-6 h-6 text-neon-golden" />
                  <h2 className="text-2xl font-bold font-orbitron text-neon-golden">
                    Your Wallet
                  </h2>
                </div>
                <Button
                  onClick={handleRefreshBalance}
                  disabled={isRefreshing}
                  variant="outline"
                  size="sm"
                  className="border-neon-golden/30 hover:border-neon-golden"
                >
                  <RefreshCw
                    className={`w-4 h-4 ${isRefreshing ? "animate-spin" : ""}`}
                  />
                </Button>
              </div>

              <div className="text-center py-12 bg-gradient-to-r from-neon-golden/10 to-neon-green/10 rounded-lg border border-neon-golden/20">
                {isLoading ? (
                  <Skeleton className="h-20 w-48 mx-auto" />
                ) : (
                  <>
                    <p className="text-7xl font-bold font-orbitron text-transparent bg-clip-text bg-gradient-to-r from-neon-golden to-neon-green mb-2">
                      {icpBalance}
                    </p>
                    <p className="text-xl text-muted-foreground">ICP Balance</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      Live from ICP Ledger Canister
                    </p>
                  </>
                )}
              </div>

              <div className="space-y-3">
                <Label className="text-sm text-muted-foreground flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-neon-green" />
                  Your ICP Ledger Account Identifier (64 hex)
                </Label>
                <div className="flex gap-2">
                  <div className="flex-1 p-4 bg-background/50 rounded-lg border border-neon-golden/20 font-mono text-sm text-foreground break-all">
                    {accountIdentifier || "Generating..."}
                  </div>
                  <Button
                    onClick={() =>
                      handleCopyAddress(accountIdentifier, "Account Identifier")
                    }
                    variant="outline"
                    className="border-neon-golden/30 hover:border-neon-golden shrink-0"
                    disabled={!accountIdentifier}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <div className="p-3 bg-neon-golden/10 border border-neon-golden/30 rounded-lg">
                  <p className="text-xs text-neon-golden font-medium mb-2">
                    ✓ ICP Ledger Standard Format:
                  </p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Generated using SHA-224 hashing + CRC32 checksum</li>
                    <li>• 64 hexadecimal characters (32 bytes)</li>
                    <li>• Compatible with all ICP wallets and exchanges</li>
                    <li>• Derived deterministically from your Principal ID</li>
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Button
                  variant="outline"
                  className="border-neon-green/30 hover:border-neon-green hover:bg-neon-green/10 h-auto py-4"
                  onClick={() => toast.info("QR code generation coming soon")}
                >
                  <div className="flex flex-col items-center gap-2">
                    <QrCode className="w-6 h-6 text-neon-green" />
                    <span className="text-sm font-medium">Show QR Code</span>
                  </div>
                </Button>
                <Button
                  variant="outline"
                  className="border-neon-golden/30 hover:border-neon-golden hover:bg-neon-golden/10 h-auto py-4"
                  onClick={() =>
                    window.open(
                      "https://dashboard.internetcomputer.org/",
                      "_blank",
                    )
                  }
                >
                  <div className="flex flex-col items-center gap-2">
                    <ExternalLink className="w-6 h-6 text-neon-golden" />
                    <span className="text-sm font-medium">ICP Explorer</span>
                  </div>
                </Button>
              </div>
            </div>
          </Card>

          <div className="space-y-6">
            <Card className="p-8 bg-card/50 backdrop-blur-sm border-neon-green/30 shadow-neon-green">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Download className="w-6 h-6 text-neon-green" />
                  <h2 className="text-2xl font-bold font-orbitron text-neon-green">
                    Deposit ICP
                  </h2>
                </div>

                <div className="p-6 bg-neon-golden/10 border border-neon-golden/30 rounded-lg space-y-4">
                  <div className="flex items-start gap-3">
                    <Info className="w-5 h-5 text-neon-golden shrink-0 mt-0.5" />
                    <div className="space-y-3">
                      <p className="text-base font-medium text-neon-golden">
                        How to Deposit ICP
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Send ICP from any exchange or wallet to one of the
                        official QuantumMint deposit addresses below. All
                        deposits are automatically validated on-chain and
                        credited after blockchain confirmation.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <p className="text-base font-medium text-neon-golden">
                    Official QuantumMint Deposit Addresses
                  </p>

                  <div className="space-y-3">
                    <div className="p-4 bg-background/50 rounded-lg border border-neon-golden/20">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-neon-golden font-bold">
                          Official Wallet 1:
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleCopyAddress(officialWallet1, "Wallet 1")
                          }
                          className="h-8 px-3"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xs font-mono text-foreground break-all">
                        {officialWallet1}
                      </p>
                    </div>

                    <div className="p-4 bg-background/50 rounded-lg border border-neon-green/20">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm text-neon-green font-bold">
                          Official Wallet 2:
                        </p>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleCopyAddress(officialWallet2, "Wallet 2")
                          }
                          className="h-8 px-3"
                        >
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xs font-mono text-foreground break-all">
                        {officialWallet2}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-neon-golden/10 rounded-lg border border-neon-golden/20">
                    <p className="text-sm text-neon-golden font-medium mb-2">
                      Deposit Instructions:
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>
                        • Send ICP from any exchange (Coinbase, Binance, etc.)
                      </li>
                      <li>• Use standard ICP Ledger transfer methods</li>
                      <li>• Minimum deposit: 0.1 ICP</li>
                      <li>• On-chain validation with 1-2 confirmations</li>
                      <li>• Network fee: ~0.0001 ICP (paid by sender)</li>
                      <li>
                        • All payments automatically routed to admin wallets
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8 bg-card/50 backdrop-blur-sm border-dark-green/30">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Upload className="w-6 h-6 text-dark-green" />
                  <h2 className="text-2xl font-bold font-orbitron text-dark-green">
                    Withdraw ICP
                  </h2>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="withdraw-amount" className="text-base">
                      Amount (ICP)
                    </Label>
                    <Input
                      id="withdraw-amount"
                      type="number"
                      step="0.0001"
                      placeholder="0.0000"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="bg-background/50 border-dark-green/30 text-lg h-12"
                    />
                    <p className="text-xs text-muted-foreground">
                      Available: {icpBalance} ICP
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="withdraw-address" className="text-base">
                      Destination Account Identifier
                    </Label>
                    <Input
                      id="withdraw-address"
                      placeholder="Enter 64-character ICP Account Identifier (e.g., 6d5274...c3)"
                      value={withdrawAddress}
                      onChange={(e) => setWithdrawAddress(e.target.value)}
                      className="bg-background/50 border-dark-green/30 font-mono text-sm"
                      maxLength={64}
                    />
                    <p className="text-xs text-muted-foreground">
                      Must be a valid ICP Ledger Account Identifier (exactly 64
                      hexadecimal characters)
                    </p>
                    {withdrawAddress &&
                      !isValidAccountIdentifier(withdrawAddress) && (
                        <p className="text-xs text-red-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          Invalid format: Must be 64 hex characters
                        </p>
                      )}
                  </div>

                  <Button
                    onClick={handleWithdraw}
                    disabled={
                      withdrawIcp.isPending ||
                      !withdrawAddress ||
                      !isValidAccountIdentifier(withdrawAddress)
                    }
                    className="w-full bg-gradient-to-r from-dark-green to-neon-green text-white font-bold py-6 text-lg"
                  >
                    {withdrawIcp.isPending
                      ? "Processing On-Chain..."
                      : "Withdraw ICP"}
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    Standard ICP network fees apply (~0.0001 ICP). All
                    withdrawals are validated on-chain.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        <Card className="p-8 bg-card/50 backdrop-blur-sm border-neon-golden/30">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <History className="w-6 h-6 text-neon-golden" />
              <h2 className="text-2xl font-bold font-orbitron text-neon-golden">
                Transaction History
              </h2>
              <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50 text-xs">
                On-Chain Validated
              </Badge>
            </div>

            {transactions.length > 0 ? (
              <div className="space-y-3">
                {transactions.map((transaction) => (
                  <div
                    key={transaction.id}
                    className="flex items-center justify-between p-6 bg-background/50 rounded-lg border border-neon-golden/20 hover:border-neon-golden/40 transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="font-bold text-lg text-foreground">
                        {transaction.status === "completed" ? "✓" : "⏳"}{" "}
                        {transaction.from.substring(0, 10)}... →{" "}
                        {transaction.to.substring(0, 10)}...
                      </p>
                      <p className="text-sm text-muted-foreground font-mono">
                        Hash: {transaction.transactionHash.substring(0, 30)}...
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Status: {transaction.status} • On-chain validated
                      </p>
                    </div>
                    <div className="text-right space-y-2">
                      <Badge
                        variant="outline"
                        className="border-neon-golden/50 text-neon-golden text-base px-4 py-1"
                      >
                        {(Number(transaction.amount) / 100000000).toFixed(4)}{" "}
                        ICP
                      </Badge>
                      <p className="text-sm text-green-400 font-medium">
                        {transaction.status === "completed"
                          ? "✓ Confirmed"
                          : "⏳ Pending"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-12 text-center text-muted-foreground">
                <History className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">No transactions yet</p>
                <p className="text-sm mt-2">
                  Your on-chain transaction history will appear here
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
