import HearAboutUsField, { useHearAboutUs } from '@/components/HearAboutUsField';
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Play, CheckCircle } from "lucide-react";
import { COUNTRY_OPTIONS } from "@/lib/countries";
import { submitWebinarRegistration } from "@/lib/webinarRegistration";

interface WatchOnDemandFormProps {
  moduleName: string;
  moduleNumber: string;
  webinarDate: string;
  youtubeUrl: string;
  duration?: string;
}

const WatchOnDemandForm = ({ moduleName, moduleNumber, webinarDate, youtubeUrl, duration = "~45 minutes" }: WatchOnDemandFormProps) => {
  const hearAboutUs = useHearAboutUs();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    website: "",
    phone: "",
    country: ""
  });
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionError, setSubmissionError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setSubmissionError("");
    if (!hearAboutUs.validate()) return;
    if (!formData.country) {
      alert("Please select your country.");
      return;
    }
    setIsSubmitting(true);
    
    try {
      await submitWebinarRegistration({
        webinarname: moduleName,
        webinardate: webinarDate,
        name: formData.name,
        emailid: formData.email,
        website: formData.website,
        phonenumber: formData.phone,
        country: formData.country,
        learned_from: hearAboutUs.learnedFrom,
      });
      setShowSuccessDialog(true);
    } catch {
      setSubmissionError("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return (
    <>
      <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-[#0C4594] to-[#1a5cb8] p-6">
          <h3 className="text-xl font-bold text-white">Watch On Demand</h3>
          <p className="text-white/80 text-sm mt-1">Fill the form to access the recording</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div className="bg-[#1b9dd8]/10 rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong className="text-[#0C4594]">{moduleNumber}:</strong> {moduleName}
            </p>
            <p className="text-xs text-gray-500 mt-2">Duration: {duration}</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-700">
              Name (First Name, Last Name) <span className="text-red-500">*</span>
            </Label>
            <Input 
              id="name" 
              placeholder="Enter your full name" 
              className="border-gray-300 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]"
              required
              value={formData.name}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">
              Business Email <span className="text-red-500">*</span>
            </Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="Enter your business email" 
              className="border-gray-300 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]"
              required
              value={formData.email}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="website" className="text-gray-700">
              Company Website <span className="text-red-500">*</span>
            </Label>
            <Input 
              id="website" 
              placeholder="https://yourcompany.com" 
              className="border-gray-300 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]"
              required
              value={formData.website}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-gray-700">
              Phone Number
            </Label>
            <Input 
              id="phone" 
              type="tel" 
              placeholder="Enter your phone number" 
              className="border-gray-300 focus:border-[#1b9dd8] focus:ring-[#1b9dd8]"
              value={formData.phone}
              onChange={handleInputChange}
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="country" className="text-gray-700">
              Country <span className="text-red-500">*</span>
            </Label>
            <Select 
              value={formData.country} 
              onValueChange={(value) => setFormData(prev => ({ ...prev, country: value }))}
            >
              <SelectTrigger id="country" className="border-gray-300 focus:border-[#1b9dd8] focus:ring-[#1b9dd8] w-full">
                <SelectValue placeholder="Select your country" />
              </SelectTrigger>
              <SelectContent>
                {COUNTRY_OPTIONS.map((c) => (
                  <SelectItem key={c} value={c}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <HearAboutUsField field={hearAboutUs} />
          {submissionError && <p role="alert" className="text-sm text-red-500">{submissionError}</p>}

          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-[#1b9dd8] to-[#0C4594] hover:shadow-lg text-white font-semibold py-6"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Processing..." : "Get Access Now"}
          </Button>
          
          <p className="text-xs text-gray-500 text-center">
            By submitting, you agree to our Privacy Policy and Terms of Service.
          </p>
        </form>
      </div>

      {/* Success Dialog with YouTube Link */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#0C4594]">
              <CheckCircle className="w-6 h-6 text-green-500" />
              Access Granted!
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-gray-700">
              Thank you for your interest! Click the button below to watch the recording.
            </p>
            <div className="bg-[#1b9dd8]/10 rounded-lg p-4">
              <p className="text-sm text-gray-700 font-medium">
                {moduleNumber}: {moduleName}
              </p>
            </div>
            <a 
              href={youtubeUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="block"
            >
              <Button 
                className="w-full bg-gradient-to-r from-[#1b9dd8] to-[#0C4594] hover:shadow-lg text-white font-semibold py-6"
              >
                <Play className="w-5 h-5 mr-2" />
                Watch on YouTube
              </Button>
            </a>
            <p className="text-xs text-gray-500 text-center">
              Opens in a new tab
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default WatchOnDemandForm;
