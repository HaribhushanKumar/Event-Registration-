
import { CheckCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SuccessAlertProps {
  name: string;
  onClose: () => void;
}

const SuccessAlert = ({ name, onClose }: SuccessAlertProps) => {
  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top-4 duration-500">
      <div className="bg-white/95 backdrop-blur-lg border border-green-200 rounded-lg shadow-2xl p-6 max-w-md mx-auto">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">
              Registration Successful!
            </h3>
            <p className="text-gray-700">
              Thank you <span className="font-semibold text-green-700">Mr. {name}</span> for registering for the Tech Innovation Summit 2024. 
              We're excited to have you join us!
            </p>
            <p className="text-sm text-gray-600 mt-2">
              A confirmation email has been sent to your registered email address.
            </p>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="flex-shrink-0 text-gray-500 hover:text-gray-700"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
        
        <div className="mt-4 flex justify-end">
          <Button
            onClick={onClose}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default SuccessAlert;
