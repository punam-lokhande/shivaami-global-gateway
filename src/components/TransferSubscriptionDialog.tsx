import HearAboutUsField, { useHearAboutUs } from '@/components/HearAboutUsField';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, RefreshCw, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';
import { COUNTRY_OPTIONS } from '@/lib/countries';
import { submitTransferSubscription } from '@/lib/transferSubscription';

const formSchema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  contact: z.string().trim().min(1, "Required").max(20),
  country: z.string().trim().min(1, "Required"),
  message: z.string().trim().min(1, "Required").max(1000),
});

interface TransferSubscriptionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function generateCaptcha() {
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  return { num1, num2, answer: num1 + num2 };
}

export default function TransferSubscriptionDialog({ open, onOpenChange }: TransferSubscriptionDialogProps) {
  const hearAboutUs = useHearAboutUs();
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', contact: '', country: '', message: '' });
  const [captchaInput, setCaptchaInput] = useState('');
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput('');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!hearAboutUs.validate()) return;
    setErrors({});

    const result = formSchema.safeParse(formData);
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.issues.forEach(err => {
        if (err.path[0]) newErrors[err.path[0] as string] = err.message;
      });
      setErrors(newErrors);
      return;
    }

    if (parseInt(captchaInput) !== captcha.answer) {
      setErrors(prev => ({ ...prev, captcha: 'Incorrect' }));
      refreshCaptcha();
      return;
    }

    setIsSubmitting(true);
    try {
      await submitTransferSubscription({
        name: result.data.name,
        contact: result.data.contact,
        emailid: result.data.email,
        country: result.data.country,
        message: result.data.message,
        learned_from: hearAboutUs.learnedFrom,
      });
      toast({
        title: "Request Submitted!",
        description: "We'll contact you shortly regarding your subscription transfer.",
      });
      hearAboutUs.reset();
      setFormData({ name: '', email: '', contact: '', country: '', message: '' });
      setCaptchaInput('');
      refreshCaptcha();
      onOpenChange(false);
    } catch {
      toast({
        title: "Submission Failed",
        description: "Your request could not be submitted. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[420px] max-h-[90vh] overflow-y-auto p-0 bg-white border-0 rounded-2xl">
        {/* Compact Header */}
        <div className="bg-gradient-to-r from-[#0C4594] to-[#1b9dd8] px-5 py-4">
          <DialogHeader>
            <DialogTitle className="text-lg font-bold text-white flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center">
                <ArrowRight className="w-4 h-4 text-white" />
              </div>
              Transfer Subscription
            </DialogTitle>
          </DialogHeader>
        </div>

        {/* Compact Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-3">
          {/* Two columns for Name and Contact */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Your Name *"
                className={`h-10 text-sm border-slate-200 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]/20 ${errors.name ? 'border-red-400' : ''}`}
              />
              {errors.name && <p className="text-red-500 text-[10px] mt-0.5">{errors.name}</p>}
            </div>
            <div>
              <Input
                name="contact"
                value={formData.contact}
                onChange={handleInputChange}
                placeholder="Contact No. *"
                className={`h-10 text-sm border-slate-200 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]/20 ${errors.contact ? 'border-red-400' : ''}`}
              />
              {errors.contact && <p className="text-red-500 text-[10px] mt-0.5">{errors.contact}</p>}
            </div>
          </div>

          {/* Email */}
          <div>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email Address *"
              className={`h-10 text-sm border-slate-200 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]/20 ${errors.email ? 'border-red-400' : ''}`}
            />
            {errors.email && <p className="text-red-500 text-[10px] mt-0.5">{errors.email}</p>}
          </div>

          {/* Country */}
          <div>
            <Select
              value={formData.country}
              onValueChange={(value) => {
                setFormData(prev => ({ ...prev, country: value }));
                if (errors.country) setErrors(prev => ({ ...prev, country: '' }));
              }}
            >
              <SelectTrigger className={`h-10 text-sm border-slate-200 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]/20 w-full ${errors.country ? 'border-red-400' : ''}`}>
                <SelectValue placeholder="Country *" />
              </SelectTrigger>
              <SelectContent>
                {COUNTRY_OPTIONS.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.country && <p className="text-red-500 text-[10px] mt-0.5">{errors.country}</p>}
          </div>

          {/* Message */}
          <div>
            <Textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Your message *"
              rows={2}
              className={`text-sm border-slate-200 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]/20 resize-none ${errors.message ? 'border-red-400' : ''}`}
            />
            {errors.message && <p className="text-red-500 text-[10px] mt-0.5">{errors.message}</p>}
          </div>

          <HearAboutUsField field={hearAboutUs} />

          {/* Captcha - Inline */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-gradient-to-r from-[#0C4594]/5 to-[#1b9dd8]/10 px-3 py-1.5 rounded-lg border border-[#1b9dd8]/20">
              <span className="text-[#0C4594] font-semibold text-sm">
                {captcha.num1} + {captcha.num2} =
              </span>
            </div>
            <Input
              value={captchaInput}
              onChange={(e) => {
                setCaptchaInput(e.target.value);
                if (errors.captcha) setErrors(prev => ({ ...prev, captcha: '' }));
              }}
              placeholder="?"
              className={`w-16 h-9 text-sm text-center border-slate-200 focus:border-[#1b9dd8] ${errors.captcha ? 'border-red-400' : ''}`}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={refreshCaptcha}
              className="h-9 w-9 text-[#1b9dd8] hover:text-[#0C4594] hover:bg-[#1b9dd8]/10"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </Button>
            {errors.captcha && <span className="text-red-500 text-[10px]">{errors.captcha}</span>}
          </div>

          {/* Submit Button */}
          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-[#0C4594] to-[#1b9dd8] hover:from-[#0a3a7a] hover:to-[#1889bd] text-white font-semibold h-11 text-sm rounded-xl shadow-md transition-all duration-300"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </>
              )}
            </Button>
          </motion.div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
