import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PublicPageHeader } from "../PublicPageHeader";
import { FAQS } from "@/constants/faq";

const FAQ = () => {
  return (
    <>
      <PublicPageHeader
        eyebrow="Help center"
        title="Frequently asked questions"
        description="Clear answers about doctor discovery, appointment selection, cancellation, payment status, and emergency care."
      />
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Accordion
          type="single"
          collapsible
          className="rounded-2xl border border-border bg-surface px-5 sm:px-7"
        >
          {FAQS.map((item, index) => (
            <AccordionItem key={item.question} value={`faq-${index}`}>
              <AccordionTrigger className="py-6 text-left text-base">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 text-base leading-7 text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 rounded-xl bg-info p-6 text-info-foreground">
          <h2 className="text-xl font-semibold">Still need help?</h2>
          <p className="mt-2 leading-7">
            Contact platform support for account and service questions. Medical
            emergencies require immediate local emergency care.
          </p>
        </div>
      </div>
    </>
  );
};

export default FAQ;
