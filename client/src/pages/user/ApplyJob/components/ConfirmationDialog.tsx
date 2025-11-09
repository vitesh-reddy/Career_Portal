import React from 'react';
import { Button } from '@components/ui/button';
import { ExternalLink } from 'lucide-react';

interface ConfirmationDialogProps {
  registrationLink: string;
  isSubmitting: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmationDialog: React.FC<ConfirmationDialogProps> = ({
  registrationLink,
  isSubmitting,
  onConfirm,
  onCancel,
}) => {
  return (
    <div className="space-y-6">
      <div className="text-center py-8">
        <div className="mb-4">
          <div className="mx-auto w-16 h-16 bg-muted rounded-full flex items-center justify-center border border-border">
            <ExternalLink className="w-8 h-8 text-primary" />
          </div>
        </div>
        <h3 className="text-xl font-semibold mb-2 text-foreground">Did you complete your application?</h3>
        <p className="text-muted-foreground mb-6">
          Please confirm after you've completed your application on the company's website.
        </p>
        
        <div className="bg-muted border border-border p-4 rounded-lg mb-6">
          <p className="text-sm font-medium mb-2 text-foreground">Company Application Link:</p>
          <p className="text-xs text-muted-foreground break-all mb-3">{registrationLink}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(registrationLink, '_blank')}
            className="flex items-center gap-2 mx-auto"
          >
            <ExternalLink className="w-3 h-3" />
            Open Company Portal Again
          </Button>
        </div>

        <div className="bg-accent/20 border-l-4 border-destructive p-4 rounded-r-lg mb-6">
          <p className="text-sm text-foreground">
            <strong>⚠️ Important:</strong> Click "Yes, I Applied" only after you've
            successfully submitted your application on the company's website.
          </p>
        </div>

        <div className="flex gap-3 justify-center">
          <Button variant="outline" onClick={onCancel} disabled={isSubmitting}>
            No, I'll Apply Later
          </Button>
          <Button
            onClick={onConfirm}
            disabled={isSubmitting}
            className="flex items-center gap-2"
          >
            {isSubmitting ? 'Submitting...' : 'Yes, I Applied'}
          </Button>
        </div>

        <p className="text-xs text-muted-foreground mt-4">
          Your application will be recorded in our portal after confirmation
        </p>
      </div>
    </div>
  );
};

export default ConfirmationDialog;
