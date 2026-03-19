import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, MessageCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useGetAllMessages, useSubmitMessage } from "../hooks/useQueries";

const SEEDED_MESSAGES: Array<[string, string]> = [
  [
    "Kabishan & Ashwin",
    "Thank you for guiding us, Vishal Sir – Kabishan & Ashwin",
  ],
  [
    "Kabishan & Ashwin",
    "Your lessons will stay with us forever – Kabishan & Ashwin",
  ],
  [
    "Kabishan & Ashwin",
    "You made English fun and meaningful – Kabishan & Ashwin",
  ],
  ["Kabishan & Ashwin", "Best teacher we ever had – Kabishan & Ashwin"],
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-600",
  "bg-rose-100 text-rose-600",
  "bg-emerald-100 text-emerald-600",
  "bg-purple-100 text-purple-600",
  "bg-amber-100 text-amber-700",
  "bg-cyan-100 text-cyan-700",
];

function AddMessageDialog() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const { mutate, isPending } = useSubmitMessage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    mutate(
      { name: name.trim(), message: message.trim() },
      {
        onSuccess: () => {
          toast.success("Message added! 💐");
          setOpen(false);
          setName("");
          setMessage("");
        },
        onError: () => toast.error("Failed to submit. Please try again."),
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          data-ocid="messages.open_modal_button"
          style={{ backgroundColor: "oklch(var(--gold))", color: "white" }}
          className="px-8 py-3 rounded-full font-medium transition-all hover:opacity-90 hover:shadow-lg"
        >
          <MessageCircle size={16} className="mr-2" />
          Add Your Message
        </Button>
      </DialogTrigger>
      <DialogContent data-ocid="messages.dialog" className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-gold">
            Leave a Message 💐
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label
              htmlFor="msg-name"
              className="text-sm font-medium text-foreground/70"
            >
              Your Name
            </Label>
            <Input
              id="msg-name"
              data-ocid="messages.input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul"
              className="mt-1"
              required
            />
          </div>
          <div>
            <Label
              htmlFor="msg-text"
              className="text-sm font-medium text-foreground/70"
            >
              Your Message
            </Label>
            <Textarea
              id="msg-text"
              data-ocid="messages.textarea"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a heartfelt message for Vishal Sir..."
              className="mt-1 min-h-[120px]"
              required
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              data-ocid="messages.submit_button"
              disabled={isPending}
              style={{ backgroundColor: "oklch(var(--gold))", color: "white" }}
              className="flex-1 hover:opacity-90"
            >
              {isPending ? (
                <Loader2 size={16} className="animate-spin mr-2" />
              ) : null}
              {isPending ? "Sending..." : "Send Message"}
            </Button>
            <Button
              type="button"
              data-ocid="messages.cancel_button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function StudentMessages() {
  const { data: backendMessages = [] } = useGetAllMessages();
  const seededTexts = new Set(SEEDED_MESSAGES.map(([, m]) => m));
  const extra = backendMessages.filter(([, m]) => !seededTexts.has(m));
  const allMessages = [...SEEDED_MESSAGES, ...extra];

  return (
    <section id="messages" className="py-28 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 section-reveal">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
            Student Messages 💬
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Words from the Heart
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mt-6" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 section-reveal">
          {allMessages.map(([name, msg], i) => (
            <div
              key={msg.slice(0, 30)}
              data-ocid={`messages.item.${i + 1}`}
              className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}
                >
                  {getInitials(name)}
                </div>
                <span className="font-semibold text-foreground text-sm">
                  {name}
                </span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {msg}
              </p>
            </div>
          ))}
          {allMessages.length === 0 && (
            <div
              data-ocid="messages.empty_state"
              className="col-span-4 text-center py-12 text-muted-foreground"
            >
              No messages yet. Be the first!
            </div>
          )}
        </div>
        <div className="text-center mt-12 section-reveal">
          <AddMessageDialog />
        </div>
      </div>
    </section>
  );
}
