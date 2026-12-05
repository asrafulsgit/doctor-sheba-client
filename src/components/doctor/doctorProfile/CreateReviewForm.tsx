"use client";

import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Star } from "lucide-react";

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateReview } from "@/lib/hooks/useReview";
import { toast } from "sonner";

export const reviewSchema = z.object({
  rating: z.number().min(1, "Please select a rating").max(5),
  comment: z
    .string()
    .min(5, "Review must be at least 5 characters")
    .max(1000, "Review cannot exceed 1000 characters"),
});

export type ReviewFormValues = z.infer<typeof reviewSchema>;
const CreateReviewForm = ({
  onClose,
  doctorId,
}: {
  onClose: () => void;
  doctorId: string;
}) => {
  const [hoverRating, setHoverRating] = useState(0);

  const form = useForm<z.infer<typeof reviewSchema>>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 1,
      comment: "",
    },
  });

  const { mutate: createReview, isPending } = useCreateReview();

  function onSubmit(data: ReviewFormValues) {
    if (!doctorId) return;
    createReview(
      { doctorId, ...data },
      {
        onSuccess: () => {
          toast.success("Review created");
          form.reset();
          onClose();
        },
        onError: (error: any) => {
          toast.error(error?.message || "Error while creating review!");
          onClose();
        },
      },
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <FieldGroup>
        {/* Rating */}
        <Controller
          name="rating"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel>Rating</FieldLabel>

              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => {
                  const activeRating = hoverRating || field.value;

                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => field.onChange(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="transition-transform hover:scale-110"
                      aria-label={`Rate ${star} out of 5`}
                    >
                      <Star
                        size={28}
                        className={cn(
                          "transition-colors",
                          star <= activeRating
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-muted-foreground",
                        )}
                      />
                    </button>
                  );
                })}

                <span className="ml-2 text-sm text-muted-foreground">
                  {hoverRating || field.value}/5
                </span>
              </div>

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Comment */}
        <Controller
          name="comment"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="comment">Your Review</FieldLabel>

              <Textarea
                {...field}
                id="comment"
                placeholder="Share your experience with this doctor..."
                rows={4}
                aria-invalid={fieldState.invalid}
              />

              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {/* Root Error */}
        {form.formState.errors.root && (
          <p className="text-sm text-destructive">
            {form.formState.errors.root.message}
          </p>
        )}

        {/* Submit */}
        <Button type="submit" className="w-full mt-2" disabled={isPending}>
          {isPending ? "Submitting..." : "Submit Review"}
        </Button>
      </FieldGroup>
    </form>
  );
};

export default CreateReviewForm;
