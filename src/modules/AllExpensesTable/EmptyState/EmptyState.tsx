type EmptyStateProps = {
  message: string;
};

const EmptyState = ({ message }: EmptyStateProps) => {
  return (
    <div className="flex min-h-[200px] flex-1 items-center justify-center p-8">
      <p className="text-center text-lg font-medium text-foreground-soft">
        {message}
      </p>
    </div>
  );
};

export default EmptyState;
