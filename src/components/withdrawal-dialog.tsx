"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { CheckCircle, Landmark, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface WithdrawalDialogProps {
  availableBalance: number;
}

export function WithdrawalDialog({ availableBalance }: WithdrawalDialogProps) {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState("");
  const [payoutMethod, setPayoutMethod] = useState("bank");
  const [isOpen, setIsOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();

  const handleReset = () => {
    setStep(1);
    setAmount("");
    setPayoutMethod("bank");
    setIsProcessing(false);
  };

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      handleReset();
    }
  };

  const handleNextStep = () => {
    if (step === 1) {
      const withdrawalAmount = parseFloat(amount);
      if (isNaN(withdrawalAmount) || withdrawalAmount <= 0) {
        toast({
          variant: "destructive",
          title: "Invalid Amount",
          description: "Please enter a valid withdrawal amount.",
        });
        return;
      }
      if (withdrawalAmount > availableBalance) {
        toast({
          variant: "destructive",
          title: "Insufficient Funds",
          description: `You can withdraw up to $${availableBalance.toFixed(
            2
          )}.`,
        });
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePreviousStep = () => {
    setStep(step - 1);
  };

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(4); // Move to success step
    }, 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button size="sm" className="mt-1 text-xs h-7">
          Withdraw Funds
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        {step === 1 && (
          <>
            <DialogHeader>
              <DialogTitle>Withdraw Funds</DialogTitle>
              <DialogDescription>
                Enter the amount you wish to withdraw. Available: $
                {availableBalance.toFixed(2)}
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Label htmlFor="amount">Amount (USD)</Label>
              <Input
                id="amount"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
              />
            </div>
            <DialogFooter>
              <Button onClick={handleNextStep}>Next</Button>
            </DialogFooter>
          </>
        )}
        {step === 2 && (
          <>
            <DialogHeader>
              <DialogTitle>Select Payout Method</DialogTitle>
              <DialogDescription>
                Choose how you'd like to receive your funds.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <RadioGroup value={payoutMethod} onValueChange={setPayoutMethod}>
                <Label
                  htmlFor="bank"
                  className="flex items-center justify-between p-4 border rounded-md cursor-pointer has-[[data-state=checked]]:bg-secondary has-[[data-state=checked]]:border-primary"
                >
                  <div className="flex items-center gap-3">
                    <Landmark className="w-5 h-5" />
                    <p className="font-semibold">Bank Transfer</p>
                  </div>
                  <RadioGroupItem value="bank" id="bank" />
                </Label>
                <Label
                  htmlFor="paypal"
                  className="flex items-center justify-between p-4 border rounded-md cursor-pointer has-[[data-state=checked]]:bg-secondary has-[[data-state=checked]]:border-primary mt-2"
                >
                  <div className="flex items-center gap-3">
                    <svg
                      role="img"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 fill-current"
                    >
                      <title>PayPal</title>
                      <path d="M7.347 5.044h5.107c3.123 0 5.483 1.018 5.483 3.63 0 1.54-.74 2.64-2.185 3.254.914.47 1.483 1.34 1.483 2.533 0 2.87-2.686 3.84-5.83 3.84h-1.92l-2.135-13.257Zm3.239 4.148c.954 0 1.57.34 1.57.973 0 .61-.595.95-1.55.95h-1.02l.465-1.923h1.535Zm.204 4.542c1.125 0 1.838.38 1.838 1.153 0 .76-.692 1.15-1.847 1.15h-1.46l.47-2.303h1.0Zm-6.527-9.497-2.136 13.25h2.95l.465-2.88-3.085.02L3.89 8.136l3.165-.011-.476-2.933H2.033L0 19.98h3.33L5.466 6.73h-2.9Zm19.967 0L19.467 19.98h-2.58l.9-5.465-3.325.021.464-2.88 3.334-.021.68-4.146h-3.4l.465-2.934h6.88Z" />
                    </svg>
                    <p className="font-semibold">PayPal</p>
                  </div>
                  <RadioGroupItem value="paypal" id="paypal" />
                </Label>
              </RadioGroup>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={handlePreviousStep}>
                Back
              </Button>
              <Button onClick={handleNextStep}>Next</Button>
            </DialogFooter>
          </>
        )}
        {step === 3 && (
          <>
            <DialogHeader>
              <DialogTitle>Confirm Withdrawal</DialogTitle>
              <DialogDescription>
                Please review the details below before confirming.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <div className="flex justify-between items-center bg-secondary p-3 rounded-md">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-bold text-lg">
                  ${parseFloat(amount).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center bg-secondary p-3 rounded-md">
                <span className="text-muted-foreground">Payout Method</span>
                <span className="font-semibold capitalize">{payoutMethod}</span>
              </div>
              <div className="text-xs text-muted-foreground text-center pt-2">
                A small processing fee may apply. Funds will be processed within
                3-5 business days.
              </div>
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={handlePreviousStep}
                disabled={isProcessing}
              >
                Back
              </Button>
              <Button onClick={handleConfirm} disabled={isProcessing}>
                {isProcessing && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Confirm
              </Button>
            </DialogFooter>
          </>
        )}
        {step === 4 && (
          <>
            <div className="py-8 flex flex-col items-center justify-center text-center">
              <CheckCircle className="w-16 h-16 text-green-500 mb-4" />
              <DialogTitle className="text-2xl mb-2">
                Withdrawal Initiated!
              </DialogTitle>
              <DialogDescription>
                Your request to withdraw ${parseFloat(amount).toFixed(2)} has
                been successfully submitted.
              </DialogDescription>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
