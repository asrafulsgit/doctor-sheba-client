import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Textarea } from "@/components/ui/textarea";
import { formatReference } from "@/helpers/formatReference";
import { getDate } from "@/helpers/getDate";
import { useUpdatePaymentReview } from "@/lib/hooks/usePayment";
import { IPaymentReview, PaymentReviewStatus } from "@/types/payment";
import { CheckCircle2, Eye, MoreHorizontal, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PaymentReviewMenu = ({ review }: { review: IPaymentReview }) => {
  const [selectedReview, setSelectedReview] = useState<IPaymentReview | null>(
    null,
  );

  const [decision, setDecision] = useState<PaymentReviewStatus | null>(null);
  const [adminNote, setAdminNote] = useState("");

  const { mutate: updatePaymentReview, isPending } = useUpdatePaymentReview();

  const openDecisionDialog = (
    review: IPaymentReview,
    selectedDecision: PaymentReviewStatus,
  ) => {
    setSelectedReview(review);
    setDecision(selectedDecision);
    setAdminNote("");
  };

  const closeDialog = () => {
    if (isPending) return;

    setSelectedReview(null);
    setDecision(null);
    setAdminNote("");
  };

  const handleDecision = async () => {
    if (!selectedReview || !decision) return;

    if (adminNote.trim().length < 5) {
      toast.error("Please provide a meaningful admin note.");
      return;
    }

    updatePaymentReview(
      {
        id: selectedReview.id,
        decision,
        adminNote: adminNote.trim(),
      },
      {
        onSuccess: () => {
          toast.success(
            decision === "REFUND_APPROVED"
              ? "Refund approved successfully."
              : "Refund rejected successfully.",
          );

          closeDialog();
        },
        onError: (error: any) =>
          toast.error(error?.message || "Unable to update payment review."),
      },
    );
  };
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button size="icon" variant="ghost" disabled={isPending}>
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end">
          <DropdownMenuItem
            onClick={() => {
              setSelectedReview(review);
              setDecision(null);
            }}
          >
            <Eye className="h-4 w-4" />
            View
          </DropdownMenuItem>

          {review.status === "PENDING" && (
            <>
              <DropdownMenuItem
                disabled={isPending}
                onClick={() => openDecisionDialog(review, "REFUND_APPROVED")}
              >
                <CheckCircle2 className="h-4 w-4 text-success" />
                Approve
              </DropdownMenuItem>

              <DropdownMenuItem
                disabled={isPending}
                className="text-destructive focus:text-destructive"
                onClick={() => openDecisionDialog(review, "REFUND_REJECTED")}
              >
                <XCircle className="h-4 w-4" />
                Reject
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      {!!selectedReview && (
        <Dialog
          open={!!selectedReview}
          onOpenChange={(open) => {
            if (!open) closeDialog();
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {decision === "REFUND_APPROVED"
                  ? "Approve refund?"
                  : decision === "REFUND_REJECTED"
                    ? "Reject refund?"
                    : "Payment review details"}
              </DialogTitle>

              <DialogDescription>
                {decision
                  ? "Review the payment details and provide a note explaining your decision."
                  : "Details of the admin payment review."}
              </DialogDescription>
            </DialogHeader>

            {selectedReview && (
              <div className="space-y-3">
                <div className="rounded-lg bg-muted/50 p-3 text-sm">
                  <div className="flex justify-between gap-2">
                    <span className="text-muted-foreground">
                      Transaction ID
                    </span>
                    <span className="font-medium">
                      {formatReference(
                        selectedReview.payment.transactionId,
                        12,
                      )}
                    </span>
                  </div>

                  <div className="mt-2 flex justify-between gap-2">
                    <span className="text-muted-foreground">
                      Payment amount
                    </span>
                    <span className="font-semibold">
                      ৳{selectedReview.payment.amount.toLocaleString()}
                    </span>
                  </div>

                  <div className="mt-2 flex justify-between gap-2">
                    <span className="text-muted-foreground">Review reason</span>
                    <span className="font-medium">
                      {selectedReview.reason.replaceAll("_", " ")}
                    </span>
                  </div>
                </div>

                {decision ? (
                  <div className="space-y-2">
                    <label htmlFor="admin-note" className="text-sm font-medium">
                      Admin note
                    </label>

                    <Textarea
                      id="admin-note"
                      placeholder="Explain why you are approving or rejecting this refund..."
                      value={adminNote}
                      onChange={(e) => setAdminNote(e.target.value)}
                      rows={4}
                    />

                    <p className="text-xs text-muted-foreground">
                      Minimum 5 characters. This note will be saved in the
                      review history.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-2 text-sm">
                    <p>
                      <span className="text-muted-foreground">
                        Current status:{" "}
                      </span>
                      {selectedReview.status}
                    </p>

                    <p>
                      <span className="text-muted-foreground">
                        Admin note:{" "}
                      </span>
                      {selectedReview.adminNote || "No admin note"}
                    </p>

                    <p>
                      <span className="text-muted-foreground">
                        Reviewed at:{" "}
                      </span>
                      {selectedReview.reviewedAt
                        ? getDate(
                            selectedReview.reviewedAt,
                            "dd MMM yyyy, hh:mm a",
                          )
                        : "Not reviewed yet"}
                    </p>
                  </div>
                )}
              </div>
            )}

            <DialogFooter>
              <Button
                variant="outline"
                onClick={closeDialog}
                disabled={isPending}
              >
                Close
              </Button>

              {decision && (
                <Button
                  variant={
                    decision === "REFUND_REJECTED" ? "destructive" : "default"
                  }
                  onClick={handleDecision}
                  disabled={isPending || adminNote.trim().length < 5}
                >
                  {isPending
                    ? "Processing..."
                    : decision === "REFUND_APPROVED"
                      ? "Approve Refund"
                      : "Reject Refund"}
                </Button>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};

export default PaymentReviewMenu;
