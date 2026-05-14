import { AlertCircle } from 'lucide-react';
import { Button } from '../../primitives/shadcn/button';
import { Alert, AlertDescription, AlertTitle } from '../../primitives/shadcn/alert';

interface ErrorStateProps {
  error: Error | unknown;
  retry?: () => void;
  title?: string;
}

export function ErrorState({ error, retry, title = 'Error' }: ErrorStateProps) {
  const message = error instanceof Error ? error.message : 'An unexpected error occurred';

  return (
    <div className="py-12">
      <Alert variant="destructive" className="max-w-2xl mx-auto">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>{title}</AlertTitle>
        <AlertDescription className="mt-2">
          <p>{message}</p>
          {retry && (
            <Button
              onClick={retry}
              variant="outline"
              size="sm"
              className="mt-4"
            >
              Try Again
            </Button>
          )}
        </AlertDescription>
      </Alert>
    </div>
  );
}
