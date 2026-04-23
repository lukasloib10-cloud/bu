import { useState, type ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useLang } from "@/contexts/LanguageContext";
import { CheckCircle2 } from "lucide-react";

export interface ServiceOption {
  value: string;
  label: string;
}

export interface DepartmentGroup {
  department: string;
  services: ServiceOption[];
}

interface ApplyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultService?: string;
  /** Either a flat list of services OR grouped by department. */
  serviceOptions?: ServiceOption[];
  serviceGroups?: DepartmentGroup[];
  children?: ReactNode;
}

const ApplyDialog = ({
  open,
  onOpenChange,
  defaultService,
  serviceOptions,
  serviceGroups,
}: ApplyDialogProps) => {
  const { t } = useLang();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("fullName") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();

    if (!name || name.length > 100) return toast.error("Please enter a valid name");
    if (!/^[0-9+\-\s]{7,15}$/.test(phone)) return toast.error("Please enter a valid phone");
    if (!service) return toast.error("Please select a service");

    setSubmitting(true);
    setTimeout(() => {
      const ref = "BLG-" + Math.random().toString(36).slice(2, 8).toUpperCase();
      toast.success(t("applySuccessTitle"), {
        description: `${t("applySuccessDesc")} (#${ref})`,
        icon: <CheckCircle2 className="h-4 w-4" />,
      });
      setSubmitting(false);
      onOpenChange(false);
    }, 600);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-primary">{t("applyTitle")}</DialogTitle>
          <DialogDescription>{t("applyDesc")}</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-2">
          <div className="space-y-2">
            <Label htmlFor="service">{t("applyService")}</Label>
            <Select name="service" defaultValue={defaultService} required>
              <SelectTrigger id="service">
                <SelectValue placeholder={t("applyServicePh")} />
              </SelectTrigger>
              <SelectContent className="max-h-[60vh]">
                {serviceGroups
                  ? serviceGroups.map((group) => (
                      <SelectGroup key={group.department}>
                        <SelectLabel className="text-accent">{group.department}</SelectLabel>
                        {group.services.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    ))
                  : serviceOptions?.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="fullName">{t("applyFullName")}</Label>
              <Input id="fullName" name="fullName" required maxLength={100} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">{t("applyPhone")}</Label>
              <Input id="phone" name="phone" type="tel" required maxLength={15} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="email">{t("applyEmail")}</Label>
              <Input id="email" name="email" type="email" maxLength={255} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ward">{t("applyWard")}</Label>
              <Input id="ward" name="ward" type="number" min={1} max={13} required />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">{t("applyAddress")}</Label>
            <Input id="address" name="address" required maxLength={200} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="details">{t("applyDetails")}</Label>
            <Textarea id="details" name="details" rows={4} maxLength={1000} placeholder={t("applyDetailsPh")} />
          </div>

          <DialogFooter className="gap-2 sm:gap-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              {t("applyCancel")}
            </Button>
            <Button type="submit" variant="hero" disabled={submitting}>
              {submitting ? "…" : t("applySubmit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default ApplyDialog;
